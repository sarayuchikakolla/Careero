import { supabase } from "@/integrations/supabase/client";

export type Verdict = "passed" | "wrong_answer" | "runtime_error" | "time_limit" | "compile_error" | "error";

export interface TestVerdict {
  index: number;
  hidden: boolean;
  status: Verdict;
  passed: boolean;
  time_ms: number | null;
  memory_kb: number | null;
  input?: string;
  expected?: string;
  actual?: string;
  error?: string;
}

export interface Summary { passed: number; total: number; score: number; solved: boolean }

export interface ProblemRunResult {
  mode: "samples" | "submit";
  language: string;
  compile_error?: string;
  results: TestVerdict[];
  summary: Summary;
  saved?: boolean;
  save_error?: string;
}

export interface CustomRunResult {
  mode: "custom";
  language: string;
  status: "ok" | Exclude<Verdict, "passed" | "wrong_answer">;
  description: string;
  stdout: string;
  stderr: string;
  compile_output: string;
  time_ms: number | null;
  memory_kb: number | null;
}

// supabase-js hides the JSON body of a failed function call inside error.context. Read it to show the real reason.
async function errorMessage(error: unknown, fallback: string): Promise<string> {
  let msg = (error as { message?: string } | null)?.message || fallback;
  try {
    const body = await (error as { context?: Response }).context?.json?.();
    if (body?.error) msg = body.error;
  } catch { /* ignore */ }
  return msg;
}

async function call<T>(body: Record<string, unknown>): Promise<T> {
  const { data, error } = await supabase.functions.invoke("run-code", { body });
  if (error) throw new Error(await errorMessage(error, "The code runner is not reachable. Is the run-code function deployed?"));
  const payload = data as { error?: string } | null;
  if (payload?.error) throw new Error(payload.error);
  return data as T;
}

export const runProblem = (o: { mode: "samples" | "submit"; problemId: string; language: string; code: string; secondsSpent?: number }) =>
  call<ProblemRunResult>({ mode: o.mode, problem_id: o.problemId, language: o.language, code: o.code, seconds_spent: o.secondsSpent });

export const runCustom = (o: { language: string; code: string; stdin: string }) =>
  call<CustomRunResult>({ mode: "custom", language: o.language, code: o.code, stdin: o.stdin });

/** One headline for a whole run, like online judges show. */
export function headline(res: ProblemRunResult): { label: string; ok: boolean } {
  if (res.compile_error) return { label: "Compilation Error", ok: false };
  if (res.summary.solved) return { label: "Accepted", ok: true };
  const has = (s: Verdict) => res.results.some((r) => r.status === s);
  if (has("runtime_error")) return { label: "Runtime Error", ok: false };
  if (has("time_limit")) return { label: "Time Limit Exceeded", ok: false };
  if (has("error")) return { label: "Runner Error", ok: false };
  return { label: "Wrong Answer", ok: false };
}

export const VERDICT_LABEL: Record<Verdict, string> = {
  passed: "Passed",
  wrong_answer: "Wrong Answer",
  runtime_error: "Runtime Error",
  time_limit: "Time Limit Exceeded",
  compile_error: "Compilation Error",
  error: "Runner Error",
};
