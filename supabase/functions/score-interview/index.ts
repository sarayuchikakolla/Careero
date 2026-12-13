import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { MIN_ANSWERS, computeInterviewScores, normalizeRubricEntry, type Rubric } from "../_shared/scoring.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

// All weights, thresholds and caps live in ../_shared/scoring.ts.
// The AI below only GRADES each answer 0-5. It never writes a final score.

const MODEL = "gemini-2.5-flash";

const buildPrompt = (role: string, company: string, jd: string, qaBlock: string, count: number) => `You are a strict, fair interview assessor. Grade each candidate answer against the rubric. Judge ONLY what the candidate actually said. Fluent, confident or long answers that are factually wrong MUST get a low accuracy. Do not be generous. Do not give the benefit of the doubt.

Role: ${role}${company && company !== "general" ? ` | Company style: ${company}` : ""}
${jd ? `Job description:\n${jd}\n` : ""}
GRADES are integers 0-5:
0 = no answer, "I don't know", off-topic, or completely wrong
1 = mostly wrong, or only a vague buzzword with no real understanding
2 = partly correct but with important mistakes or big gaps
3 = correct and adequate, but basic
4 = correct, detailed and well reasoned
5 = excellent: correct, deep, with trade-offs or concrete examples (rare)

Fields:
- type: "intro" (about yourself), "technical" (knowledge, coding, design, concepts) or "behavioural" (past experience, teamwork, situations).
- accuracy: is it factually correct AND does it answer the exact question asked? Check the facts yourself. A wrong answer is 0 or 1 no matter how well it is written.
- depth: detail, reasoning, trade-offs, concrete examples. Cannot be higher than accuracy + 1 for a wrong or partly wrong answer.
- structure: clear, organised, to the point.
- problem_solving: approach, steps, edge cases, reasoning. Use null if the question is not a problem-solving question.
- star: behavioural questions only: does it cover Situation, Task, Action and Result? Use null otherwise.
- reason: ONE short sentence that names the specific thing that was right or wrong (for example "Says a stack is FIFO, which is wrong; it is LIFO.").

Calibration examples:
- Q: "What is the difference between a process and a thread?" A: "A process is a thread that runs faster." -> accuracy 0, depth 0.
- Same question, A: "A process has its own memory space; threads in a process share memory, so thread switching is cheaper but needs synchronisation." -> accuracy 4, depth 3.
- Q: "Tell me about a challenge." A: "I had a hard project and I worked hard and it was fine." -> accuracy 1, star 1.

${qaBlock}

Return ONLY a JSON object, no markdown:
{ "answers": [ { "n": 1, "type": "intro|technical|behavioural", "accuracy": 0, "depth": 0, "structure": 0, "problem_solving": null, "star": null, "reason": "string" } ] }
Include exactly ${count} entries, n = 1..${count}.`;

async function gradeWithGemini(apiKey: string, prompt: string) {
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0,
          seed: 7,
          maxOutputTokens: 4096,
          responseMimeType: "application/json",
          thinkingConfig: { thinkingBudget: 0 },
        },
      }),
    },
  );
  if (!res.ok) {
    const errText = await res.text();
    console.error("Gemini error:", res.status, errText.slice(0, 400));
    return { error: res.status === 429 ? "AI rate limit. Wait 1 minute and try again." : `Gemini API error ${res.status}`, status: res.status };
  }
  const data = await res.json();
  const text = (data.candidates?.[0]?.content?.parts?.[0]?.text || "").trim();
  const clean = text.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```\s*$/i, "").trim();
  try {
    return { parsed: JSON.parse(clean) };
  } catch {
    console.error("JSON parse failed:", clean.slice(0, 300));
    return { error: "The AI response could not be read.", status: 502 };
  }
}

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const body = await req.json();
    const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
    if (!GEMINI_API_KEY) {
      return json({ error: "GEMINI_API_KEY secret is missing. Add it in Supabase → Edge Functions → Secrets." }, 500);
    }

    const role = String(body.role || "").slice(0, 80);
    const company = String(body.company || "").slice(0, 60);
    const jd = String(body.job_description || "").slice(0, 2500);
    const messages: { role: string; content: string }[] = Array.isArray(body.messages) ? body.messages : [];

    // Pair every candidate answer with the interviewer message that came right before it
    const pairs: { question: string; answer: string }[] = [];
    messages.forEach((m, i) => {
      if (m.role === "user" && String(m.content || "").trim()) {
        const prev = messages[i - 1];
        pairs.push({
          question: prev && prev.role === "assistant" ? String(prev.content).slice(0, 700) : "(question not available)",
          answer: String(m.content).slice(0, 2500),
        });
      }
    });

    if (pairs.length < MIN_ANSWERS) {
      return json({ error: `At least ${MIN_ANSWERS} answers are needed to score an interview.` }, 422);
    }

    const qaBlock = pairs
      .map((p, i) => `### Answer ${i + 1}\nInterviewer said before this answer:\n${p.question}\n\nCandidate's answer:\n${p.answer}`)
      .join("\n\n");
    const prompt = buildPrompt(role, company, jd, qaBlock, pairs.length);

    // Try twice. If the AI still skips an answer we return an error, we NEVER fill in a default grade.
    let rubric: Rubric[] | null = null;
    let lastError = { message: "The AI response could not be read. Please try again.", status: 502 };
    for (let attempt = 0; attempt < 2 && !rubric; attempt++) {
      const r = await gradeWithGemini(GEMINI_API_KEY, prompt);
      if ("error" in r) {
        lastError = { message: r.error as string, status: r.status as number };
        if (r.status === 429) break;
        continue;
      }
      const raw: any[] = Array.isArray(r.parsed?.answers) ? r.parsed.answers : [];
      const entries = pairs.map((_, i) => normalizeRubricEntry(raw.find((x) => Number(x?.n) === i + 1) ?? raw[i], i + 1));
      if (entries.every(Boolean)) rubric = entries as Rubric[];
      else lastError = { message: "The AI skipped some answers while grading. Please try again.", status: 502 };
    }
    if (!rubric) return json({ error: lastError.message }, lastError.status);

    return json({ scores: computeInterviewScores(pairs.map((p) => p.answer), rubric) });
  } catch (e) {
    console.error("Unhandled error:", e);
    return json({ error: e instanceof Error ? e.message : String(e) }, 500);
  }
});
