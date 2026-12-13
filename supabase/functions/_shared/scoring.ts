// ═══════════════════════════════════════════════════════════════════════════
//  Careero scoring engine (pure functions, no imports, safe for Deno + Vitest)
//
//  Design rule: the AI is only allowed to GRADE small, concrete things
//  (e.g. "is this answer correct? 0-5"). Every final number the user sees is
//  computed here, in code, from those grades plus things we can measure
//  ourselves. The AI never writes a final score, and nothing is ever
//  filled in with a made-up default.
// ═══════════════════════════════════════════════════════════════════════════

export const clamp = (v: number, min = 0, max = 100) => Math.max(min, Math.min(max, v));
export const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
export const wordCount = (t: string) => t.trim().split(/\s+/).filter(Boolean).length;
const countMatches = (text: string, re: RegExp) => (text.match(re) || []).length;

// ── One place for every threshold the UI and the functions share ──
export const INTERVIEW_WEIGHTS = { technical: 0.30, problem_solving: 0.20, communication: 0.20, behavioural: 0.15, confidence: 0.15 };
export const VERDICTS: [number, string][] = [[80, "Strong Hire"], [65, "Hire"], [50, "Maybe"]]; // below the last = "No Hire"
export const MIN_ANSWERS = 2;      // below this we refuse to score
export const FULL_SCORE_ANSWERS = 5; // below this the result is flagged "partial"
export const IDEAL_WORDS = [40, 200];

// 0-5 grade → points. NOT linear on purpose: a "poor" or "wrong" answer must
// land far below the middle, and "excellent" must be hard to reach.
export const LEVEL_POINTS = [0, 15, 35, 60, 82, 100];
export const levelPoints = (n: number) => LEVEL_POINTS[Math.max(0, Math.min(5, Math.round(Number(n) || 0)))];

// An answer that is wrong can never earn a high delivery score, however fluent it sounds.
const DELIVERY_CAP_BY_ACCURACY = [15, 30, 55, 80, 100, 100];
export const deliveryCap = (accuracy: number) => DELIVERY_CAP_BY_ACCURACY[Math.max(0, Math.min(5, Math.round(accuracy)))];

// ───────────────────────── Interview scoring ─────────────────────────

export type Rubric = {
  n: number;
  type: "intro" | "technical" | "behavioural";
  accuracy: number;
  depth: number;
  structure: number;
  problem_solving: number | null;
  star: number | null;
  reason: string;
  flag?: "non_answer" | "capped";
};

const FILLERS = /\b(um+|uh+|erm?|you know|kind of|sort of|i mean|basically)\b/gi;
const HEDGES = /\b(i think|maybe|i guess|not sure|probably|might be|i believe|perhaps)\b/gi;
const NON_ANSWER = /\b(i don'?t know|no idea|can'?t remember|skip( this| it)?|i'?ll pass|not sure about this|don'?t remember|no clue)\b/i;

export const isNonAnswer = (answer: string) => {
  const w = wordCount(answer);
  return w < 3 || (NON_ANSWER.test(answer) && w < 40);
};

const lengthScore = (w: number) =>
  w < 15 ? 20 : w < 30 ? 50 : w < IDEAL_WORDS[0] ? 75 : w <= IDEAL_WORDS[1] ? 100 : w <= 300 ? 85 : 70;

const toInt05 = (v: unknown): number | null => {
  if (v === null || v === undefined || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(0, Math.min(5, Math.round(n))) : null;
};

/** Validate one AI grade. Returns null if a required field is missing, so the caller can retry
 *  instead of silently inventing a "3". */
export function normalizeRubricEntry(a: any, n: number): Rubric | null {
  if (!a || typeof a !== "object") return null;
  const accuracy = toInt05(a.accuracy);
  const depth = toInt05(a.depth);
  const structure = toInt05(a.structure);
  if (accuracy === null || depth === null || structure === null) return null;
  const t = String(a.type || "").toLowerCase();
  return {
    n,
    type: t === "intro" || t === "behavioural" ? (t as Rubric["type"]) : "technical",
    accuracy,
    depth,
    structure,
    problem_solving: toInt05(a.problem_solving),
    star: toInt05(a.star),
    reason: String(a.reason || "").slice(0, 240),
  };
}

/** Hard rules applied AFTER the AI grades, so a lenient grade cannot inflate a bad answer. */
export function sanitizeRubric(answer: string, r: Rubric): Rubric {
  if (isNonAnswer(answer)) {
    return {
      ...r,
      accuracy: 0, depth: 0, structure: 0,
      problem_solving: r.problem_solving === null ? null : 0,
      star: r.star === null ? null : 0,
      reason: r.reason || "No real answer was given.",
      flag: "non_answer",
    };
  }
  // Nothing about an answer can be much better than its accuracy.
  const ceiling = r.accuracy <= 1 ? r.accuracy + 1 : Math.min(5, r.accuracy + 2);
  const cap = (v: number | null) => (v === null ? null : Math.min(v, ceiling));
  const capped = { ...r, depth: cap(r.depth) as number, structure: cap(r.structure) as number, problem_solving: cap(r.problem_solving), star: cap(r.star) };
  const changed = capped.depth !== r.depth || capped.structure !== r.structure || capped.problem_solving !== r.problem_solving || capped.star !== r.star;
  return changed ? { ...capped, flag: "capped" } : r;
}

export function computeInterviewScores(answers: string[], rubricIn: Rubric[]) {
  const rubric = rubricIn.map((r, i) => sanitizeRubric(answers[i] ?? "", r));
  const words = answers.map(wordCount);

  // Delivery metrics are measured PER ANSWER, then capped by that answer's accuracy.
  const perAnswer = answers.map((a, i) => {
    const w = Math.max(1, words[i]);
    const fillerScore = clamp(100 - (countMatches(a, FILLERS) / w) * 100 * 15);
    const hedgeScore = clamp(100 - (countMatches(a, HEDGES) / w) * 100 * 10);
    const len = lengthScore(words[i]);
    const cap = deliveryCap(rubric[i].accuracy);
    return {
      communication: Math.min(cap, 0.5 * levelPoints(rubric[i].structure) + 0.25 * len + 0.25 * fillerScore),
      confidence: Math.min(cap, 0.4 * hedgeScore + 0.3 * fillerScore + 0.3 * len),
    };
  });

  const technicalAnswers = rubric.filter((r) => r.type === "technical");
  const techPool = technicalAnswers.length ? technicalAnswers : rubric;
  const technical = avg(techPool.map((r) => 0.6 * levelPoints(r.accuracy) + 0.4 * levelPoints(r.depth)));

  const psVals = rubric.filter((r) => r.problem_solving !== null).map((r) => levelPoints(r.problem_solving as number));
  const problem = psVals.length ? avg(psVals) : avg(techPool.map((r) => levelPoints(r.accuracy)));

  const starVals = rubric.filter((r) => r.star !== null).map((r) => levelPoints(r.star as number));
  const behavioural = starVals.length
    ? avg(starVals)
    : avg(rubric.map((r) => 0.5 * levelPoints(r.structure) + 0.5 * levelPoints(r.depth)));

  const rd = (v: number) => Math.round(clamp(v));
  const out = {
    technical_skills: rd(technical),
    communication: rd(avg(perAnswer.map((p) => p.communication))),
    confidence: rd(avg(perAnswer.map((p) => p.confidence))),
    problem_solving: rd(problem),
    behavioural_fit: rd(behavioural),
  };
  const overall = rd(
    INTERVIEW_WEIGHTS.technical * out.technical_skills +
    INTERVIEW_WEIGHTS.problem_solving * out.problem_solving +
    INTERVIEW_WEIGHTS.communication * out.communication +
    INTERVIEW_WEIGHTS.behavioural * out.behavioural_fit +
    INTERVIEW_WEIGHTS.confidence * out.confidence,
  );

  // Verdict follows the overall score, but cannot say "Hire" if the technical score is weak.
  let verdict = (VERDICTS.find(([min]) => overall >= min) || [0, "No Hire"])[1];
  if (verdict === "Strong Hire" && out.technical_skills < 70) verdict = "Hire";
  if (verdict === "Hire" && out.technical_skills < 55) verdict = "Maybe";

  const totalWords = Math.max(1, words.reduce((a, b) => a + b, 0));
  return {
    ...out,
    overall,
    verdict,
    version: 2,
    partial: answers.length < FULL_SCORE_ANSWERS,
    breakdown: {
      answered: answers.length,
      weights: INTERVIEW_WEIGHTS,
      delivery: {
        avg_words_per_answer: Math.round(avg(words)),
        filler_words_per_100: Math.round((answers.reduce((n, a) => n + countMatches(a, FILLERS), 0) / totalWords) * 1000) / 10,
        hedging_per_100: Math.round((answers.reduce((n, a) => n + countMatches(a, HEDGES), 0) / totalWords) * 1000) / 10,
        non_answers: rubric.filter((r) => r.flag === "non_answer").length,
      },
      answers: rubric.map((q, i) => ({ ...q, words: words[i] })),
    },
  };
}

// ───────────────────────── Resume scoring ─────────────────────────

export type ResumeRubric = { skill_depth: number; experience_relevance: number; education_strength: number };

const RE_EMAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/;
const RE_PHONE = /(\+?\d[\d\s().-]{8,}\d)/;
const RE_LINKS = /(linkedin\.com|github\.com)/i;
const RE_METRIC = /(\d+\s?%|\$\s?\d|₹\s?\d|\b\d{2,}\+?\s?(users|customers|requests|ms|records|students|clients|projects|apis?|lpa|x)\b|\b(increased|reduced|improved|decreased|saved|boosted|cut)\b[^.\n]{0,60}\d)/gi;
const RE_BULLET = /^\s*[•\-*▪●◦‣·]\s+\S/gm;
const RE_DEGREE = /(b\.?\s?tech|b\.?\s?e\b|bachelor|m\.?\s?tech|master|b\.?\s?sc|m\.?\s?sc|mba|bca|mca|ph\.?\s?d|diploma|intermediate|12th|cbse|b\.?\s?com)/i;

/** Structure/format signals measured directly from the resume text (no AI). 0-100. */
export function measureResumePresentation(text: string) {
  const t = text || "";
  const lower = t.toLowerCase();
  const has = (re: RegExp) => re.test(lower);
  const words = wordCount(t);
  const bullets = countMatches(t, RE_BULLET);
  const metrics = countMatches(t, RE_METRIC);

  const parts = {
    email: RE_EMAIL.test(t) ? 15 : 0,
    phone: RE_PHONE.test(t) ? 10 : 0,
    profile_links: RE_LINKS.test(t) ? 10 : 0,
    sections:
      (has(/\beducation\b/) ? 7 : 0) +
      (has(/\bskills?\b|technologies|tech stack/) ? 7 : 0) +
      (has(/\bexperience\b|\binternship\b|\bwork history\b|\bprojects?\b/) ? 7 : 0) +
      (has(/\bsummary\b|\bobjective\b|\bprofile\b|\babout\b/) ? 4 : 0),
    bullets: clamp((bullets / 6) * 15, 0, 15),
    metrics: clamp((metrics / 3) * 15, 0, 15),
    length: words >= 200 && words <= 900 ? 10 : words >= 120 && words <= 1200 ? 5 : 0,
  };
  const total = Math.round(Object.values(parts).reduce((a, b) => a + b, 0));
  return { score: clamp(total), parts, words, bullets, metrics };
}

export function computeResumeScores(input: {
  text: string;
  skills: string[];
  experienceYears: number;
  rubric: ResumeRubric;
}) {
  const lower = input.text.toLowerCase();
  // Only count skills that actually appear in the resume text, the AI cannot pad this list.
  const verifiedSkills = [...new Set(input.skills.map((s) => String(s).trim()).filter(Boolean))]
    .filter((s) => lower.includes(s.toLowerCase()));
  const pres = measureResumePresentation(input.text);
  const years = clamp(Number(input.experienceYears) || 0, 0, 40);

  const technical_skills = Math.round(clamp(0.5 * levelPoints(input.rubric.skill_depth) + 0.5 * clamp((verifiedSkills.length / 12) * 100)));
  const experience = Math.round(clamp(0.65 * levelPoints(input.rubric.experience_relevance) + 0.35 * clamp((years / 3) * 100)));
  const education = Math.round(clamp(0.75 * levelPoints(input.rubric.education_strength) + 0.25 * (RE_DEGREE.test(input.text) ? 100 : 0)));
  const presentation = pres.score;

  const overall_score = Math.round(clamp(0.35 * technical_skills + 0.30 * experience + 0.15 * education + 0.20 * presentation));
  return {
    overall_score,
    scores: { technical_skills, experience, education, presentation },
    verified_skills: verifiedSkills,
    score_breakdown: { presentation: pres, weights: { technical_skills: 0.35, experience: 0.30, education: 0.15, presentation: 0.20 } },
  };
}

// ───────────────────────── ATS score ─────────────────────────

export function computeAtsScore(input: {
  text: string;
  issues: { severity: string }[];
  matchedKeywords: string[];
  missingKeywords: string[];
  hasTarget: boolean;
}) {
  const lower = input.text.toLowerCase();
  const pres = measureResumePresentation(input.text);

  // Contact (20) + sections (25) + content (25) are measured from the text.
  const contact = (pres.parts.email / 15) * 8 + (pres.parts.phone / 10) * 6 + (pres.parts.profile_links / 10) * 6;
  const sections = (pres.parts.sections / 25) * 25;
  const content = (pres.parts.bullets / 15) * 10 + (pres.parts.metrics / 15) * 10 + (pres.parts.length / 10) * 5;

  // Formatting (20): start full, lose points for each problem the AI spotted (AI finds them, we price them).
  const penalty = input.issues.reduce((n, i) => n + (i.severity === "high" ? 7 : i.severity === "low" ? 1 : 3), 0);
  const formatting = clamp(20 - penalty, 0, 20);

  // Keywords (10): only keywords really present in the text count as matched.
  const matched = [...new Set(input.matchedKeywords.map((k) => String(k).trim()).filter((k) => k && lower.includes(k.toLowerCase())))];
  const missing = [...new Set(input.missingKeywords.map((k) => String(k).trim()).filter(Boolean))];
  const kwTotal = matched.length + missing.length;
  const keywords = kwTotal ? (matched.length / kwTotal) * 10 : 0;

  const raw = contact + sections + content + formatting + (input.hasTarget && kwTotal ? keywords : 0);
  const max = 90 + (input.hasTarget && kwTotal ? 10 : 0);
  return {
    score: Math.round(clamp((raw / max) * 100)),
    matched,
    parts: { contact: Math.round(contact), sections: Math.round(sections), content: Math.round(content), formatting: Math.round(formatting), keywords: Math.round(keywords) },
  };
}

// ───────────────────────── Job-fit score ─────────────────────────

export type FitRequirement = {
  requirement: string;
  importance: "must" | "nice";
  status: "met" | "partial" | "missing";
  keywords: string[];
};

export function normalizeRequirements(raw: unknown): FitRequirement[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((r: any) => ({
      requirement: String(r?.requirement || "").trim().slice(0, 160),
      importance: (String(r?.importance || "").toLowerCase() === "nice" ? "nice" : "must") as "must" | "nice",
      status: (["met", "partial", "missing"].includes(String(r?.status)) ? r.status : "missing") as FitRequirement["status"],
      keywords: Array.isArray(r?.keywords) ? r.keywords.map((k: unknown) => String(k).trim()).filter(Boolean).slice(0, 6) : [],
    }))
    .filter((r) => r.requirement)
    .slice(0, 20);
}

export function computeFit(reqs: FitRequirement[], resumeText: string) {
  const lower = (resumeText || "").toLowerCase();
  // The AI says met/partial/missing; we double check against the resume text so it cannot invent evidence.
  const checked = reqs.map((r) => {
    if (!r.keywords.length) return r;
    const found = r.keywords.some((k) => lower.includes(k.toLowerCase()));
    if (r.status === "met" && !found) return { ...r, status: "partial" as const };
    if (r.status === "partial" && !found) return { ...r, status: "missing" as const };
    return r;
  });
  if (!checked.length) return null;

  const weight = (r: FitRequirement) => (r.importance === "must" ? 3 : 1);
  const credit = (r: FitRequirement) => (r.status === "met" ? 1 : r.status === "partial" ? 0.4 : 0);
  const totalW = checked.reduce((n, r) => n + weight(r), 0);
  let score = Math.round(clamp((checked.reduce((n, r) => n + weight(r) * credit(r), 0) / totalW) * 100));

  const musts = checked.filter((r) => r.importance === "must");
  const mustMissing = musts.filter((r) => r.status === "missing");
  if (musts.length && mustMissing.length / musts.length > 0.5) score = Math.min(score, 39);
  else if (mustMissing.length >= 2) score = Math.min(score, 69);

  return {
    score,
    verdict: score >= 70 ? "suitable" : score >= 40 ? "partially_suitable" : "not_suitable",
    requirements: checked,
    missing_must_haves: mustMissing.map((r) => r.requirement),
  };
}
