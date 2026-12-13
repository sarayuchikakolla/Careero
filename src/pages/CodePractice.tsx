import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, Code2, Loader2, Circle, CircleDot } from "lucide-react";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { PROBLEMS, type Difficulty } from "@/lib/codingProblems";
import { codingSummary, progressByProblem, type Submission } from "@/lib/codingStats";

const diffColor: Record<Difficulty, string> = {
  Easy: "bg-green-500/10 text-green-600 dark:text-green-400",
  Medium: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
  Hard: "bg-red-500/10 text-red-600 dark:text-red-400",
};

const CodePractice = () => {
  const { user } = useAuth();
  const [subs, setSubs] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"All" | Difficulty>("All");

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
  const shown = PROBLEMS.filter((p) => filter === "All" || p.difficulty === filter);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-6 pt-24 pb-16">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
            <Code2 className="h-7 w-7 text-primary" /> Coding Practice
          </h1>
          <p className="mt-1 text-muted-foreground">
            Solve real interview problems in JavaScript or Python. Your score is the share of test cases your code passes.
          </p>
        </motion.div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            ["Solved", `${summary.solved} / ${summary.total}`],
            ["Attempted", String(summary.attempted)],
            ["Avg. best score", summary.avgBest === null ? "—" : `${summary.avgBest}%`],
          ].map(([label, value]) => (
            <div key={label} className="rounded-xl border border-border bg-card p-5">
              <div className="text-2xl font-bold text-foreground">{value}</div>
              <div className="text-sm text-muted-foreground">{label}</div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {(["All", "Easy", "Medium", "Hard"] as const).map((f) => (
            <Button key={f} size="sm" variant={filter === f ? "default" : "outline"} onClick={() => setFilter(f)}>
              {f}
            </Button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center pt-16"><Loader2 className="h-7 w-7 animate-spin text-primary" /></div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {shown.map((p, i) => {
              const pr = progress[p.id];
              return (
                <motion.div key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
                  <Link to={`/practice/${p.id}`} className="block rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-semibold text-foreground">{p.title}</h3>
                      <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${diffColor[p.difficulty]}`}>{p.difficulty}</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {p.topics.map((t) => (<Badge key={t} variant="secondary" className="text-xs">{t}</Badge>))}
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-sm">
                      {pr?.solved ? (
                        <><CheckCircle2 className="h-4 w-4 text-green-500" /><span className="text-green-600 dark:text-green-400">Solved</span></>
                      ) : pr ? (
                        <><CircleDot className="h-4 w-4 text-yellow-500" /><span className="text-muted-foreground">Best {pr.bestScore}% · {pr.attempts} attempt{pr.attempts > 1 ? "s" : ""}</span></>
                      ) : (
                        <><Circle className="h-4 w-4 text-muted-foreground" /><span className="text-muted-foreground">Not attempted</span></>
                      )}
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default CodePractice;
