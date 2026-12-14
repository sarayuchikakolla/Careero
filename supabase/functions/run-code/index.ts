// Online judge: runs the student's program against a problem's test cases (or custom input) on a real compiler.
// Code is executed by a Judge0 server (default: the free public instance). See README / SCORING.md for options.
import { PROBLEM_TESTS } from "../_shared/problemTests.ts";
import {
  LANGS, LANGUAGE_KEYS, clip, fromB64, judgeOne, limitsFor, pickLanguageId, runOutcome, summarize, toB64,
  type RawResult, type TestVerdict,
} from "../_shared/judge.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

// ── Runner configuration (Supabase secrets) ───────────────────────────────
const env = (k: string) => Deno.env.get(k) ?? "";
const JUDGE0_URL = (env("JUDGE0_URL") || "https://ce.judge0.com").replace(/\/+$/, "");
let EXTRA_HEADERS: Record<string, string> = {};
try { EXTRA_HEADERS = env("JUDGE0_HEADERS") ? JSON.parse(env("JUDGE0_HEADERS")) : {}; } catch { /* ignore bad JSON */ }

const MAX_CODE = 100_000;
const MAX_STDIN = 100_000;
const BATCH = 20; // Judge0's default batch limit
const DEADLINE_MS = 55_000;

class RunnerError extends Error {
  constructor(message: string, public status = 502) { super(message); }
}

async function judge0(path: string, init: RequestInit = {}): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(`${JUDGE0_URL}${path}`, {
      ...init,
      headers: { "Content-Type": "application/json", Accept: "application/json", ...EXTRA_HEADERS, ...(init.headers ?? {}) },
    });
  } catch {
    throw new RunnerError("The code runner is unreachable right now. Please try again in a moment.", 503);
  }
  if (res.status === 429) throw new RunnerError("The code runner is busy (rate limit). Wait a few seconds and try again.", 429);
  if (res.status === 401 || res.status === 403) throw new RunnerError("The code runner rejected the credentials. Check the JUDGE0_URL / JUDGE0_HEADERS secrets.", 502);
  return res;
}

// language ids are resolved from the server's own list and cached for the life of this instance
let languageCache: { at: number; list: { id: number; name: string }[] } | null = null;
async function languageList() {
  if (languageCache && Date.now() - languageCache.at < 3_600_000) return languageCache.list;
  try {
    const res = await judge0("/languages");
    if (res.ok) {
      const list = (await res.json()) as { id: number; name: string }[];
      if (Array.isArray(list) && list.length) { languageCache = { at: Date.now(), list }; return list; }
    }
  } catch (e) { if (e instanceof RunnerError && e.status !== 503) throw e; }
  return [];
}
async function languageId(key: string) {
  const picked = pickLanguageId(await languageList(), key);
  return picked?.id ?? LANGS[key].fallbackId;
}

interface Job { stdin: string }

/** Runs the same source code on several inputs and returns one raw result per input, in order. */
async function runJobs(key: string, code: string, jobs: Job[], timeLimit: number): Promise<RawResult[]> {
  const language_id = await languageId(key);
  const limits = limitsFor(key, timeLimit);
  const out: RawResult[] = [];
  const started = Date.now();

  for (let from = 0; from < jobs.length; from += BATCH) {
    const chunk = jobs.slice(from, from + BATCH);
    const make = (withLimits: boolean) => JSON.stringify({
      submissions: chunk.map((j) => ({
        source_code: toB64(code), language_id, stdin: toB64(j.stdin),
        ...(withLimits ? limits : {}),
      })),
    });
    let res = await judge0("/submissions/batch?base64_encoded=true", { method: "POST", body: make(true) });
    if (res.status === 422) res = await judge0("/submissions/batch?base64_encoded=true", { method: "POST", body: make(false) }); // limits above this server's maximum
    if (!res.ok) throw new RunnerError(`The code runner returned an error (${res.status}).`);
    const created = (await res.json()) as { token?: string }[];
    const tokens = created.map((c) => c.token ?? "");
    if (tokens.some((t) => !t)) throw new RunnerError("The code runner could not accept this submission.");

    let results: RawResult[] = [];
    let wait = 600;
    for (;;) {
      await new Promise((r) => setTimeout(r, wait));
      wait = Math.min(1500, wait + 300);
      const poll = await judge0(`/submissions/batch?tokens=${tokens.join(",")}&base64_encoded=true&fields=token,status,stdout,stderr,compile_output,message,time,memory`);
      if (!poll.ok) throw new RunnerError(`The code runner returned an error (${poll.status}).`);
      results = ((await poll.json()) as { submissions: RawResult[] }).submissions;
      if (results.every((r) => (r.status?.id ?? 0) > 2)) break;
      if (Date.now() - started > DEADLINE_MS) throw new RunnerError("The code runner took too long to answer. Please try again.", 504);
    }
    out.push(...results);
  }
  return out;
}

// ── Auth: only signed-in users may run code ───────────────────────────────
async function currentUserId(req: Request): Promise<string | null> {
  if (env("RUN_CODE_SKIP_AUTH") === "1") return "local-test-user"; // local testing only, never set in production
  const auth = req.headers.get("Authorization");
  if (!auth || !env("SUPABASE_URL")) return null;
  try {
    const res = await fetch(`${env("SUPABASE_URL")}/auth/v1/user`, { headers: { Authorization: auth, apikey: env("SUPABASE_ANON_KEY") } });
    if (!res.ok) return null;
    return ((await res.json()) as { id?: string }).id ?? null;
  } catch { return null; }
}

async function saveSubmission(row: Record<string, unknown>): Promise<string | null> {
  const key = env("SUPABASE_SERVICE_ROLE_KEY");
  if (!key || !env("SUPABASE_URL")) return "service key not available";
  try {
    const res = await fetch(`${env("SUPABASE_URL")}/rest/v1/coding_submissions`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify(row),
    });
    return res.ok ? null : `${res.status} ${clip(await res.text(), 200)}`;
  } catch (e) { return e instanceof Error ? e.message : "save failed"; }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  try {
    const userId = await currentUserId(req);
    if (!userId) return json({ error: "Please sign in to run code." }, 401);

    const body = await req.json();
    const mode = String(body.mode ?? "");

    if (mode === "health") {
      const list = await languageList();
      return json({
        runner: JUDGE0_URL, reachable: list.length > 0,
        languages: Object.fromEntries(LANGUAGE_KEYS.map((k) => [k, pickLanguageId(list, k)?.name ?? null])),
      });
    }

    const language = String(body.language ?? "");
    const code = String(body.code ?? "");
    if (!LANGS[language]) return json({ error: `Unsupported language "${language}".` }, 400);
    if (!code.trim()) return json({ error: "Write some code first." }, 400);
    if (code.length > MAX_CODE) return json({ error: "Your code is too long." }, 400);

    // ── Custom input: run once and show the raw output ──
    if (mode === "custom") {
      const stdin = String(body.stdin ?? "");
      if (stdin.length > MAX_STDIN) return json({ error: "Custom input is too long." }, 400);
      const [r] = await runJobs(language, code, [{ stdin }], 3);
      const outcome = runOutcome(r.status?.id);
      return json({
        mode, language, status: outcome === "ok" ? "ok" : outcome, description: r.status?.description ?? "",
        stdout: clip(fromB64(r.stdout), 20_000), stderr: clip(fromB64(r.stderr) || fromB64(r.message), 5_000),
        compile_output: clip(fromB64(r.compile_output), 5_000),
        time_ms: r.time != null ? Math.round(parseFloat(r.time) * 1000) : null, memory_kb: r.memory ?? null,
      });
    }

    // ── Problem tests ──
    if (mode !== "samples" && mode !== "submit") return json({ error: "Unknown mode." }, 400);
    const spec = PROBLEM_TESTS[String(body.problem_id ?? "")];
    if (!spec) return json({ error: "Unknown problem." }, 404);

    const cases = mode === "samples" ? spec.tests.filter((t) => t[2] === 1) : spec.tests;
    const raws = await runJobs(language, code, cases.map((t) => ({ stdin: t[0] })), spec.timeLimit);
    const verdicts: TestVerdict[] = cases.map((t, i) => judgeOne(i, raws[i] ?? {}, t[0], t[1], t[2] === 1));

    const compileFail = verdicts.length > 0 && verdicts.every((v) => v.status === "compile_error");
    const compile_error = compileFail ? clip(fromB64(raws[0]?.compile_output) || fromB64(raws[0]?.message) || "Compilation failed.", 4000) : undefined;
    const summary = summarize(verdicts, cases.length);

    let saved: boolean | undefined, save_error: string | undefined;
    if (mode === "submit") {
      const err = await saveSubmission({
        user_id: userId, problem_id: String(body.problem_id), language, code,
        passed: summary.passed, total: summary.total, score: summary.score, solved: summary.solved,
        seconds_spent: Number.isFinite(Number(body.seconds_spent)) ? Math.max(0, Math.round(Number(body.seconds_spent))) : null,
      });
      saved = !err; if (err) save_error = err;
    }
    return json({ mode, language, compile_error, results: verdicts, summary, saved, save_error });
  } catch (e) {
    if (e instanceof RunnerError) return json({ error: e.message }, e.status);
    console.error("run-code error:", e);
    return json({ error: e instanceof Error ? e.message : "Unexpected error" }, 500);
  }
});y

