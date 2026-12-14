import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, CircleDot, Code2, Loader2, Search, Shuffle } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { CATEGORIES, PROBLEMS, type Difficulty } from "@/lib/codingProblems";
import { LANGUAGES } from "@/lib/codeLanguages";
import { codingSummary, progressByProblem, type Submission } from "@/lib/codingStats";

const diffColor: Record<Difficulty, string> = {
  Easy: "bg-green-500/10 text-green-600 dark:text-green-400",
  Medium: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
  Hard: "bg-red-500/10 text-red-600 dark:text-red-400",
};

type StatusFilter = "All" | "Todo" | "Attempted" | "Solved";

const CodePractice = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [subs, setSubs] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<"All" | Difficulty>("All");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState<StatusFilter>("All");

  useEffect(() => {
    if (!user) return;
    (supabase as any)
      .from("coding_submissions")
      .select("id, problem_id, language, passed, total, score, solved, seconds_spent, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data }: { data: Submission[] | null }) => {
        setSubs(data || []);
        setLoading(false);
      });
  }, [user]);

  const progress = useMemo(() => progressByProblem(subs), [subs]);
  const summary = useMemo(() => codingSummary(subs, PROBLEMS.length), [subs]);

  const byDifficulty = useMemo(() => (["Easy", "Medium", "Hard"] as Difficulty[]).map((d) => {
    const all = PROBLEMS.filter((p) => p.difficulty === d);
    return { d, solved: all.filter((p) => progress[p.id]?.solved).length, total: all.length };
  }), [progress]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROBLEMS.filter((p) => {
      const pr = progress[p.id];
      if (difficulty !== "All" && p.difficulty !== difficulty) return false;
      if (category !== "All" && p.category !== category) return false;
      if (status === "Solved" && !pr?.solved) return false;
      if (status === "Attempted" && !(pr && !pr.solved)) return false;
      if (status === "Todo" && pr) return false;
      if (q && !(p.title.toLowerCase().includes(q) || p.topics.some((t) => t.toLowerCase().includes(q)) || p.category.toLowerCase().includes(q))) return false;
      return true;
    });
  }, [query, difficulty, category, status, progress]);

  const surprise = () => {
    const pool = PROBLEMS.filter((p) => !progress[p.id]?.solved);
    const pick = (pool.length ? pool : PROBLEMS)[Math.floor(Math.random() * (pool.length || PROBLEMS.length))];
    navigate(`/practice/${pick.id}`);
  };

  const select = "h-9 rounded-md border border-input bg-background px-3 text-sm text-foreground";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-6 pt-24 pb-16">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <Code2 className="h-7 w-7 text-primary" /> Coding Practice
          </h1>
          <p className="mt-1 text-muted-foreground">
            {PROBLEMS.length} placement-style problems in {LANGUAGES.length} languages ({LANGUAGES.slice(0, 5).map((l) => l.label.replace(" (Node.js)", "")).join(", ")} and more).
            Write a full program that reads input and prints the answer, just like HackerRank or CodeChef. Your score is the share of test cases passed.
          </p>
        </motion.div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            ["Solved", `${summary.solved} / ${summary.total}`],
            ["Attempted", String(summary.attempted)],
            ["Avg. best score", summary.avgBest === null ? "—" : `${summary.avgBest}%`],
            ...byDifficulty.map(({ d, solved, total }) => [d, `${solved} / ${total}`]),
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl border border-border bg-card p-4">
              <div className="text-xl font-bold text-foreground">{value}</div>
              <div className="text-sm text-muted-foreground">{label}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <div className="relative min-w-[14rem] flex-1 sm:max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search problems or topics…" className="h-9 pl-9" />
          </div>
          <select className={select} value={difficulty} onChange={(e) => setDifficulty(e.target.value as "All" | Difficulty)} aria-label="Difficulty">
            {["All", "Easy", "Medium", "Hard"].map((d) => (<option key={d} value={d}>{d === "All" ? "All difficulties" : d}</option>))}
          </select>
          <select className={select} value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
            <option value="All">All categories</option>
            {CATEGORIES.map((c) => (<option key={c} value={c}>{c}</option>))}
          </select>
          <select className={select} value={status} onChange={(e) => setStatus(e.target.value as StatusFilter)} aria-label="Status">
            {["All", "Todo", "Attempted", "Solved"].map((s) => (<option key={s} value={s}>{s === "All" ? "Any status" : s}</option>))}
          </select>
          <Button size="sm" variant="outline" className="gap-2" onClick={surprise}><Shuffle className="h-4 w-4" /> Surprise me</Button>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">Showing {shown.length} of {PROBLEMS.length} problems</p>

        {loading ? (
          <div className="flex justify-center pt-16"><Loader2 className="h-7 w-7 animate-spin text-primary" /></div>
        ) : shown.length === 0 ? (
          <p className="mt-10 text-center text-muted-foreground">No problems match these filters.</p>
        ) : (
          <div className="mt-4 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
            {shown.map((p) => {
              const pr = progress[p.id];
              return (
                <Link key={p.id} to={`/practice/${p.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 transition-colors hover:bg-muted/50">
                  <span className="w-5 shrink-0">
                    {pr?.solved ? <CheckCircle2 className="h-5 w-5 text-green-500" /> : pr ? <CircleDot className="h-5 w-5 text-yellow-500" /> : <Circle className="h-5 w-5 text-muted-foreground" />}
                  </span>
                  <span className="min-w-0 flex-1 font-medium text-foreground">{p.title}</span>
                  <span className="hidden gap-1.5 md:flex">
                    {p.topics.slice(0, 2).map((t) => (<Badge key={t} variant="secondary" className="text-xs">{t}</Badge>))}
                  </span>
                  <span className="hidden w-40 text-xs text-muted-foreground sm:block">{p.category}</span>
                  <span className="w-24 text-xs text-muted-foreground">{pr ? (pr.solved ? "Solved" : `Best ${pr.bestScore}%`) : ""}</span>
                  <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${diffColor[p.difficulty]}`}>{p.difficulty}</span>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default CodePractice;
