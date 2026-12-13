import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Code2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { PROBLEMS } from "@/lib/codingProblems";
import { codingSummary, type Submission } from "@/lib/codingStats";

const CodingCard = () => {
  const { user } = useAuth();
  const [subs, setSubs] = useState<Submission[]>([]);

  useEffect(() => {
    if (!user) return;
    (supabase as any)
      .from("coding_submissions")
      .select("id, problem_id, language, passed, total, score, solved, seconds_spent, created_at")
      .eq("user_id", user.id)
      .then(({ data }: { data: Submission[] | null }) => setSubs(data || []));
  }, [user]);

  const s = codingSummary(subs, PROBLEMS.length);
  return (
    <div className="mt-6 flex flex-col gap-4 rounded-xl border border-border bg-card p-6 md:flex-row md:items-center">
      <div className="rounded-lg gradient-primary p-3 w-fit"><Code2 className="h-6 w-6 text-primary-foreground" /></div>
      <div className="flex-1">
        <h3 className="font-semibold text-foreground">Coding Practice</h3>
        <p className="text-sm text-muted-foreground">
          {s.attempted === 0
            ? "Practice interview problems with live code execution."
            : `${s.solved} of ${s.total} solved · average best score ${s.avgBest}%`}
        </p>
        <Progress value={(s.solved / s.total) * 100} className="mt-3 h-2 max-w-xs" />
      </div>
      <Link to="/practice">
        <Button variant="outline" className="gap-2">{s.attempted === 0 ? "Start practicing" : "Continue"} <ArrowRight className="h-4 w-4" /></Button>
      </Link>
    </div>
  );
};

export default CodingCard;
