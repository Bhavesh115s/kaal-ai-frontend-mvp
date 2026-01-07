/*
  # Create Quiz Results Table

  1. New Tables
    - `quiz_results`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `quiz_type` (text) - Type of quiz taken
      - `questions_answered` (jsonb) - Array of questions and answers
      - `score` (integer) - Total score
      - `result_summary` (text) - Summary of results
      - `created_at` (timestamptz) - When quiz was taken

  2. Security
    - Enable RLS on `quiz_results` table
    - Add policy for authenticated users to read their own quiz results
    - Add policy for authenticated users to insert their own quiz results
*/

CREATE TABLE IF NOT EXISTS quiz_results (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  quiz_type text NOT NULL DEFAULT 'mental_wellness',
  questions_answered jsonb NOT NULL DEFAULT '[]'::jsonb,
  score integer DEFAULT 0,
  result_summary text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE quiz_results ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own quiz results"
  ON quiz_results
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own quiz results"
  ON quiz_results
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_quiz_results_user_id ON quiz_results(user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_results_created_at ON quiz_results(created_at DESC);