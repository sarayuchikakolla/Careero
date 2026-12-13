import { describe, it, expect } from "vitest";
import { computeInterviewPlan, formatClock } from "@/lib/interviewPlan";

// Expected values below are worked out by hand from the rules, not copied from the output:
//   base minutes by company type + level adjustment [-5, 0, +5, +10, +15] (+5 PM, +5 long JD),
//   rounded to 5, then clamped to 20..60 (IT-services: 20..40).

describe("computeInterviewPlan: suggested length", () => {
  it.each([
    ["google", "Backend Developer", 45],   // Big Tech base 45, no level signal -> junior (+0)
    ["uber", "Backend Developer", 40],     // product company 40
    ["goldman", "Backend Developer", 40],  // finance 40
    ["tcs", "Software Engineer", 25],      // IT services 25
    ["startup", "Backend Developer", 30],  // startup 30
    [undefined, "Backend Developer", 30],  // general 30
  ])("company %s, role %s -> %i min", (company, role, expected) => {
    expect(computeInterviewPlan({ company, role }).suggestedMinutes).toBe(expected);
  });

  it("defaults to the junior level when there is no signal at all", () => {
    expect(computeInterviewPlan({ role: "Backend Developer" }).level).toBe("junior");
  });

  it("an intern role is a fresher: 30 - 5 = 25", () => {
    const p = computeInterviewPlan({ role: "Software Intern" });
    expect(p.level).toBe("fresher");
    expect(p.suggestedMinutes).toBe(25);
  });

  it("a senior role at a package of 50 LPA is senior (+10): services 25 + 10 = 35", () => {
    const p = computeInterviewPlan({ company: "tcs", role: "Senior Software Engineer", packageLpa: 50 });
    expect(p.level).toBe("senior");
    expect(p.suggestedMinutes).toBe(35);
  });

  it("staff level at Big Tech: 45 + 15 = 60, capped at 60 even with a long JD (+5)", () => {
    const longJd = "word ".repeat(400); // 2000 chars
    expect(computeInterviewPlan({ company: "google", role: "Staff Engineer" }).suggestedMinutes).toBe(60);
    expect(computeInterviewPlan({ company: "google", role: "Staff Engineer", jobDescription: longJd }).suggestedMinutes).toBe(60);
  });

  it("IT-services interviews never exceed 40 minutes: 25 + 15 = 40; with long JD still 40", () => {
    const longJd = "word ".repeat(400);
    expect(computeInterviewPlan({ company: "tcs", role: "Staff Engineer" }).suggestedMinutes).toBe(40);
    expect(computeInterviewPlan({ company: "tcs", role: "Staff Engineer", jobDescription: longJd }).suggestedMinutes).toBe(40);
  });

  it("product manager roles get +5", () => {
    expect(computeInterviewPlan({ company: "google", role: "Product Manager" }).suggestedMinutes).toBe(50);
  });

  it("a long job description (1500+ chars) adds 5 minutes, a short one adds nothing", () => {
    expect(computeInterviewPlan({ role: "Developer", jobDescription: "x".repeat(1500) }).suggestedMinutes).toBe(35);
    expect(computeInterviewPlan({ role: "Developer", jobDescription: "x".repeat(1499) }).suggestedMinutes).toBe(30);
  });

  it("never goes below 20 minutes", () => {
    // services 25 - 5 (fresher) = 20 is the floor
    expect(computeInterviewPlan({ company: "tcs", role: "Intern" }).suggestedMinutes).toBe(20);
  });
});

describe("computeInterviewPlan: level detection", () => {
  it.each([
    ["Requires 5+ years of experience", "mid"],     // 5 years -> mid
    ["Minimum 8 years in backend", "senior"],       // 8 -> senior
    ["12 years of leadership", "staff"],            // 12 -> staff
    ["0-1 years", "fresher"],                       // lower bound 0 -> fresher
  ])("JD %j -> %s", (jd, level) => {
    expect(computeInterviewPlan({ role: "Developer", jobDescription: jd }).level).toBe(level);
  });

  it.each([
    [0, "fresher"], [2, "junior"], [5, "mid"], [8, "senior"], [15, "staff"],
  ])("resume with %i years -> %s", (years, level) => {
    expect(computeInterviewPlan({ role: "Developer", resumeYears: years }).level).toBe(level);
  });

  it("resumeYears of 0 still counts as a signal (fresher), not 'missing'", () => {
    expect(computeInterviewPlan({ role: "Developer", resumeYears: 0 }).level).toBe("fresher");
  });

  it.each([
    [5, "fresher"], [12, "junior"], [25, "mid"], [45, "senior"], [90, "staff"],
  ])("package of %i LPA -> %s", (lpa, level) => {
    expect(computeInterviewPlan({ role: "Developer", packageLpa: lpa }).level).toBe(level);
  });

  it("several signals are averaged: 20 LPA (mid=2) + 'Junior' role (1) = 1.5 -> rounds to mid", () => {
    expect(computeInterviewPlan({ role: "Junior Developer", packageLpa: 20 }).level).toBe("mid");
  });

  it("packageLpa is returned only when positive", () => {
    expect(computeInterviewPlan({ role: "Dev", packageLpa: 20 }).packageLpa).toBe(20);
    expect(computeInterviewPlan({ role: "Dev", packageLpa: 0 }).packageLpa).toBeUndefined();
    expect(computeInterviewPlan({ role: "Dev" }).packageLpa).toBeUndefined();
  });
});

describe("computeInterviewPlan: the user's own time limit (this was the bug)", () => {
  it("uses the user's choice for totalMinutes but keeps the suggestion separately", () => {
    const p = computeInterviewPlan({ company: "google", role: "Backend Developer", userMinutes: 15 });
    expect(p.totalMinutes).toBe(15);
    expect(p.suggestedMinutes).toBe(45);
    expect(p.reasons[0]).toMatch(/You chose 15 min \(we suggest 45 min\)/);
  });

  it("with no choice ('Auto'), totalMinutes equals the suggestion", () => {
    const p = computeInterviewPlan({ company: "google", role: "Backend Developer" });
    expect(p.totalMinutes).toBe(p.suggestedMinutes);
    expect(p.totalMinutes).toBe(45);
  });

  it("choosing exactly the suggestion adds no extra reason", () => {
    const p = computeInterviewPlan({ company: "google", role: "Backend Developer", userMinutes: 45 });
    expect(p.totalMinutes).toBe(45);
    expect(p.reasons.some((r) => /You chose/.test(r))).toBe(false);
  });

  it("the suggestion does not change when the user picks a different time", () => {
    const a = computeInterviewPlan({ company: "tcs", role: "Software Engineer" });
    const b = computeInterviewPlan({ company: "tcs", role: "Software Engineer", userMinutes: 60 });
    expect(b.suggestedMinutes).toBe(a.suggestedMinutes);
    expect(b.totalMinutes).toBe(60);
  });

  it.each([[0], [-5], [NaN], [Infinity]])("invalid userMinutes %s is ignored", (bad) => {
    const p = computeInterviewPlan({ company: "google", role: "Backend Developer", userMinutes: bad });
    expect(p.totalMinutes).toBe(45);
  });

  it("stays inside the backend's accepted 10..90 minute range", () => {
    expect(computeInterviewPlan({ role: "Dev", userMinutes: 3 }).totalMinutes).toBe(10);
    expect(computeInterviewPlan({ role: "Dev", userMinutes: 500 }).totalMinutes).toBe(90);
  });

  it("every dropdown option (15, 20, 30, 45, 60) is honoured exactly", () => {
    for (const m of [15, 20, 30, 45, 60]) {
      expect(computeInterviewPlan({ company: "tcs", role: "Dev", userMinutes: m }).totalMinutes).toBe(m);
    }
  });
});

describe("computeInterviewPlan: 'manager' is not automatically senior", () => {
  it("plain Product Manager has no level signal -> junior default: 45 + 5 (PM case) = 50 at Google", () => {
    const p = computeInterviewPlan({ company: "google", role: "Product Manager" });
    expect(p.level).toBe("junior");
    expect(p.suggestedMinutes).toBe(50);
  });
  it("Project Manager is not senior either", () => {
    expect(computeInterviewPlan({ role: "Project Manager" }).level).toBe("junior");
  });
  it("Engineering Manager, Senior Product Manager and Team Lead ARE senior", () => {
    expect(computeInterviewPlan({ role: "Engineering Manager" }).level).toBe("senior");
    expect(computeInterviewPlan({ role: "Senior Product Manager" }).level).toBe("senior");
    expect(computeInterviewPlan({ role: "Team Lead" }).level).toBe("senior");
  });
  it("Associate Product Manager is junior", () => {
    expect(computeInterviewPlan({ role: "Associate Product Manager" }).level).toBe("junior");
  });
  it("a fresher resume pulls a Product Manager down to fresher", () => {
    expect(computeInterviewPlan({ role: "Product Manager", resumeYears: 0 }).level).toBe("fresher");
  });
});

describe("formatClock", () => {
  it.each([[0, "00:00"], [5, "00:05"], [65, "01:05"], [3599, "59:59"], [3600, "60:00"], [59.9, "00:59"], [-10, "00:00"]])(
    "%s s -> %s", (secs, text) => expect(formatClock(secs)).toBe(text)
  );
});