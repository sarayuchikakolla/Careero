export interface Submission {
  id: string;
  problem_id: string;
  language: string;
  code: string;
  passed: number;
  total: number;
  score: number;
  solved: boolean;
  seconds_spent: number | null;
  created_at: string;
}

export interface ProblemProgress {
  attempts: number;
  bestScore: number;
  solved: boolean;
}

/** Best score per problem across all attempts. */
export function progressByProblem(subs: Submission[]): Record<string, ProblemProgress> {
  const out: Record<string, ProblemProgress> = {};
  for (const s of subs) {
    const p = (out[s.problem_id] ??= { attempts: 0, bestScore: 0, solved: false });
    p.attempts += 1;
    p.bestScore = Math.max(p.bestScore, s.score);
    p.solved = p.solved || s.solved;
  }
  return out;
}

export function codingSummary(subs: Submission[], totalProblems: number) {
  const prog = progressByProblem(subs);
  const attempted = Object.values(prog);
  const solved = attempted.filter((p) => p.solved).length;
  const avgBest = attempted.length ? Math.round(attempted.reduce((a, p) => a + p.bestScore, 0) / attempted.length) : null;
  return { solved, attempted: attempted.length, total: totalProblems, avgBest };
}
