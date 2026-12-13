import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { ArrowLeft, CheckCircle2, Clock, Lightbulb, Loader2, Play, RotateCcw, Send, XCircle, AlertTriangle } from "lucide-react";
import Navbar from "@/components/Navbar";
import NotFound from "@/pages/NotFound";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { getProblem } from "@/lib/codingProblems";
import { runTests, type Language } from "@/lib/codeRunner";
import { summarize, type TestResult } from "@/lib/codeHarness";
import type { Submission } from "@/lib/codingStats";

const draftKey = (id: string, lang: Language) => `careero:code:${id}:${lang}`;
const loadDraft = (id: string, lang: Language) => {
  try { return localStorage.getItem(draftKey(id, lang)); } catch { return null; }
};
const saveDraft = (id: string, lang: Language, code: string) => {
  try { localStorage.setItem(draftKey(id, lang), code); } catch { /* storage unavailable */ }
};
const fmtClock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

const CodeWorkspace = () => {
  const { id } = useParams();
  const problem = getProblem(id);
  const { user } = useAuth();
  const { toast } = useToast();

  const [language, setLanguage] = useState<Language>("javascript");
  const [code, setCode] = useState("");
  const [running, setRunning] = useState<null | "run" | "submit">(null);
  const [status, setStatus] = useState("");
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [fatal, setFatal] = useState<string | null>(null);
  const [mode, setMode] = useState<"run" | "submit">("run");
  const [hintsShown, setHintsShown] = useState(0);
  const [history, setHistory] = useState<Submission[]>([]);
  const [seconds, setSeconds] = useState(0);
  const startedAt = useRef(Date.now());

  // Load draft (or starter code) whenever the problem or language changes
  useEffect(() => {
    if (!problem) return;
    setCode(loadDraft(problem.id, language) ?? problem.starter[language]);
    setResults(null);
    setFatal(null);
  }, [problem, language]);

  useEffect(() => {
    startedAt.current = Date.now();
    setSeconds(0);
    setHintsShown(0);
    const t = setInterval(() => setSeconds(Math.floor((Date.now() - startedAt.current) / 1000)), 1000);
    return () => clearInterval(t);
  }, [id]);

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

  const onChange = (v: string | undefined) => {
    const next = v ?? "";
    setCode(next);
    if (problem) saveDraft(problem.id, language, next);
  };

  const visibleTests = useMemo(() => problem?.tests.filter((t) => !t.hidden) ?? [], [problem]);
  if (!problem) return <NotFound />;

  const execute = async (kind: "run" | "submit") => {
    if (running) return;
    if (code.trim() === problem.starter[language].trim()) {
      toast({ title: "Write some code first", description: "The editor still has the starter code." });
      return;
    }
    setRunning(kind);
    setMode(kind);
    setResults(null);
    setFatal(null);
    setStatus("Running tests…");

    const tests = kind === "run" ? visibleTests : problem.tests;
    const outcome = await runTests({
      language, code, tests, compare: problem.compare,
      fnName: problem.fnName, pyName: problem.pyName, onStatus: setStatus,
    });
    setRunning(null);
    setStatus("");

    if (outcome.fatalError) { setFatal(outcome.fatalError); return; }
    setResults(outcome.results);

    if (kind === "submit") {
      const s = summarize(outcome.results, tests.length);
      if (user) {
        const { error } = await (supabase as any).from("coding_submissions").insert({
          user_id: user.id, problem_id: problem.id, language, code,
          passed: s.passed, total: s.total, score: s.score, solved: s.solved, seconds_spent: seconds,
        });
        if (error) toast({ title: "Result not saved", description: error.message, variant: "destructive" });
        else loadHistory();
      }
      toast({ title: s.solved ? "All tests passed 🎉" : `${s.passed} of ${s.total} tests passed`, description: `Score: ${s.score}%` });
    }
  };

  const reset = () => {
    if (!window.confirm("Reset to the starter code? Your current code will be lost.")) return;
    setCode(problem.starter[language]);
    saveDraft(problem.id, language, problem.starter[language]);
    setResults(null);
    setFatal(null);
  };

  const summary = results ? summarize(results, mode === "run" ? visibleTests.length : problem.tests.length) : null;
  const diff = { Easy: "text-green-600 dark:text-green-400", Medium: "text-yellow-600 dark:text-yellow-400", Hard: "text-red-600 dark:text-red-400" }[problem.difficulty];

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
              <span className={`text-sm font-semibold ${diff}`}>{problem.difficulty}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {problem.topics.map((t) => (<Badge key={t} variant="secondary" className="text-xs">{t}</Badge>))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-foreground whitespace-pre-wrap">
              {problem.description.split("`").map((part, i) => (i % 2 ? <code key={i} className="rounded bg-muted px-1 py-0.5 text-xs">{part}</code> : part))}
            </p>

            <div className="mt-5 space-y-3">
              {problem.examples.map((ex, i) => (
                <div key={i} className="rounded-lg bg-muted/50 p-3 text-xs font-mono">
                  <div><span className="text-muted-foreground">Input: </span>{ex.input}</div>
                  <div><span className="text-muted-foreground">Output: </span>{ex.output}</div>
                  {ex.explanation && <div className="mt-1 font-sans text-muted-foreground">{ex.explanation}</div>}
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
                {hintsShown >= problem.hints.length ? "No more hints" : `Show hint (${hintsShown}/${problem.hints.length})`}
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
                      <span className="capitalize text-muted-foreground">{h.language} · {new Date(h.created_at).toLocaleString()}</span>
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
          <section className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  disabled={!!running}
                  className="h-9 rounded-md border border-input bg-background px-3 text-sm text-foreground"
                  aria-label="Language"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                </select>
                <Button size="sm" variant="ghost" onClick={reset} disabled={!!running} className="gap-1.5 text-muted-foreground">
                  <RotateCcw className="h-4 w-4" /> Reset
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground"><Clock className="h-4 w-4" />{fmtClock(seconds)}</span>
                <Button size="sm" variant="outline" onClick={() => execute("run")} disabled={!!running} className="gap-2">
                  {running === "run" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />} Run
                </Button>
                <Button size="sm" onClick={() => execute("submit")} disabled={!!running} className="gap-2 gradient-primary text-primary-foreground border-0 hover:opacity-90">
                  {running === "submit" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Submit
                </Button>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-border">
              <Editor
                height="46vh"
                language={language}
                theme="vs-dark"
                value={code}
                onChange={onChange}
                options={{ fontSize: 14, minimap: { enabled: false }, scrollBeyondLastLine: false, automaticLayout: true, tabSize: language === "python" ? 4 : 2, padding: { top: 12 } }}
                loading={<Loader2 className="h-6 w-6 animate-spin text-primary" />}
              />
            </div>

            {/* Results */}
            <div className="rounded-xl border border-border bg-card p-4 min-h-[9rem]">
              {running && (
                <p className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> {status}</p>
              )}

              {!running && !results && !fatal && (
                <p className="text-sm text-muted-foreground">
                  <b>Run</b> checks the example tests. <b>Submit</b> runs every test, including hidden ones, and saves your score.
                </p>
              )}

              {fatal && (
                <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
                  <div className="mb-1 flex items-center gap-2 font-semibold"><AlertTriangle className="h-4 w-4" /> Your code could not run</div>
                  <pre className="whitespace-pre-wrap font-mono text-xs">{fatal}</pre>
                </div>
              )}

              {results && summary && (
                <>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className={`flex items-center gap-2 font-semibold ${summary.solved ? "text-green-600 dark:text-green-400" : "text-foreground"}`}>
                      {summary.solved ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5 text-destructive" />}
                      {summary.passed} / {summary.total} tests passed{mode === "run" ? " (examples only)" : ""}
                    </div>
                    {mode === "submit" && <Badge className="gradient-primary text-primary-foreground border-0">Score {summary.score}%</Badge>}
                  </div>
                  <ul className="space-y-2">
                    {results.map((r) => (
                      <li key={r.index} className="rounded-lg border border-border p-3 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-2 font-semibold text-foreground">
                            {r.passed ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <XCircle className="h-4 w-4 text-destructive" />}
                            {r.hidden ? "Hidden test" : `Test ${r.index + 1}`}
                            <span className="font-normal capitalize text-muted-foreground">{r.status}</span>
                          </span>
                          <span className="text-muted-foreground">{r.ms} ms</span>
                        </div>
                        {!r.hidden && !r.passed && (
                          <div className="mt-2 space-y-1 font-mono">
                            <div><span className="text-muted-foreground">Input:    </span>{r.input}</div>
                            <div><span className="text-muted-foreground">Expected: </span>{r.expected}</div>
                            {r.status !== "error" && r.status !== "timeout" && r.status !== "skipped" && (
                              <div><span className="text-muted-foreground">Got:      </span>{r.actual}</div>
                            )}
                          </div>
                        )}
                        {r.hidden && !r.passed && r.status === "failed" && (
                          <p className="mt-2 text-muted-foreground">Your output was wrong for a case you can’t see. Think about edge cases (empty input, negatives, duplicates, large values).</p>
                        )}
                        {r.error && <pre className="mt-2 whitespace-pre-wrap font-mono text-destructive">{r.error}</pre>}
                        {r.logs.length > 0 && !r.hidden && (
                          <pre className="mt-2 whitespace-pre-wrap rounded bg-muted/60 p-2 font-mono text-muted-foreground">{r.logs.join("\n")}</pre>
                        )}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default CodeWorkspace;
