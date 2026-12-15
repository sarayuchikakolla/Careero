import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Award, TrendingUp, AlertTriangle, Lightbulb, Loader2, ArrowLeft, Video, Monitor, Download, Play } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { scoreInterview, getSessionRecordings, type VideoRecording } from "@/lib/ai";
import { isVerifiedScore, scoreLabel } from "@/lib/scores";
import { useToast } from "@/hooks/use-toast";

const Results = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session");
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [rescoring, setRescoring] = useState(false);
  const [scoreError, setScoreError] = useState<string | null>(null);
  const [recordings, setRecordings] = useState<VideoRecording[]>([]);
  const [recordingsLoading, setRecordingsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      let query = (supabase as any).from("interview_sessions").select("*").eq("user_id", user.id);
      if (sessionId) {
        query = query.eq("id", sessionId);
      } else {
        query = query.order("created_at", { ascending: false }).limit(1);
      }
      const { data } = await query.maybeSingle();
      setSession(data);
      setLoading(false);
    };
    load();
  }, [user, sessionId]);

  // Load recordings when session is loaded
  useEffect(() => {
    if (session?.id) {
      const loadRecordings = async () => {
        setRecordingsLoading(true);
        const recs = await getSessionRecordings(session.id);
        setRecordings(recs);
        setRecordingsLoading(false);
      };
      loadRecordings();
    }
  }, [session?.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center pt-32">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-6 pt-24 pb-16 text-center">
          <p className="text-muted-foreground mb-4">No interview results found. Take an interview first!</p>
          <Link to="/interview">
            <Button className="gradient-primary text-primary-foreground border-0 hover:opacity-90">
              Start Interview
            </Button>
          </Link>
        </main>
      </div>
    );
  }

  // Only scores produced by the rubric engine are shown. Older sessions hold numbers the AI
  // wrote itself, so they are treated as "not scored" until re-scored.
  const interviewScores = isVerifiedScore(session.scores) ? session.scores : null;
  const analysis = session.resume_analysis;
  const overallScore: number | null = interviewScores ? interviewScores.overall : null;
  const answeredCount = (session.messages || []).filter((m: any) => m.role === "user" && String(m.content || "").trim()).length;
  const canScore = answeredCount >= 2;
  const label = scoreLabel(overallScore);

  const rescore = async () => {
    setRescoring(true);
    setScoreError(null);
    try {
      const scores = await scoreInterview({
        role: session.role,
        company: session.company,
        job_description: session.job_description,
        messages: session.messages || [],
      });
      if (!isVerifiedScore(scores)) {
        throw new Error(
          "The score-interview function on your Supabase project is the OLD version. Redeploy it: supabase functions deploy score-interview (the _shared folder must be deployed with it).",
        );
      }
      const { error } = await (supabase as any)
        .from("interview_sessions")
        .update({ scores, status: "completed" })
        .eq("id", session.id);
      if (error) throw new Error(`Score was calculated but could not be saved: ${error.message}`);
      setSession({ ...session, scores, status: "completed" });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Please try again.";
      console.error("rescore:", e);
      setScoreError(msg);
      toast({ title: "Scoring failed", description: msg, variant: "destructive" });
    } finally {
      setRescoring(false);
    }
  };

  const scores = interviewScores
    ? {
        technical_skills: interviewScores.technical_skills,
        communication: interviewScores.communication,
        confidence: interviewScores.confidence,
        problem_solving: interviewScores.problem_solving,
        behavioural_fit: interviewScores.behavioural_fit,
      }
    : {};

  const strengths = analysis?.strengths || [];
  const improvements = analysis?.improvements || [];
  const messages = session.messages || [];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-6 pt-24 pb-16">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Link to="/dashboard" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="h-4 w-4" /> Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-foreground">Interview Results</h1>
          <p className="mt-1 text-muted-foreground">{session.role} • {new Date(session.created_at).toLocaleDateString()}</p>
        </motion.div>

        {/* Overall Score */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mt-8 rounded-xl border border-border bg-card p-8 text-center">
          <div className="inline-flex items-center justify-center rounded-full gradient-primary h-24 w-24 mb-4">
            <span className="text-3xl font-bold text-primary-foreground">{overallScore !== null ? `${overallScore}%` : "—"}</span>
          </div>
          <h2 className="text-xl font-semibold text-foreground">Interview Score</h2>
          <Badge className="mt-3 gradient-primary text-primary-foreground border-0">{label.label}</Badge>
          {interviewScores && (
            <p className="text-xs text-muted-foreground mt-2">
              Calculated from {interviewScores.breakdown?.answered ?? answeredCount} answered questions
              {interviewScores.partial ? " · short interview, treat this as a rough estimate" : ""}
            </p>
          )}
          {!interviewScores && (
            <div className="mt-3 space-y-3">
              <p className="text-sm text-muted-foreground">
                {canScore
                  ? "This interview has no verified score yet."
                  : "Not enough answers to score. Answer at least 2 questions in an interview."}
              </p>
              {scoreError && (
                <p className="mx-auto max-w-md rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
                  {scoreError}
                </p>
              )}
              {canScore && (
                <Button onClick={rescore} disabled={rescoring} className="gradient-primary text-primary-foreground border-0 hover:opacity-90">
                  {rescoring ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                  Score this interview
                </Button>
              )}
            </div>
          )}
          {analysis?.overall_score !== undefined && (
            <p className="text-xs text-muted-foreground mt-3">Resume score (separate from your interview score): {analysis.overall_score}%</p>
          )}
        </motion.div>

        {/* Score breakdown */}
        {Object.keys(scores).length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-8 rounded-xl border border-border bg-card p-6">
            <h3 className="mb-6 text-sm font-semibold text-foreground">
              Interview Performance Breakdown
            </h3>
            <div className="space-y-5">
              {Object.entries(scores).map(([key, val]) => (
                <div key={key}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-foreground capitalize">{key.replace(/_/g, " ")}</span>
                    <span className="text-sm font-bold text-foreground">{val as number}%</span>
                  </div>
                  <Progress value={val as number} className="h-2" />
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* How this was scored */}
{interviewScores?.breakdown && (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mt-8 rounded-xl border border-border bg-card p-6">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-sm font-semibold text-foreground">How this was scored</h3>
      {interviewScores.verdict && (
        <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">{interviewScores.verdict}</span>
      )}
    </div>

    {interviewScores.breakdown.weights && (
      <p className="text-xs text-muted-foreground mb-4">
        Overall = {Object.entries(interviewScores.breakdown.weights).map(([k, v]) => `${k.replace(/_/g, " ")} ${Math.round((v as number) * 100)}%`).join(" · ")}
      </p>
    )}

    {interviewScores.breakdown.delivery && (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5 text-center">
        {[
          ["Avg words / answer", interviewScores.breakdown.delivery.avg_words_per_answer],
          ["Filler words / 100", interviewScores.breakdown.delivery.filler_words_per_100],
          ["Hedging / 100 words", interviewScores.breakdown.delivery.hedging_per_100],
          ["Non-answers", interviewScores.breakdown.delivery.non_answers],
        ].map(([label, value]) => (
          <div key={label as string} className="rounded-lg bg-muted/40 p-3">
            <div className="text-lg font-bold text-foreground">{value as number}</div>
            <div className="text-xs text-muted-foreground">{label as string}</div>
          </div>
        ))}
      </div>
    )}

    {Array.isArray(interviewScores.breakdown.answers) && (
      <div className="space-y-3">
        {interviewScores.breakdown.answers.map((a: any) => (
          <div key={a.n} className="rounded-lg border border-border p-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground mb-1">
              <span className="font-semibold text-foreground">Answer {a.n}</span>
              <span className="capitalize">{a.type}</span>
              <span>Accuracy {a.accuracy}/5</span>
              <span>Depth {a.depth}/5</span>
              <span>Structure {a.structure}/5</span>
              {a.problem_solving !== null && <span>Problem solving {a.problem_solving}/5</span>}
              {a.star !== null && <span>STAR {a.star}/5</span>}
            </div>
            {a.reason && <p className="text-sm text-foreground">{a.reason}</p>}
          </div>
        ))}
      </div>
    )}
  </motion.div>
)}

        {/* Strengths & Improvements */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {strengths.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <Award className="h-5 w-5 text-success" />
                <h3 className="text-sm font-semibold text-foreground">Strengths</h3>
              </div>
              <ul className="space-y-3">
                {strengths.map((s: string, i: number) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <TrendingUp className="h-4 w-4 mt-0.5 text-success shrink-0" />
                    <span className="text-muted-foreground">{s}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {improvements.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="rounded-xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="h-5 w-5 text-warning" />
                <h3 className="text-sm font-semibold text-foreground">Areas to Improve</h3>
              </div>
              <ul className="space-y-3">
                {improvements.map((s: string, i: number) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <Lightbulb className="h-4 w-4 mt-0.5 text-warning shrink-0" />
                    <span className="text-muted-foreground">{s}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>

        <div className="mt-8 rounded-xl border border-border bg-card p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
  <div>
    <h3 className="text-sm font-semibold text-foreground">Ready to improve?</h3>
    <p className="text-sm text-muted-foreground">Get a 4-week study plan, practice questions and learning resources based on this interview.</p>
  </div>
  <Link to={`/roadmap?session=${session.id}`}>
    <Button className="gradient-primary text-primary-foreground border-0 hover:opacity-90">Build my roadmap</Button>
  </Link>
</div>

        {/* Video Recordings */}
        {recordings.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-8 rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Video className="h-5 w-5 text-primary" /> Video Recordings
              </h3>
              <span className="text-xs text-muted-foreground">{recordings.length} recording{recordings.length !== 1 ? "s" : ""}</span>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {recordings.map((rec) => (
                <Card key={rec.id} className="overflow-hidden">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm capitalize flex items-center gap-1">
                        {rec.recording_type === "camera" && <Video className="h-4 w-4" />}
                        {rec.recording_type === "screen" && <Monitor className="h-4 w-4" />}
                        {rec.recording_type === "both" && (
                          <>
                            <Video className="h-4 w-4" />
                            <Monitor className="h-4 w-4 ml-1 -mt-1" style={{ opacity: 0.6 }} />
                          </>
                        )}
                        {rec.recording_type}
                      </CardTitle>
                      <Badge variant="secondary" className="text-xs">
                        {Math.floor(rec.duration_seconds / 60)}:{String(rec.duration_seconds % 60).padStart(2, "0")}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="relative aspect-video bg-black/20 rounded-lg overflow-hidden">
                      <video
                        src={rec.public_url}
                        controls
                        className="w-full h-full object-contain"
                        preload="metadata"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                      <span>{(rec.file_size_bytes / 1024 / 1024).toFixed(1)} MB</span>
                      <div className="flex items-center gap-2">
                        <a
                          href={rec.public_url}
                          download={`interview-${rec.recording_type}-${rec.id.slice(0, 8)}.webm`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button variant="ghost" size="icon" className="h-7 w-7">
                            <Download className="h-4 w-4" />
                          </Button>
                        </a>
                        <a
                          href={rec.public_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Button variant="ghost" size="icon" className="h-7 w-7">
                            <Play className="h-4 w-4" />
                          </Button>
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {/* Chat transcript */}
        {messages.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-8 rounded-xl border border-border bg-card p-6">
            <h3 className="mb-4 text-sm font-semibold text-foreground">Interview Transcript</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {messages.map((msg: any, i: number) => (
                <div key={i} className={`rounded-lg px-4 py-3 text-sm ${msg.role === "user" ? "bg-primary/10 ml-8" : "bg-muted mr-8"}`}>
                  <p className="text-xs font-medium text-muted-foreground mb-1 capitalize">{msg.role === "assistant" ? "Interviewer" : "You"}</p>
                  <p className="text-foreground">{msg.content}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default Results;
