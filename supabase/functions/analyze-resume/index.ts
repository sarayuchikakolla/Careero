import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { computeResumeScores } from "../_shared/scoring.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { resumeText } = await req.json();

    if (!resumeText) {
      return new Response(JSON.stringify({ error: "No resume text provided" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
    if (!GEMINI_API_KEY) {
      return new Response(
        JSON.stringify({ error: "GEMINI_API_KEY secret is missing. Add it in Supabase → Edge Functions → Secrets." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const MODEL = "gemini-2.5-flash";
    let actualText = resumeText;

    // ── PDF handling ──────────────────────────────────────────
    if (resumeText.startsWith("[PDF_BASE64]")) {
      const base64Data = resumeText.slice("[PDF_BASE64]".length);

      const extractResponse = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{
              parts: [
                { text: "Extract all text from this PDF resume. Return only plain text, no commentary." },
                { inline_data: { mime_type: "application/pdf", data: base64Data } },
              ],
            }],
            generationConfig: { temperature: 0, maxOutputTokens: 4096 },
          }),
        }
      );

      if (!extractResponse.ok) {
        const errText = await extractResponse.text();
        console.error("PDF extract error:", extractResponse.status, errText.slice(0, 300));
        return new Response(
          JSON.stringify({ error: "Failed to read PDF. Please upload your resume as a .txt file." }),
          { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      const extractData = await extractResponse.json();
      actualText = extractData.candidates?.[0]?.content?.parts?.[0]?.text || "";

      if (actualText.trim().length < 50) {
        return new Response(
          JSON.stringify({ error: "Could not read enough text from PDF. Please upload as .txt file." }),
          { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
    }

    // ── Trim resume text to avoid hitting input token limits ──
    // 6000 chars is ~1500 tokens — plenty for any resume
    const trimmedText = actualText.slice(0, 6000);

    // ── Keep the prompt SHORT so output has more token budget ─
    const prompt = `Analyze this resume. Return ONLY a JSON object, no markdown, no explanation. Do NOT output an overall score; scoring is done separately.

Grade these three things as integers 0-5 (0 = none/absent, 1 = very weak, 2 = weak, 3 = adequate, 4 = strong, 5 = outstanding and rare). Be strict and judge only what the resume really shows:
- skill_depth: are the skills backed by projects or experience (not just a list of names)? Is the stack coherent for a job?
- experience_relevance: quality of internships, jobs and projects: real responsibility, impact, complexity.
- education_strength: degree level, institution, grades/CGPA, relevant coursework or certifications.

JSON structure:
{"summary":"string","skills":["string"],"experience_years":0,"education":"string","strengths":["string","string","string"],"improvements":["string","string","string"],"recommended_roles":["string","string","string"],"rubric":{"skill_depth":0,"experience_relevance":0,"education_strength":0}}

Rules: "skills" must only contain skills literally written in the resume. "experience_years" is professional experience only (internships count as fractions), 0 for a fresher with none.

Resume:
${trimmedText}`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.1,
            maxOutputTokens: 8192,   // <-- was 1024, now 8192 — fixes the truncation
            responseMimeType: "application/json",  // forces pure JSON output, no fences
          },
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gemini error:", response.status, errText.slice(0, 400));

      let msg = `Gemini API error ${response.status}`;
      try {
        const errJson = JSON.parse(errText);
        const detail = errJson?.error?.message || "";
        if (response.status === 401 || response.status === 403) msg = `API key invalid: ${detail}`;
        if (response.status === 404) msg = `Model not found: ${detail}`;
        if (response.status === 429) msg = "Rate limit. Wait 1 minute and try again.";
        if (response.status === 400) msg = `Bad request: ${detail}`;
      } catch { /* ignore */ }

      return new Response(
        JSON.stringify({ error: msg }),
        { status: response.status, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    const rawText = (data.candidates?.[0]?.content?.parts?.[0]?.text || "").trim();

    // Strip any markdown fences just in case
    const clean = rawText.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```\s*$/i, "").trim();

    let ai: any;
    try {
      ai = JSON.parse(clean);
    } catch (e) {
      // Never invent a score. Tell the client it failed so the user can retry.
      console.error("JSON parse failed:", clean.slice(0, 300));
      return new Response(
        JSON.stringify({ error: "The AI response could not be read. Please try again." }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const grade = (v: unknown) => {
      const n = Number(v);
      return Number.isFinite(n) ? Math.max(0, Math.min(5, Math.round(n))) : null;
    };
    const skillDepth = grade(ai?.rubric?.skill_depth);
    const expRel = grade(ai?.rubric?.experience_relevance);
    const eduStr = grade(ai?.rubric?.education_strength);
    if (skillDepth === null || expRel === null || eduStr === null) {
      return new Response(
        JSON.stringify({ error: "The AI did not grade the resume completely. Please try again." }),
        { status: 502, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const computed = computeResumeScores({
      text: actualText,
      skills: Array.isArray(ai.skills) ? ai.skills : [],
      experienceYears: Number(ai.experience_years) || 0,
      rubric: { skill_depth: skillDepth, experience_relevance: expRel, education_strength: eduStr },
    });
    const list = (v: unknown) => (Array.isArray(v) ? v.map((x) => String(x)) : []);
    const analysis = {
      summary: String(ai.summary || ""),
      skills: computed.verified_skills,
      experience_years: Number(ai.experience_years) || 0,
      education: String(ai.education || ""),
      strengths: list(ai.strengths),
      improvements: list(ai.improvements),
      recommended_roles: list(ai.recommended_roles),
      overall_score: computed.overall_score,
      scores: computed.scores,
      score_breakdown: computed.score_breakdown,
    };

    return new Response(JSON.stringify(analysis), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  } catch (e) {
    console.error("Unhandled error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : String(e) }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

