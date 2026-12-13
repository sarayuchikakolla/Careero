// Client-side score helpers. The numbers themselves are computed on the server
// (supabase/functions/_shared/scoring.ts); this file only decides what to TRUST and how to LABEL it.

export interface InterviewScores {
  technical_skills: number;
  communication: number;
  confidence: number;
  problem_solving: number;
  behavioural_fit: number;
  overall: number;
  verdict?: string;
  version?: number;
  partial?: boolean;
  breakdown?: unknown;
}

export const FINAL_MARKER = /\[INTERVIEW COMPLETE\]/i;

/** The interviewer's closing message ends with [INTERVIEW COMPLETE]. */
export const isFinalMessage = (text: string) => FINAL_MARKER.test(text);

/** Hide the marker (and any score lines an older session may contain) from the chat bubble. */
export const cleanMessage = (text: string) =>
  text
    .replace(/\[INTERVIEW COMPLETE\]/gi, "")
    .replace(/^\s*(technical skills|communication|confidence|problem solving|behaviou?ral fit|overall score|final verdict)\s*[:\-–—].*$/gim, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

/**
 * A score is only trusted if the rubric engine produced it (version >= 2).
 * Older sessions hold numbers the AI wrote itself in its closing message, so they are
 * treated as "not scored" until the user re-scores them from the Results page.
 */
export const isVerifiedScore = (scores: any): scores is InterviewScores =>
  !!scores && typeof scores.overall === "number" && Number(scores.version) >= 2 && !!scores.breakdown;

// One set of thresholds for the whole app (matches the hire verdicts on the server).
export const READY_AT = 80;
export const GETTING_THERE_AT = 65;
export const NEEDS_PRACTICE_AT = 50;

export const scoreLabel = (score: number | null | undefined) => {
  if (score === null || score === undefined) return { label: "Not Yet Scored", color: "text-muted-foreground" };
  if (score >= READY_AT) return { label: "Interview Ready", color: "text-green-500" };
  if (score >= GETTING_THERE_AT) return { label: "Getting There", color: "text-yellow-500" };
  if (score >= NEEDS_PRACTICE_AT) return { label: "Needs Practice", color: "text-orange-500" };
  return { label: "Not Ready Yet", color: "text-red-500" };
};

const RECENCY_WEIGHTS = [0.35, 0.25, 0.2, 0.12, 0.08];

/**
 * Readiness = recency-weighted average of the latest (up to 5) interview scores that were
 * produced by the rubric engine. Resume scores and unscored/legacy sessions are NOT included,
 * and a real score of 0 counts (the old code treated 0 as "missing").
 */
export function computeReadiness(sessions: any[]): { score: number | null; used: number; skippedLegacy: number } {
  const completed = sessions
    .filter((s) => s.status === "completed")
    .sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at));
  const verified = completed.filter((s) => isVerifiedScore(s.scores)).slice(0, RECENCY_WEIGHTS.length);
  const skippedLegacy = completed.filter((s) => s.scores && !isVerifiedScore(s.scores)).length;
  if (!verified.length) return { score: null, used: 0, skippedLegacy };
  const w = RECENCY_WEIGHTS.slice(0, verified.length);
  const total = w.reduce((a, b) => a + b, 0);
  const score = verified.reduce((sum, s, i) => sum + s.scores.overall * w[i], 0) / total;
  return { score: Math.round(score), used: verified.length, skippedLegacy };
}
