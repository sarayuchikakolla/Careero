import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Editor, { type OnMount } from "@monaco-editor/react";
import {
  AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, Clock, Copy, Lightbulb, Loader2, Minus, Play, Plus,
  RotateCcw, Send, Terminal, XCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import NotFound from "@/pages/NotFound";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { getProblem, PROBLEMS } from "@/lib/codingProblems";
import { DEFAULT_LANGUAGE, LANGUAGES, getLanguage } from "@/lib/codeLanguages";
import {
  headline, runCustom, runProblem, VERDICT_LABEL,
  type CustomRunResult, type ProblemRunResult,
} from "@/lib/codeRunner";
import type { Submission } from "@/lib/codingStats";

const LANG_KEY = "careero:code-lang";
const draftKey = (id: string, lang: string) => `careero:code:${id}:${lang}`;
const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } };
const fmtClock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

type RunKind = "samples" | "submit" | "custom";

const Pre = ({ label, text }: { label: string; text: string }) => (
  <div>
    <div className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</div>
    <pre className="mt-0.5 max-h-40 overflow-auto whitespace-pre-wrap rounded bg-muted/60 p-2 font-mono text-xs text-foreground">{text === "" ? "(empty)" : text}</pre>
  </div>
);

const CodeWorkspace = () => {
  const { id } = useParams();
  const problem = getProblem(id);
  const { user } = useAuth();
  const { toast } = useToast();

  const [language, setLanguage] = useState<string>(() => (LANGUAGES.some((l) => l.id === read(LANG_KEY)) ? (read(LANG_KEY) as string) : DEFAULT_LANGUAGE));
  const [code, setCode] = useState("");
  const [running, setRunning] = useState<RunKind | null>(null);
  const [tab, setTab] = useState<"results" | "custom">("results");
  const [resp, setResp] = useState<ProblemRunResult | null>(null);
  const [runnerError, setRunnerError] = useState<string | null>(null);
  const [stdin, setStdin] = useState("");
  const [customOut, setCustomOut] = useState<CustomRunResult | null>(null);
  const [fontSize, setFontSize] = useState(14);
  const [hintsShown, setHintsShown] = useState(0);
  const [history, setHistory] = useState<Submission[]>([]);
  const [seconds, setSeconds] = useState(0);
  const startedAt = useRef(Date.now());
  const runRef = useRef<(k: RunKind) => void>(() => undefined);

  const lang = getLanguage(language);

  // Load the draft (or the language template) whenever the problem or language changes
  useEffect(() => {
    if (!problem) return;
    setCode(read(draftKey(problem.id, language)) ?? lang.template);
    setResp(null);
    setRunnerError(null);
    setCustomOut(null);
  }, [problem, language, lang.template]);

  // New problem: restart the timer, hints and the custom input box (prefilled with the first example)
  useEffect(() => {
    startedAt.current = Date.now();
    setSeconds(0);
    setHintsShown(0);
    setTab("results");
    setStdin(problem ? problem.examples[0]?.input ?? "" : "");
    const timer = setInterval(() => setSeconds(Math.floor((Date.now() - startedAt.current) / 1000)), 1000);
    return () => clearInterval(timer);
  }, [id, problem]);

  const loadHistory = useCallback(async () => {
    if (!user || !problem) return;
    const { data } = await (supabase as any)
      .from("coding_submissions")
      .select("id, problem_id, language, passed, total, score, solved, seconds_spent, created_at")
      .eq("user_id", user.id)
      .eq("problem_id", problem.id)
      .order("created_at", { ascending: false })
      .limit(5);
    setHistory(data || []);
  }, [user, problem]);
  useEffect(() => { loadHistory(); }, [loadHistory]);

  const changeLanguage = (next: string) => {
    write(LANG_KEY, next);
    setLanguage(next);
  };

  const onChange = (v: string | undefined) => {
    const next = v ?? "";
    setCode(next);
    if (problem) write(draftKey(problem.id, language), next);
  };

  const onMount: OnMount = (editor, monaco) => {
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => runRef.current("samples"));
  };

  const next = useMemo(() => {
    if (!problem) return undefined;
    const i = PROBLEMS.findIndex((p) => p.id === problem.id);
    return PROBLEMS[i + 1];
  }, [problem]);

  if (!problem) return <NotFound />;

  const execute = async (kind: RunKind) => {
    if (running) return;
    if (!code.trim() || code.trim() === lang.template.trim()) {
      toast({ title: "Write some code first", description: "The editor still has the starter template." });
      return;
    }
    setRunning(kind);
    setRunnerError(null);
    setTab(kind === "custom" ? "custom" : "results");
    try {
      if (kind === "custom") {
        setCustomOut(await runCustom({ language, code, stdin }));
      } else {
        setResp(null);
        const res = await runProblem({ mode: kind, problemId: problem.id, language, code, secondsSpent: seconds });
        setResp(res);
        if (kind === "submit") {
          let saved = res.saved;
          if (saved === false && user) {
            // the server could not save it, so try from the browser instead
            const { error } = await (supabase as any).from("coding_submissions").insert({
              user_id: user.id, problem_id: problem.id, language, code,
              passed: res.summary.passed, total: res.summary.total, score: res.summary.score, solved: res.summary.solved, seconds_spent: seconds,
            });
            saved = !error;
          }
          if (saved) loadHistory();
          else toast({ title: "Result not saved", description: "Your result is shown below but could not be stored. Check that the coding_submissions table exists.", variant: "destructive" });
          toast({ title: res.summary.solved ? "Accepted 🎉" : `${res.summary.passed} of ${res.summary.total} tests passed`, description: `Score: ${res.summary.score}%` });
        }
      }
    } catch (e) {
      setRunnerError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setRunning(null);
    }
  };
  runRef.current = execute;

  const reset = () => {
    if (!window.confirm("Reset to the starter template? Your current code will be lost.")) return;
    setCode(lang.template);
    write(draftKey(problem.id, language), lang.template);
    setResp(null);
    setRunnerError(null);
  };

  const diff = { Easy: "text-green-600 dark:text-green-400", Medium: "text-yellow-600 dark:text-yellow-400", Hard: "text-red-600 dark:text-red-400" }[problem.difficulty];
  const head = resp ? headline(resp) : null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 pt-24 pb-10">
        <Link to="/practice" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-3">
          <ArrowLeft className="h-4 w-4" /> All problems
        </Link>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          {/* ───────── Problem statement ───────── */}
          <section className="rounded-xl border border-border bg-card p-5 lg:max-h-[calc(100vh-9rem)] lg:overflow-y-auto">
            <div className="flex items-start justify-between gap-3">
              <h1 className="text-xl font-bold text-foreground">{problem.title}</h1>
              <span className={`shrink-0 text-sm font-semibold ${diff}`}>{problem.difficulty}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <Badge variant="outline" className="text-xs">{problem.category}</Badge>
              {problem.topics.map((t) => (<Badge key={t} variant="secondary" className="text-xs">{t}</Badge>))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Time limit {problem.timeLimit}s (C/C++ speed; other languages get extra time) · {problem.totalTests} test cases</p>

            <p className="mt-4 text-sm leading-relaxed text-foreground whitespace-pre-wrap">
              {problem.description.split("`").map((part, i) => (i % 2 ? <code key={i} className="rounded bg-muted px-1 py-0.5 text-xs">{part}</code> : part))}
            </p>

            <h3 className="mt-5 text-sm font-semibold text-foreground">Input Format</h3>
            <p className="mt-1 text-sm text-muted-foreground">{problem.inputFormat.split("`").map((part, i) => (i % 2 ? <code key={i} className="rounded bg-muted px-1 py-0.5 text-xs">{part}</code> : part))}</p>
            <h3 className="mt-4 text-sm font-semibold text-foreground">Output Format</h3>
            <p className="mt-1 text-sm text-muted-foreground">{problem.outputFormat.split("`").map((part, i) => (i % 2 ? <code key={i} className="rounded bg-muted px-1 py-0.5 text-xs">{part}</code> : part))}</p>

            <h3 className="mt-5 text-sm font-semibold text-foreground">Examples</h3>
            <div className="mt-2 space-y-3">
              {problem.examples.map((ex, i) => (
                <div key={i} className="rounded-lg border border-border p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold text-foreground">Example {i + 1}</span>
                    <Button size="sm" variant="ghost" className="h-7 gap-1 px-2 text-xs text-muted-foreground" onClick={() => { setStdin(ex.input); setTab("custom"); }}>
                      <Copy className="h-3 w-3" /> Use as custom input
                    </Button>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <Pre label="Input" text={ex.input} />
                    <Pre label="Output" text={ex.output} />
                  </div>
                  {ex.explanation && <p className="mt-2 text-xs text-muted-foreground">{ex.explanation}</p>}
                </div>
              ))}
            </div>

            <h3 className="mt-5 text-sm font-semibold text-foreground">Constraints</h3>
            <ul className="mt-1 list-disc pl-5 text-xs text-muted-foreground space-y-0.5">
              {problem.constraints.map((c) => (<li key={c}>{c}</li>))}
            </ul>

            <div className="mt-5">
              <Button size="sm" variant="outline" disabled={hintsShown >= problem.hints.length} onClick={() => setHintsShown((n) => n + 1)} className="gap-2">
                <Lightbulb className="h-4 w-4" />
                {problem.hints.length === 0 ? "No hints" : hintsShown >= problem.hints.length ? "No more hints" : `Show hint (${hintsShown}/${problem.hints.length})`}
              </Button>
              {problem.hints.slice(0, hintsShown).map((h, i) => (
                <p key={i} className="mt-2 rounded-lg border border-primary/30 bg-primary/5 p-3 text-sm text-foreground">💡 {h}</p>
              ))}
            </div>

            {history.length > 0 && (
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-foreground">Your recent submissions</h3>
                <ul className="mt-2 space-y-1.5 text-xs">
                  {history.map((h) => (
                    <li key={h.id} className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
                      <span className="text-muted-foreground">{getLanguage(h.language).label} · {new Date(h.created_at).toLocaleString()}</span>
                      <span className={h.solved ? "font-semibold text-green-600 dark:text-green-400" : "font-semibold text-foreground"}>
                        {h.passed}/{h.total} · {h.score}%
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* ───────── Editor + results ───────── */}
          <section className="flex min-w-0 flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={language}
                  onChange={(e) => changeLanguage(e.target.value)}
                  disabled={!!running}
                  className="h-9 rounded-md border border-input bg-background px-3 text-sm text-foreground"
                  aria-label="Language"
                >
                  {LANGUAGES.map((l) => (<option key={l.id} value={l.id}>{l.label}</option>))}
                </select>
                <div className="flex items-center rounded-md border border-input">
                  <Button size="icon" variant="ghost" className="h-9 w-8" onClick={() => setFontSize((s) => Math.max(10, s - 1))} aria-label="Smaller font"><Minus className="h-3.5 w-3.5" /></Button>
                  <span className="w-7 text-center text-xs text-muted-foreground">{fontSize}</span>
                  <Button size="icon" variant="ghost" className="h-9 w-8" onClick={() => setFontSize((s) => Math.min(24, s + 1))} aria-label="Larger font"><Plus className="h-3.5 w-3.5" /></Button>
                </div>
                <Button size="sm" variant="ghost" onClick={reset} disabled={!!running} className="gap-1.5 text-muted-foreground">
                  <RotateCcw className="h-4 w-4" /> Reset
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground"><Clock className="h-4 w-4" />{fmtClock(seconds)}</span>
                <Button size="sm" variant="outline" onClick={() => execute("samples")} disabled={!!running} className="gap-2" title="Run the example tests (Ctrl+Enter)">
                  {running === "samples" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />} Run
                </Button>
                <Button size="sm" onClick={() => execute("submit")} disabled={!!running} className="gap-2 gradient-primary text-primary-foreground border-0 hover:opacity-90">
                  {running === "submit" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Submit
                </Button>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-border">
              <Editor
                height="46vh"
                language={lang.monaco}
                path={`${problem.id}.${lang.id}`}
                theme="vs-dark"
                value={code}
                onChange={onChange}
                onMount={onMount}
                options={{ fontSize, minimap: { enabled: false }, scrollBeyondLastLine: false, automaticLayout: true, tabSize: lang.tabSize, padding: { top: 12 } }}
                loading={<Loader2 className="h-6 w-6 animate-spin text-primary" />}
              />
            </div>

            {/* Output panel */}
            <div className="rounded-xl border border-border bg-card">
              <div className="flex border-b border-border text-sm">
                {([["results", "Test results"], ["custom", "Custom input"]] as const).map(([k, label]) => (
                  <button key={k} onClick={() => setTab(k)}
                    className={`px-4 py-2 font-medium ${tab === k ? "border-b-2 border-primary text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                    {label}
                  </button>
                ))}
              </div>

              <div className="min-h-[9rem] p-4">
                {runnerError && (
                  <div className="mb-3 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
                    <div className="mb-1 flex items-center gap-2 font-semibold"><AlertTriangle className="h-4 w-4" /> Could not run your code</div>
                    <p className="text-xs">{runnerError}</p>
                  </div>
                )}

                {/* ── Test results ── */}
                {tab === "results" && (
                  <>
                    {running && running !== "custom" && (
                      <p className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> {running === "submit" ? "Judging all test cases…" : "Running the example tests…"}</p>
                    )}
                    {!running && !resp && !runnerError && (
                      <p className="text-sm text-muted-foreground">
                        <b>Run</b> (Ctrl+Enter) checks the example tests. <b>Submit</b> judges every test, including hidden ones, and saves your score.
                        Your program must read from standard input and print to standard output.
                      </p>
                    )}
                    {resp && head && (
                      <>
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                          <div className={`flex items-center gap-2 text-base font-semibold ${head.ok ? "text-green-600 dark:text-green-400" : "text-destructive"}`}>
                            {head.ok ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                            {head.label}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            {resp.summary.passed} / {resp.summary.total} tests passed{resp.mode === "samples" ? " (examples only)" : ""}
                            {resp.mode === "submit" && <Badge className="gradient-primary text-primary-foreground border-0">Score {resp.summary.score}%</Badge>}
                          </div>
                        </div>

                        {resp.compile_error ? (
                          <pre className="whitespace-pre-wrap rounded-lg border border-destructive/40 bg-destructive/10 p-3 font-mono text-xs text-destructive">{resp.compile_error}</pre>
                        ) : (
                          <>
                            <div className="mb-3 flex flex-wrap gap-1.5">
                              {resp.results.map((r) => (
                                <span key={r.index} title={`${r.hidden ? "Hidden test" : "Example"} ${r.index + 1}: ${VERDICT_LABEL[r.status]}`}
                                  className={`flex h-7 min-w-7 items-center justify-center rounded px-1.5 text-xs font-semibold ${r.passed ? "bg-green-500/15 text-green-600 dark:text-green-400" : "bg-destructive/15 text-destructive"}`}>
                                  {r.index + 1}
                                </span>
                              ))}
                            </div>
                            <ul className="space-y-2">
                              {resp.results.filter((r) => !r.passed || !r.hidden).map((r) => (
                                <li key={r.index} className="rounded-lg border border-border p-3 text-xs">
                                  <div className="flex items-center justify-between">
                                    <span className="flex items-center gap-2 font-semibold text-foreground">
                                      {r.passed ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <XCircle className="h-4 w-4 text-destructive" />}
                                      {r.hidden ? `Hidden test ${r.index + 1}` : `Example ${r.index + 1}`}
                                      <span className="font-normal text-muted-foreground">{VERDICT_LABEL[r.status]}</span>
                                    </span>
                                    <span className="text-muted-foreground">{r.time_ms != null ? `${r.time_ms} ms` : ""}{r.memory_kb ? ` · ${(r.memory_kb / 1024).toFixed(1)} MB` : ""}</span>
                                  </div>
                                  {!r.passed && r.input !== undefined && (
                                    <div className="mt-2 grid gap-2 sm:grid-cols-3">
                                      <Pre label="Input" text={r.input} />
                                      <Pre label="Expected" text={r.expected ?? ""} />
                                      <Pre label="Your output" text={r.actual ?? ""} />
                                    </div>
                                  )}
                                  {!r.passed && r.hidden && r.status === "wrong_answer" && (
                                    <p className="mt-2 text-muted-foreground">Your output was wrong for a case you can’t see. Think about edge cases: smallest and largest values, negatives, duplicates, empty-looking input.</p>
                                  )}
                                  {!r.passed && r.status === "time_limit" && (
                                    <p className="mt-2 text-muted-foreground">Your program was too slow. Look for a faster algorithm or an infinite loop.</p>
                                  )}
                                  {r.error && r.status !== "time_limit" && <pre className="mt-2 max-h-40 overflow-auto whitespace-pre-wrap font-mono text-destructive">{r.error}</pre>}
                                </li>
                              ))}
                            </ul>
                          </>
                        )}

                        {resp.mode === "submit" && resp.summary.solved && next && (
                          <Link to={`/practice/${next.id}`} className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                            Next problem: {next.title} <ArrowRight className="h-4 w-4" />
                          </Link>
                        )}
                      </>
                    )}
                  </>
                )}

                {/* ── Custom input ── */}
                {tab === "custom" && (
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold text-foreground" htmlFor="custom-stdin">Input (stdin)</label>
                      <textarea
                        id="custom-stdin"
                        value={stdin}
                        onChange={(e) => setStdin(e.target.value)}
                        rows={4}
                        spellCheck={false}
                        className="mt-1 w-full rounded-md border border-input bg-background p-2 font-mono text-xs text-foreground"
                        placeholder="Type any input for your program…"
                      />
                    </div>
                    <Button size="sm" variant="outline" onClick={() => execute("custom")} disabled={!!running} className="gap-2">
                      {running === "custom" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Terminal className="h-4 w-4" />} Run with this input
                    </Button>
                    {customOut && (
                      <div className="space-y-2">
                        <div className={`text-sm font-semibold ${customOut.status === "ok" ? "text-green-600 dark:text-green-400" : "text-destructive"}`}>
                          {customOut.status === "ok" ? "Finished" : customOut.status === "compile_error" ? "Compilation Error" : customOut.status === "time_limit" ? "Time Limit Exceeded" : customOut.status === "runtime_error" ? "Runtime Error" : "Runner Error"}
                          <span className="ml-2 text-xs font-normal text-muted-foreground">{customOut.time_ms != null ? `${customOut.time_ms} ms` : ""}</span>
                        </div>
                        {customOut.compile_output && <Pre label="Compiler output" text={customOut.compile_output} />}
                        <Pre label="Output (stdout)" text={customOut.stdout} />
                        {customOut.stderr && <Pre label="Errors (stderr)" text={customOut.stderr} />}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default CodeWorkspace;
