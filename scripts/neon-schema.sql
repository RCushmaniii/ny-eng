-- Neon PostgreSQL Schema for NY English Quiz Database
-- Run this in the Neon SQL Editor (Dashboard > SQL Editor) or via psql
--
-- Adapted from supabase-schema.sql — removes Supabase-specific RLS policies

-- ============================================================================
-- quiz_submissions table
-- ============================================================================
CREATE TABLE IF NOT EXISTS quiz_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Lead information
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT,
  phone TEXT,

  -- Quiz metadata
  quiz_type TEXT NOT NULL,
  quiz_version TEXT NOT NULL DEFAULT 'v1.0',
  language TEXT NOT NULL DEFAULT 'en',

  -- Scoring data
  total_score INTEGER NOT NULL,
  raw_score INTEGER,
  score_tier TEXT NOT NULL,
  category_scores JSONB,
  primary_gap TEXT,
  secondary_gap TEXT,

  -- Behavioral tracking
  completion_time_ms INTEGER,
  device_type TEXT,
  browser TEXT,
  referrer TEXT,

  -- Marketing attribution
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  utm_content TEXT,
  utm_term TEXT,

  -- User actions
  viewed_report BOOLEAN DEFAULT TRUE,
  clicked_cta BOOLEAN DEFAULT FALSE,
  booked_consultation BOOLEAN DEFAULT FALSE,
  booking_date TIMESTAMPTZ,

  -- Privacy/consent
  gdpr_consent BOOLEAN DEFAULT FALSE,
  marketing_opt_in BOOLEAN DEFAULT FALSE,

  -- AI-generated personalized assessment
  ai_assessment TEXT,

  -- Admin management
  status TEXT NOT NULL DEFAULT 'new',
  admin_notes TEXT,

  -- Full answers snapshot (for backup/analysis)
  answers JSONB,

  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for quiz_submissions
CREATE INDEX IF NOT EXISTS idx_quiz_submissions_email ON quiz_submissions(email);
CREATE INDEX IF NOT EXISTS idx_quiz_submissions_created_at ON quiz_submissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_quiz_submissions_quiz_type ON quiz_submissions(quiz_type);
CREATE INDEX IF NOT EXISTS idx_quiz_submissions_status ON quiz_submissions(status);
CREATE INDEX IF NOT EXISTS idx_quiz_submissions_score ON quiz_submissions(total_score);
CREATE INDEX IF NOT EXISTS idx_quiz_submissions_tier ON quiz_submissions(score_tier);

-- ============================================================================
-- quiz_answers table
-- ============================================================================
CREATE TABLE IF NOT EXISTS quiz_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id UUID NOT NULL REFERENCES quiz_submissions(id) ON DELETE CASCADE,

  -- Question data
  question_number INTEGER NOT NULL,
  question_text TEXT NOT NULL,

  -- Answer data
  answer_text TEXT NOT NULL,
  answer_index INTEGER NOT NULL,
  points INTEGER NOT NULL,
  category TEXT,

  -- Timestamp
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for quiz_answers
CREATE INDEX IF NOT EXISTS idx_quiz_answers_submission_id ON quiz_answers(submission_id);
CREATE INDEX IF NOT EXISTS idx_quiz_answers_category ON quiz_answers(category);

-- ============================================================================
-- Updated_at trigger function
-- ============================================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to quiz_submissions
CREATE TRIGGER update_quiz_submissions_updated_at
  BEFORE UPDATE ON quiz_submissions
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- corporate_guide_leads table
-- Lead magnet: "The Corporate English Training Audit" PDF download
-- ============================================================================
CREATE TABLE IF NOT EXISTS corporate_guide_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Lead information
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,

  -- Language version requested (en or es)
  language TEXT NOT NULL DEFAULT 'en',

  -- Which lead magnet: 'corporate-audit' or 'connected-english' (blog guide).
  -- Added 2026-10-12 by scripts/migrations/add-guide-column-to-leads.mjs.
  guide TEXT NOT NULL DEFAULT 'corporate-audit',

  -- Source page that generated the lead
  source_page TEXT,

  -- Marketing attribution
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  utm_content TEXT,
  utm_term TEXT,

  -- Behavioral context
  referrer TEXT,
  user_agent TEXT,

  -- Follow-up tracking
  delivered_at TIMESTAMPTZ,
  booked_consultation BOOLEAN DEFAULT FALSE,
  booking_date TIMESTAMPTZ,

  -- Admin management
  status TEXT NOT NULL DEFAULT 'new',
  admin_notes TEXT,

  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_corporate_guide_leads_email ON corporate_guide_leads(email);
CREATE INDEX IF NOT EXISTS idx_corporate_guide_leads_created_at ON corporate_guide_leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_corporate_guide_leads_language ON corporate_guide_leads(language);
CREATE INDEX IF NOT EXISTS idx_corporate_guide_leads_status ON corporate_guide_leads(status);
CREATE INDEX IF NOT EXISTS idx_corporate_guide_leads_guide ON corporate_guide_leads(guide);

CREATE TRIGGER update_corporate_guide_leads_updated_at
  BEFORE UPDATE ON corporate_guide_leads
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- contact_messages table
-- Every contact form message, saved before its email is sent. notified_at IS
-- NULL means the message was saved but the email did not go out.
-- ============================================================================
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'en',
  suspected_spam BOOLEAN NOT NULL DEFAULT FALSE,
  notified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON contact_messages(created_at DESC);

-- ============================================================================
-- Migrations
-- ============================================================================
-- Add ai_assessment column (safe to run multiple times)
ALTER TABLE quiz_submissions ADD COLUMN IF NOT EXISTS ai_assessment TEXT;

-- ============================================================================
-- Verification queries
-- ============================================================================
-- Run these after creating tables to verify structure:
-- SELECT * FROM quiz_submissions LIMIT 1;
-- SELECT * FROM quiz_answers LIMIT 1;
