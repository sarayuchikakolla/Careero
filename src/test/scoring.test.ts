import { describe, it, expect } from "vitest";
import {
  computeInterviewScores, computeResumeScores, computeAtsScore, computeFit,
  normalizeRubricEntry, normalizeRequirements, type Rubric,
} from "../../supabase/functions/_shared/scoring";
import { computeReadiness, isVerifiedScore, cleanMessage, isFinalMessage } from "@/lib/scores";

const good = "A process has its own memory space while threads inside a process share memory, so switching between threads is cheaper but needs locks to avoid race conditions. For example in my project I used a thread pool to handle requests and a mutex around the shared cache.";
const wrongButFluent = "A process is basically just a thread that runs faster, because the operating system gives it a higher priority and more CPU cores, and that is why we always prefer processes in every situation, so threads are not needed in modern systems at all.";

const r = (o: Partial<Rubric>): Rubric => ({ n: 1, type: "technical", accuracy: 3, depth: 3, structure: 3, problem_solving: null, star: null, reason: "", ...o });

describe("interview scoring", () => {
  it("scores a wrong answer LOW even when it is long and fluent", () => {
    const s = computeInterviewScores([wrongButFluent, wrongButFluent], [r({ accuracy: 0, depth: 4, structure: 5 }), r({ n: 2, accuracy: 1, depth: 5, structure: 5 })]);
    expect(s.overall).toBeLessThan(30);
    expect(s.communication).toBeLessThan(30); // fluent but wrong cannot score well on delivery
    expect(s.verdict).toBe("No Hire");
  });

  it("scores correct detailed answers high", () => {
    const s = computeInterviewScores([good, good, good], [r({ accuracy: 5, depth: 4, structure: 5 }), r({ n: 2, accuracy: 4, depth: 4, structure: 4 }), r({ n: 3, accuracy: 5, depth: 5, structure: 5 })]);
    expect(s.overall).toBeGreaterThanOrEqual(80);
    expect(s.verdict).toBe("Strong Hire");
  });

  it("gives ~0 for 'I don't know' even if the AI was lenient", () => {
    const s = computeInterviewScores(["I don't know", "no idea"], [r({ accuracy: 3, depth: 3, structure: 3 }), r({ n: 2, accuracy: 3, depth: 3, structure: 3 })]);
    expect(s.overall).toBeLessThanOrEqual(10);
    expect(s.breakdown.delivery.non_answers).toBe(2);
  });

  it("different answer quality gives clearly different scores (not a flat 75-80)", () => {
    const strong = computeInterviewScores([good, good], [r({ accuracy: 5, depth: 4, structure: 5 }), r({ n: 2, accuracy: 5, depth: 4, structure: 5 })]).overall;
    const mid = computeInterviewScores([good, good], [r({ accuracy: 3, depth: 3, structure: 3 }), r({ n: 2, accuracy: 3, depth: 3, structure: 3 })]).overall;
    const weak = computeInterviewScores([good, good], [r({ accuracy: 1, depth: 1, structure: 2 }), r({ n: 2, accuracy: 1, depth: 1, structure: 2 })]).overall;
    expect(strong - mid).toBeGreaterThan(15);
    expect(mid - weak).toBeGreaterThan(20);
  });

  it("caps depth/structure for a wrong answer", () => {
    const s = computeInterviewScores([wrongButFluent, good], [r({ accuracy: 0, depth: 5, structure: 5 }), r({ n: 2, accuracy: 4, depth: 4, structure: 4 })]);
    expect(s.breakdown.answers[0].depth).toBeLessThanOrEqual(1);
    expect(s.breakdown.answers[0].flag).toBe("capped");
  });

  it("verdict cannot be Hire with a weak technical score", () => {
    const s = computeInterviewScores([good, good], [r({ type: "technical", accuracy: 1, depth: 1, structure: 5 }), r({ n: 2, type: "behavioural", accuracy: 5, depth: 5, structure: 5, star: 5 })]);
    expect(["Hire", "Strong Hire"]).not.toContain(s.verdict);
  });

  it("flags short interviews as partial", () => {
    expect(computeInterviewScores([good, good], [r({}), r({ n: 2 })]).partial).toBe(true);
  });

  it("rejects incomplete AI grades instead of inventing defaults", () => {
    expect(normalizeRubricEntry({ accuracy: 3 }, 1)).toBeNull();
    expect(normalizeRubricEntry(undefined, 1)).toBeNull();
    expect(normalizeRubricEntry({ accuracy: 3, depth: 3, structure: 3 }, 1)).not.toBeNull();
  });
});

describe("resume scoring", () => {
  const strongResume = `Jane Doe\njane@example.com | +91 98765 43210 | linkedin.com/in/jane | github.com/jane\nSummary\nFull-stack developer.\nEducation\nB.Tech Computer Science, CGPA 9.1\nSkills\nReact, Node.js, SQL, Python, Docker, AWS, Java, Git, TypeScript, MongoDB\nExperience\nSoftware Intern, Acme\n• Reduced API latency by 40% using caching\n• Built 5 REST APIs used by 2000+ users\n• Improved test coverage to 85%\nProjects\n• Built a chat app with React and Node\n• Designed a SQL schema for 10000 records\n• Deployed on AWS with Docker ` + "word ".repeat(150);
  it("different resumes get different scores", () => {
    const strong = computeResumeScores({ text: strongResume, skills: ["React", "Node.js", "SQL", "Python", "Docker", "AWS", "Java", "Git", "TypeScript", "MongoDB"], experienceYears: 1, rubric: { skill_depth: 4, experience_relevance: 4, education_strength: 4 } });
    const weak = computeResumeScores({ text: "John\nI like computers", skills: ["Excel"], experienceYears: 0, rubric: { skill_depth: 1, experience_relevance: 0, education_strength: 1 } });
    expect(strong.overall_score).toBeGreaterThan(70);
    expect(weak.overall_score).toBeLessThan(25);
  });
  it("ignores skills the AI made up", () => {
    const s = computeResumeScores({ text: "I know React", skills: ["React", "Kubernetes", "Rust"], experienceYears: 0, rubric: { skill_depth: 3, experience_relevance: 3, education_strength: 3 } });
    expect(s.verified_skills).toEqual(["React"]);
  });
});

describe("ATS + fit", () => {
  it("ATS score is higher for a well-structured resume and ignores unverifiable keywords", () => {
    const text = "a@b.com +91 9876543210 linkedin.com/in/x\nEducation B.Tech\nSkills React\nExperience\n• Cut load time by 30%\n• Built 3 apps\n• Led 5 users study\n• Wrote tests\n• Deployed apps\n• Fixed bugs\nSummary x " + "word ".repeat(200);
    const good = computeAtsScore({ text, issues: [], matchedKeywords: ["React", "Kafka"], missingKeywords: ["SQL"], hasTarget: true });
    const bad = computeAtsScore({ text: "hello", issues: [{ severity: "high" }, { severity: "high" }, { severity: "high" }], matchedKeywords: [], missingKeywords: ["SQL", "React"], hasTarget: true });
    expect(good.matched).toEqual(["React"]); // Kafka is not in the text
    expect(good.score).toBeGreaterThan(70);
    expect(bad.score).toBeLessThan(15);
  });

  it("fit score follows the checklist and caps when must-haves are missing", () => {
    const reqs = normalizeRequirements([
      { requirement: "React", importance: "must", status: "met", keywords: ["React"] },
      { requirement: "Node", importance: "must", status: "missing", keywords: ["Node"] },
      { requirement: "SQL", importance: "must", status: "missing", keywords: ["SQL"] },
      { requirement: "Docker", importance: "nice", status: "missing", keywords: ["Docker"] },
    ]);
    const f = computeFit(reqs, "I know React");
    expect(f!.score).toBeLessThan(70);
    expect(f!.verdict).not.toBe("suitable");
    expect(f!.missing_must_haves).toEqual(["Node", "SQL"]);
  });

  it("AI cannot claim 'met' without evidence in the resume", () => {
    const f = computeFit(normalizeRequirements([{ requirement: "Kubernetes", importance: "must", status: "met", keywords: ["Kubernetes"] }]), "I know React");
    expect(f!.requirements[0].status).toBe("partial");
  });
});

describe("readiness + display helpers", () => {
  const mk = (overall: number, days: number, verified = true) => ({
    status: "completed",
    created_at: new Date(Date.now() - days * 864e5).toISOString(),
    scores: verified ? { overall, version: 2, breakdown: {} } : { overall },
  });
  it("ignores legacy AI-written scores and resume scores", () => {
    expect(computeReadiness([mk(78, 1, false)]).score).toBeNull();
    expect(computeReadiness([mk(78, 1, false)]).skippedLegacy).toBe(1);
  });
  it("counts a real score of 0", () => {
    expect(computeReadiness([mk(0, 1)]).score).toBe(0);
  });
  it("weights recent interviews more", () => {
    const s = computeReadiness([mk(40, 5), mk(80, 1)]).score!;
    expect(s).toBeGreaterThan(60); // simple average would be 60
  });
  it("only trusts engine-scored sessions", () => {
    expect(isVerifiedScore({ overall: 80 })).toBe(false);
    expect(isVerifiedScore({ overall: 80, version: 2, breakdown: {} })).toBe(true);
  });
  it("detects the completion marker and hides it", () => {
    expect(isFinalMessage("Thanks.\n[INTERVIEW COMPLETE]")).toBe(true);
    expect(cleanMessage("Thanks.\nOverall Score: 78\n[INTERVIEW COMPLETE]")).toBe("Thanks.");
  });
});
