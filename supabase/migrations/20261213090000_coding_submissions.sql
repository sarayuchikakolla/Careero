-- Live coding now supports 16 languages (C, C++, Java, Python, JavaScript, TypeScript, C#, Go, Kotlin, Rust,
-- Swift, PHP, Ruby, Scala, Dart, R). The original table only allowed 'javascript' and 'python'.
ALTER TABLE public.coding_submissions DROP CONSTRAINT IF EXISTS coding_submissions_language_check;
ALTER TABLE public.coding_submissions
  ADD CONSTRAINT coding_submissions_language_check CHECK (char_length(language) BETWEEN 1 AND 30);

-- OPTIONAL hardening: submissions are now saved by the run-code edge function (service role), so browsers
-- no longer need INSERT access. Removing it stops anyone from inserting a fake score. If you run this,
-- the browser fallback save in CodeWorkspace stops working, which is fine once run-code saves correctly.
-- DROP POLICY IF EXISTS "Users can insert own submissions" ON public.coding_submissions;
