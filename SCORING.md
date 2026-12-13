# How Careero scores things

Rule: the AI only GRADES small things (0-5). Every final number is computed in code
(`supabase/functions/_shared/scoring.ts`). No score is ever invented or defaulted.

| Score | Where | How |
|---|---|---|
| Interview (overall + 5 skills) | `score-interview` | AI grades each answer 0-5 (accuracy, depth, structure...). Code maps grades to points (0/15/35/60/82/100), caps depth/delivery for wrong answers, forces 0 for "I don't know", then applies weights. |
| Readiness (dashboard) | `src/lib/scores.ts` | Recency-weighted average of the latest 5 engine-scored interviews. Resume scores and old AI-written scores are excluded. |
| Resume score | `analyze-resume` | AI grades 3 things 0-5; code adds verified-skill count, experience years, degree detection and measured presentation (contact, sections, bullets, metrics, length). |
| ATS score | `ats-check` | Measured contact/sections/content + priced formatting issues + keywords verified to exist in the text. |
| Job fit | `ats-check`, `fit-check` | AI lists requirements as met/partial/missing; code checks evidence in the resume, weights must-haves x3, and caps the score when must-haves are missing. |
| GitHub portfolio | `github-analyze` | Unchanged (already 70 measured points + 30 AI review). |

Deploy after changing: `supabase functions deploy score-interview interview-chat analyze-resume ats-check fit-check`
Tests: `npm test`

## Coding practice (`/practice`)

- 10 problems in `src/lib/codingProblems.ts`, each with visible example tests and hidden tests.
- Code runs **in the browser**: JavaScript in a Web Worker, Python via Pyodide (downloaded from jsDelivr on first use). Code that runs longer than 3 seconds is killed.
- **Score = tests passed / total tests** (visible + hidden). No AI is involved. "Run" checks examples only; "Submit" runs everything and saves to `coding_submissions`.
- Every expected answer is verified in `src/test/codingProblems.test.ts` against reference solutions (kept in `src/test/`, never shipped to users).
- To add a problem: add an entry to `PROBLEMS`, add its reference solution to `src/test/codingReferences.ts`, run `npm test`.
- Needs the migration `supabase/migrations/20261213090000_coding_submissions.sql` (run `supabase db push`).
