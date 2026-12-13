-- Coding practice submissions. Score = tests passed / total tests (computed in the browser runner).
CREATE TABLE IF NOT EXISTS public.coding_submissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  problem_id TEXT NOT NULL,
  language TEXT NOT NULL CHECK (language IN ('javascript', 'python')),
  code TEXT NOT NULL,
  passed INTEGER NOT NULL CHECK (passed >= 0),
  total INTEGER NOT NULL CHECK (total > 0),
  score INTEGER NOT NULL CHECK (score BETWEEN 0 AND 100),
  solved BOOLEAN NOT NULL DEFAULT false,
  seconds_spent INTEGER,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS coding_submissions_user_problem_idx
  ON public.coding_submissions (user_id, problem_id, created_at DESC);

ALTER TABLE public.coding_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own submissions"
  ON public.coding_submissions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own submissions"
  ON public.coding_submissions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own submissions"
  ON public.coding_submissions FOR DELETE
  USING (auth.uid() = user_id);
