# Live coding: setup and how it works

Students write a **complete program** (reads standard input, prints to standard output) like on HackerRank, CodeChef or in
placement tests. 106 problems, 16 languages, a real compiler for each, hidden tests kept on the server.

```
Browser (Monaco editor)  ->  Supabase edge function `run-code`  ->  Judge0 (compiles + runs the code)
                                  |  holds ALL test cases (hidden ones never reach the browser)
                                  |  compares output, computes the score, saves the submission
```

## One-time setup

1. **Database**: run `supabase/migrations/20261214090000_coding_languages.sql` in the Supabase SQL Editor
   (the old table only allowed `javascript` and `python`, so other languages could not be saved).
2. **Deploy the judge function**:
   ```
   npx supabase functions deploy run-code --project-ref ronlszgvtxyqlswenmdm
   ```
   Add `--use-api` if the CLI complains about Docker. Re-deploy it whenever the problem bank changes.
3. **Test it**: open any problem, switch to the **Custom input** tab, write a program and click *Run with this input*.
   A compiler error or output appearing there means the runner works. Then try **Run** and **Submit**.

No secrets are needed for the default setup. The function uses the free public Judge0 server `https://ce.judge0.com`.

## Choosing where code runs (Supabase -> Edge Functions -> Secrets)

| Setup | Secrets | Notes |
|---|---|---|
| Public Judge0 CE (default) | none | Free, shared, rate-limited, no uptime guarantee. Fine for development and small demos. |
| RapidAPI-hosted Judge0 | `JUDGE0_URL=https://judge0-ce.p.rapidapi.com`<br>`JUDGE0_HEADERS={"X-RapidAPI-Key":"<key>","X-RapidAPI-Host":"judge0-ce.p.rapidapi.com"}` | Every submit uses several API calls (create + polling), so check the plan's quota. |
| Self-hosted Judge0 | `JUDGE0_URL=https://your-server`<br>`JUDGE0_HEADERS={"X-Auth-Token":"<token>"}` (if you set one) | Best for a real launch: no quotas and full control. Judge0 v1.13 needs a Linux host with cgroup v1. |

## Languages

C++, Python, Java, C, JavaScript (Node.js), TypeScript, C#, Go, Kotlin, Rust, Swift, PHP, Ruby, Scala, Dart, R.
The function reads the runner's language list and uses the **newest** matching compiler version, so you don't
manage language ids. Java programs must use `public class Main`.

## Judging rules

* Output is compared line by line; trailing spaces and trailing blank lines are ignored, everything else must match exactly.
* Time limit per problem is for C/C++ speed and is multiplied for slower languages (Python x3, Java x2, Kotlin/Scala x2.5, R x4 ...), capped at 15 s.
* **Run** (Ctrl+Enter) runs the example tests only. **Submit** runs every test and stores the result; score = tests passed / total.
* Hidden tests only report pass/fail (never their input or expected output). Compile errors and runtime errors show the compiler/runtime message.

## Files

| File | Purpose |
|---|---|
| `supabase/functions/run-code/index.ts` | The judge: auth check, runs tests through Judge0, scores, saves |
| `supabase/functions/_shared/judge.ts` | Language list, limits, output comparison, verdicts (unit tested) |
| `supabase/functions/_shared/problemTests.ts` | **Generated.** Every test case. Server side only |
| `src/lib/codingProblems.ts` | **Generated.** Statements + examples shown in the app |
| `src/lib/codeLanguages.ts` | Editor languages and starter templates |
| `src/lib/codeRunner.ts` | Browser client for `run-code` |
| `src/pages/CodePractice.tsx`, `CodeWorkspace.tsx` | Problem list (search/filter) and the editor workspace |
| `scripts/coding-bank/` | Python source of the problem bank (see its README to add problems) |

## Troubleshooting

| What you see | Meaning / fix |
|---|---|
| "The code runner is unreachable" | The Judge0 server is down or blocked. Try again, or set `JUDGE0_URL` to another instance. |
| "The code runner is busy (rate limit)" | Too many requests to the shared server. Wait a few seconds, or use RapidAPI / self-hosting. |
| "...rejected the credentials" | `JUDGE0_HEADERS` is wrong or the key is invalid. |
| "Please sign in to run code." | Your login expired. Sign in again. |
| "Could not run your code ... run-code" not deployed | Deploy the function (step 2). |
| "Result not saved" toast | Run the migration (step 1) and check that the `coding_submissions` table exists. |
| Every test says *Runner Error* for one language | That language is not installed on the runner you use. Pick another instance or language. |
