-- Video Interview Recordings Support
-- Creates storage bucket and database table for video interview recordings

-- Enable the storage extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Function to update updated_at timestamp (if not exists)
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- Create the storage bucket for interview recordings
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'interview-recordings',
  'interview-recordings',
  true,
  524288000, -- 500MB limit
  ARRAY['video/webm', 'video/mp4', 'video/quicktime']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Create storage policies for interview-recordings bucket
-- Allow authenticated users to upload their own recordings
CREATE POLICY "Users can upload their own interview recordings"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'interview-recordings' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow users to read their own recordings
CREATE POLICY "Users can read their own interview recordings"
ON storage.objects FOR SELECT
TO authenticated
USING (
  bucket_id = 'interview-recordings' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow users to update their own recordings
CREATE POLICY "Users can update their own interview recordings"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'interview-recordings' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Allow users to delete their own recordings
CREATE POLICY "Users can delete their own interview recordings"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'interview-recordings' AND
  auth.uid()::text = (storage.foldername(name))[1]
);

-- Create the interview_recordings table for tracking recordings
CREATE TABLE IF NOT EXISTS public.interview_recordings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID NOT NULL REFERENCES public.interview_sessions(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  recording_type TEXT NOT NULL CHECK (recording_type IN ('camera', 'screen', 'both')),
  file_path TEXT NOT NULL, -- Storage path
  public_url TEXT NOT NULL, -- Public URL for playback
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  file_size_bytes BIGINT NOT NULL DEFAULT 0,
  mime_type TEXT NOT NULL DEFAULT 'video/webm',
  status TEXT NOT NULL DEFAULT 'completed' CHECK (status IN ('recording', 'processing', 'completed', 'failed')),
  metadata JSONB DEFAULT '{}', -- Additional info: resolution, fps, etc.
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes for efficient queries
CREATE INDEX IF NOT EXISTS idx_interview_recordings_session_id
ON public.interview_recordings(session_id);

CREATE INDEX IF NOT EXISTS idx_interview_recordings_user_id
ON public.interview_recordings(user_id);

CREATE INDEX IF NOT EXISTS idx_interview_recordings_created_at
ON public.interview_recordings(created_at DESC);

-- Enable RLS on interview_recordings
ALTER TABLE public.interview_recordings ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see their own recordings
CREATE POLICY "Users can view their own recordings"
ON public.interview_recordings FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

-- Policy: Users can insert their own recordings
CREATE POLICY "Users can insert their own recordings"
ON public.interview_recordings FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own recordings
CREATE POLICY "Users can update their own recordings"
ON public.interview_recordings FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

-- Policy: Users can delete their own recordings
CREATE POLICY "Users can delete their own recordings"
ON public.interview_recordings FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

-- Trigger to update updated_at timestamp
CREATE TRIGGER update_interview_recordings_updated_at
  BEFORE UPDATE ON public.interview_recordings
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Add a function to get recordings for a session
CREATE OR REPLACE FUNCTION public.get_session_recordings(p_session_id UUID)
RETURNS TABLE (
  id UUID,
  recording_type TEXT,
  public_url TEXT,
  duration_seconds INTEGER,
  file_size_bytes BIGINT,
  mime_type TEXT,
  created_at TIMESTAMPTZ
)
LANGUAGE sql
STABLE SECURITY DEFINER
AS $$
  SELECT
    ir.id,
    ir.recording_type,
    ir.public_url,
    ir.duration_seconds,
    ir.file_size_bytes,
    ir.mime_type,
    ir.created_at
  FROM public.interview_recordings ir
  WHERE ir.session_id = p_session_id
  ORDER BY ir.created_at ASC;
$$;