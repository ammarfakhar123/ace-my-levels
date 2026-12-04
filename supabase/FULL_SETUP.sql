-- AceMyLevels Initial Database Schema
-- Compatible with PostgreSQL 15+ / Supabase

CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Publishing status enum
DO $$ BEGIN
  CREATE TYPE publish_status AS ENUM ('draft', 'in_review', 'published', 'archived');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- 1. Roles
CREATE TABLE IF NOT EXISTS public.roles (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE, -- 'super_admin', 'admin', 'content_editor', 'student', 'guest'
  display_name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Profiles (linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role_id INTEGER NOT NULL REFERENCES public.roles(id) DEFAULT 4,
  full_name TEXT,
  email TEXT,
  avatar_url TEXT,
  target_qualification TEXT DEFAULT 'O Level / IGCSE',
  preferred_theme TEXT DEFAULT 'light' CHECK (preferred_theme IN ('light', 'dark')),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_profiles_role_id ON public.profiles(role_id);

-- 3. Qualifications (e.g. O Level, IGCSE, A Level)
CREATE TABLE IF NOT EXISTS public.qualifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  status publish_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Examination Boards (e.g. Pearson Edexcel, Cambridge CAIE)
CREATE TABLE IF NOT EXISTS public.examination_boards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  short_code TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  website_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Subjects
CREATE TABLE IF NOT EXISTS public.subjects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  qualification_id UUID NOT NULL REFERENCES public.qualifications(id) ON DELETE CASCADE,
  board_id UUID REFERENCES public.examination_boards(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  code TEXT,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  accent_color TEXT DEFAULT '#6D28D9',
  icon_name TEXT DEFAULT 'atom',
  sort_order INTEGER NOT NULL DEFAULT 0,
  status publish_status NOT NULL DEFAULT 'draft',
  search_vector TSVECTOR GENERATED ALWAYS AS (
    to_tsvector('english', COALESCE(name, '') || ' ' || COALESCE(code, '') || ' ' || COALESCE(description, ''))
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_subjects_slug ON public.subjects(slug);
CREATE INDEX IF NOT EXISTS idx_subjects_status ON public.subjects(status);
CREATE INDEX IF NOT EXISTS idx_subjects_search ON public.subjects USING GIN(search_vector);

-- 6. Syllabus Versions
CREATE TABLE IF NOT EXISTS public.syllabus_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  version_name TEXT NOT NULL, -- e.g. '4PH1 (2024-2026)'
  year_start INTEGER,
  year_end INTEGER,
  is_current BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(subject_id, version_name)
);

-- 7. Chapters (e.g. Forces and Motion, Electricity, Waves, Energy)
CREATE TABLE IF NOT EXISTS public.chapters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  syllabus_version_id UUID REFERENCES public.syllabus_versions(id) ON DELETE SET NULL,
  chapter_number INTEGER NOT NULL DEFAULT 1,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  summary TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  status publish_status NOT NULL DEFAULT 'draft',
  search_vector TSVECTOR GENERATED ALWAYS AS (
    to_tsvector('english', COALESCE(title, '') || ' ' || COALESCE(summary, ''))
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(subject_id, slug)
);

CREATE INDEX IF NOT EXISTS idx_chapters_subject ON public.chapters(subject_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_chapters_search ON public.chapters USING GIN(search_vector);

-- 8. Topics (e.g. Topic 1: Units, Movement and Position)
CREATE TABLE IF NOT EXISTS public.topics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id UUID NOT NULL REFERENCES public.chapters(id) ON DELETE CASCADE,
  topic_number TEXT,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  overview TEXT,
  estimated_read_minutes INTEGER NOT NULL DEFAULT 10,
  sort_order INTEGER NOT NULL DEFAULT 0,
  status publish_status NOT NULL DEFAULT 'draft',
  search_vector TSVECTOR GENERATED ALWAYS AS (
    to_tsvector('english', COALESCE(topic_number, '') || ' ' || COALESCE(title, '') || ' ' || COALESCE(overview, ''))
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(chapter_id, slug)
);

CREATE INDEX IF NOT EXISTS idx_topics_chapter ON public.topics(chapter_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_topics_search ON public.topics USING GIN(search_vector);

-- 9. Subtopics (e.g. 1.3 Plot and explain distance-time graphs)
CREATE TABLE IF NOT EXISTS public.subtopics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
  spec_code TEXT, -- e.g. '1.1', '1.2P', '2.14-2.16'
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  status publish_status NOT NULL DEFAULT 'draft',
  search_vector TSVECTOR GENERATED ALWAYS AS (
    to_tsvector('english', COALESCE(spec_code, '') || ' ' || COALESCE(title, ''))
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(topic_id, slug)
);

CREATE INDEX IF NOT EXISTS idx_subtopics_topic ON public.subtopics(topic_id, sort_order);

-- 12. PDF Documents (declared before notes/source_references)
CREATE TABLE IF NOT EXISTS public.pdf_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id UUID REFERENCES public.subjects(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  original_filename TEXT NOT NULL,
  storage_bucket TEXT NOT NULL DEFAULT 'lecture-pdfs',
  storage_path TEXT NOT NULL,
  file_size_bytes BIGINT,
  page_count INTEGER,
  author_credit TEXT DEFAULT 'Zain Ul Qamar',
  is_public_download BOOLEAN NOT NULL DEFAULT FALSE,
  uploaded_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. PDF Import Jobs (resumable / chunked processing)
CREATE TABLE IF NOT EXISTS public.pdf_import_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pdf_document_id UUID NOT NULL REFERENCES public.pdf_documents(id) ON DELETE CASCADE,
  target_topic_id UUID REFERENCES public.topics(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'awaiting_review', 'completed', 'failed')),
  total_pages INTEGER DEFAULT 0,
  processed_pages INTEGER DEFAULT 0,
  extracted_payload JSONB DEFAULT '{}'::JSONB,
  error_message TEXT,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  reviewed_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Notes
CREATE TABLE IF NOT EXISTS public.notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
  subtopic_id UUID REFERENCES public.subtopics(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  summary TEXT,
  plain_text_body TEXT NOT NULL DEFAULT '',
  rich_html TEXT,
  source_pdf_id UUID REFERENCES public.pdf_documents(id) ON DELETE SET NULL,
  source_page_start INTEGER,
  source_page_end INTEGER,
  status publish_status NOT NULL DEFAULT 'draft',
  published_at TIMESTAMPTZ,
  author_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  reviewer_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  search_vector TSVECTOR GENERATED ALWAYS AS (
    to_tsvector('english', COALESCE(title, '') || ' ' || COALESCE(summary, '') || ' ' || COALESCE(plain_text_body, ''))
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(topic_id, slug)
);

CREATE INDEX IF NOT EXISTS idx_notes_topic ON public.notes(topic_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_notes_status ON public.notes(status);
CREATE INDEX IF NOT EXISTS idx_notes_search ON public.notes USING GIN(search_vector);

-- 11. Content Blocks (structured JSON blocks for notes)
CREATE TABLE IF NOT EXISTS public.content_blocks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  note_id UUID NOT NULL REFERENCES public.notes(id) ON DELETE CASCADE,
  block_type TEXT NOT NULL CHECK (block_type IN (
    'heading', 'paragraph', 'list', 'definition', 'equation', 'formula',
    'table', 'diagram', 'graph', 'worked_example', 'solved_numerical',
    'exam_tip', 'important_note', 'common_mistakes', 'practice_question', 'practical'
  )),
  sort_order INTEGER NOT NULL DEFAULT 0,
  content JSONB NOT NULL DEFAULT '{}'::JSONB,
  source_page_number INTEGER,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_content_blocks_note ON public.content_blocks(note_id, sort_order);

-- 14. Source References
CREATE TABLE IF NOT EXISTS public.source_references (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  note_id UUID NOT NULL REFERENCES public.notes(id) ON DELETE CASCADE,
  pdf_document_id UUID REFERENCES public.pdf_documents(id) ON DELETE SET NULL,
  page_number INTEGER NOT NULL,
  section_label TEXT,
  excerpt TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 15. Media Assets
CREATE TABLE IF NOT EXISTS public.media_assets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  storage_bucket TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  public_url TEXT,
  alt_text TEXT NOT NULL DEFAULT '',
  caption TEXT,
  mime_type TEXT,
  file_size_bytes BIGINT,
  width INTEGER,
  height INTEGER,
  uploaded_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(storage_bucket, storage_path)
);

-- 16. Formulas
CREATE TABLE IF NOT EXISTS public.formulas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
  subtopic_id UUID REFERENCES public.subtopics(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  equation_latex TEXT NOT NULL,
  equation_plain TEXT NOT NULL,
  rearrangements TEXT[],
  variables_json JSONB DEFAULT '[]'::JSONB,
  units_note TEXT,
  source_page_number INTEGER,
  status publish_status NOT NULL DEFAULT 'published',
  search_vector TSVECTOR GENERATED ALWAYS AS (
    to_tsvector('english', COALESCE(title, '') || ' ' || COALESCE(equation_plain, '') || ' ' || COALESCE(units_note, ''))
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_formulas_topic ON public.formulas(topic_id);
CREATE INDEX IF NOT EXISTS idx_formulas_search ON public.formulas USING GIN(search_vector);

-- 17. Numericals
CREATE TABLE IF NOT EXISTS public.numericals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  problem_statement TEXT NOT NULL,
  given_data JSONB DEFAULT '[]'::JSONB,
  formula_used TEXT,
  solution_steps TEXT[] NOT NULL DEFAULT '{}',
  final_answer TEXT NOT NULL,
  difficulty TEXT DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
  source_page_number INTEGER,
  status publish_status NOT NULL DEFAULT 'published',
  search_vector TSVECTOR GENERATED ALWAYS AS (
    to_tsvector('english', COALESCE(title, '') || ' ' || COALESCE(problem_statement, '') || ' ' || COALESCE(final_answer, ''))
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_numericals_topic ON public.numericals(topic_id);
CREATE INDEX IF NOT EXISTS idx_numericals_search ON public.numericals USING GIN(search_vector);

-- 18. Questions
CREATE TABLE IF NOT EXISTS public.questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
  question_type TEXT NOT NULL DEFAULT 'mcq' CHECK (question_type IN ('mcq', 'short_answer', 'structured', 'calculation')),
  prompt TEXT NOT NULL,
  explanation TEXT,
  marks INTEGER NOT NULL DEFAULT 1,
  difficulty TEXT DEFAULT 'medium' CHECK (difficulty IN ('easy', 'medium', 'hard')),
  status publish_status NOT NULL DEFAULT 'published',
  search_vector TSVECTOR GENERATED ALWAYS AS (
    to_tsvector('english', COALESCE(prompt, '') || ' ' || COALESCE(explanation, ''))
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_questions_topic ON public.questions(topic_id);
CREATE INDEX IF NOT EXISTS idx_questions_search ON public.questions USING GIN(search_vector);

-- 19. Question Options
CREATE TABLE IF NOT EXISTS public.question_options (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  option_label TEXT NOT NULL, -- 'A', 'B', 'C', 'D'
  option_text TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_question_options_question ON public.question_options(question_id);

-- 20. Quizzes
CREATE TABLE IF NOT EXISTS public.quizzes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  time_limit_minutes INTEGER DEFAULT 15,
  pass_percentage INTEGER DEFAULT 60,
  status publish_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 21. Quiz Questions
CREATE TABLE IF NOT EXISTS public.quiz_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quiz_id UUID NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE(quiz_id, question_id)
);

-- 22. Quiz Attempts
CREATE TABLE IF NOT EXISTS public.quiz_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quiz_id UUID NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  score INTEGER NOT NULL DEFAULT 0,
  total_marks INTEGER NOT NULL DEFAULT 0,
  percentage NUMERIC(5,2) NOT NULL DEFAULT 0,
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user ON public.quiz_attempts(user_id, completed_at DESC);

-- 23. Quiz Answers
CREATE TABLE IF NOT EXISTS public.quiz_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  attempt_id UUID NOT NULL REFERENCES public.quiz_attempts(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  selected_option_id UUID REFERENCES public.question_options(id) ON DELETE SET NULL,
  text_answer TEXT,
  is_correct BOOLEAN NOT NULL DEFAULT FALSE,
  marks_awarded INTEGER NOT NULL DEFAULT 0
);

-- 24. Flashcards
CREATE TABLE IF NOT EXISTS public.flashcards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
  front_text TEXT NOT NULL,
  back_text TEXT NOT NULL,
  hint TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  status publish_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_flashcards_topic ON public.flashcards(topic_id, sort_order);

-- 25. Practical Resources
CREATE TABLE IF NOT EXISTS public.practical_resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  aim TEXT NOT NULL,
  apparatus TEXT[] DEFAULT '{}',
  variables_json JSONB DEFAULT '{}'::JSONB,
  method_steps TEXT[] DEFAULT '{}',
  errors_improvements JSONB DEFAULT '[]'::JSONB,
  safety_notes TEXT[] DEFAULT '{}',
  source_page_number INTEGER,
  status publish_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 26. Past Paper Resources
CREATE TABLE IF NOT EXISTS public.past_paper_resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  exam_series TEXT, -- e.g. 'June 2024'
  paper_code TEXT,  -- e.g. '4PH1/1P'
  question_paper_url TEXT,
  mark_scheme_url TEXT,
  examiner_report_url TEXT,
  status publish_status NOT NULL DEFAULT 'published',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 27. Bookmarks
CREATE TABLE IF NOT EXISTS public.bookmarks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
  note_id UUID REFERENCES public.notes(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, topic_id)
);

CREATE INDEX IF NOT EXISTS idx_bookmarks_user ON public.bookmarks(user_id);

-- 28. Student Progress
CREATE TABLE IF NOT EXISTS public.student_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
  completion_percentage INTEGER NOT NULL DEFAULT 0 CHECK (completion_percentage BETWEEN 0 AND 100),
  is_completed BOOLEAN NOT NULL DEFAULT FALSE,
  last_visited_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  UNIQUE(user_id, topic_id)
);

CREATE INDEX IF NOT EXISTS idx_student_progress_user ON public.student_progress(user_id);

-- 29. Personal Notes
CREATE TABLE IF NOT EXISTS public.personal_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  topic_id UUID NOT NULL REFERENCES public.topics(id) ON DELETE CASCADE,
  content TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, topic_id)
);

-- 30. Content Revisions
CREATE TABLE IF NOT EXISTS public.content_revisions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  note_id UUID NOT NULL REFERENCES public.notes(id) ON DELETE CASCADE,
  editor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  revision_number INTEGER NOT NULL DEFAULT 1,
  snapshot JSONB NOT NULL,
  change_summary TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 31. SEO Metadata
CREATE TABLE IF NOT EXISTS public.seo_metadata (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type TEXT NOT NULL CHECK (entity_type IN ('subject', 'chapter', 'topic', 'note', 'page')),
  entity_id UUID,
  route_path TEXT NOT NULL UNIQUE,
  meta_title TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  canonical_url TEXT,
  og_image_url TEXT,
  robots_directive TEXT NOT NULL DEFAULT 'index, follow',
  structured_data JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 32. Redirects
CREATE TABLE IF NOT EXISTS public.redirects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_path TEXT NOT NULL UNIQUE,
  destination_path TEXT NOT NULL,
  status_code INTEGER NOT NULL DEFAULT 301 CHECK (status_code IN (301, 302, 307, 308)),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 33. Feedback
CREATE TABLE IF NOT EXISTS public.feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  topic_id UUID REFERENCES public.topics(id) ON DELETE SET NULL,
  category TEXT NOT NULL DEFAULT 'general' CHECK (category IN ('general', 'typo', 'formula_error', 'feature_request')),
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'reviewed', 'resolved')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 34. Website Settings
CREATE TABLE IF NOT EXISTS public.website_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  description TEXT,
  updated_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Updated_at trigger function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at triggers to key tables
DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'profiles', 'qualifications', 'examination_boards', 'subjects', 'syllabus_versions',
    'chapters', 'topics', 'subtopics', 'notes', 'content_blocks', 'pdf_documents',
    'pdf_import_jobs', 'formulas', 'numericals', 'questions', 'quizzes', 'flashcards',
    'practical_resources', 'past_paper_resources', 'personal_notes', 'seo_metadata'
  ]
  LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS set_updated_at ON public.%I;', tbl);
    EXECUTE format('CREATE TRIGGER set_updated_at BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();', tbl);
  END LOOP;
END $$;

-- Automatically create profile on auth.users signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  student_role_id INTEGER;
BEGIN
  SELECT id INTO student_role_id FROM public.roles WHERE name = 'student' LIMIT 1;
  INSERT INTO public.profiles (id, role_id, full_name, email)
  VALUES (
    NEW.id,
    COALESCE(student_role_id, 4),
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    NEW.email
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
-- AceMyLevels Row Level Security (RLS) Policies
-- Enforces role-based access control at the database level:
--   super_admin, admin, content_editor, student, guest (anon)

-- Helper functions in public schema
CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS TEXT AS $$
  SELECT r.name
  FROM public.profiles p
  JOIN public.roles r ON r.id = p.role_id
  WHERE p.id = auth.uid()
  LIMIT 1;
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS BOOLEAN AS $$
  SELECT COALESCE(public.current_user_role() IN ('super_admin', 'admin', 'content_editor'), FALSE);
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT COALESCE(public.current_user_role() IN ('super_admin', 'admin'), FALSE);
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- Enable RLS on all tables
DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'roles', 'profiles', 'qualifications', 'examination_boards', 'subjects',
    'syllabus_versions', 'chapters', 'topics', 'subtopics', 'notes', 'content_blocks',
    'pdf_documents', 'pdf_import_jobs', 'source_references', 'media_assets',
    'formulas', 'numericals', 'questions', 'question_options', 'quizzes',
    'quiz_questions', 'quiz_attempts', 'quiz_answers', 'flashcards',
    'practical_resources', 'past_paper_resources', 'bookmarks', 'student_progress',
    'personal_notes', 'content_revisions', 'seo_metadata', 'redirects',
    'feedback', 'website_settings'
  ]
  LOOP
    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY;', tbl);
  END LOOP;
END $$;

-- 1. Roles: readable by all, writable by super_admin/admin
CREATE POLICY "roles_select_all" ON public.roles FOR SELECT USING (TRUE);
CREATE POLICY "roles_admin_all" ON public.roles FOR ALL USING (public.is_admin());

-- 2. Profiles: users can view/update own profile; admins can view/manage all
CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT USING (auth.uid() = id OR public.is_staff());
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id)
  WITH CHECK (
    auth.uid() = id
    AND role_id = (SELECT role_id FROM public.profiles WHERE id = auth.uid())
  );
CREATE POLICY "profiles_admin_all" ON public.profiles FOR ALL USING (public.is_admin());

-- 3. Public Educational Content (Guests + Students read published; Staff manage all)
CREATE POLICY "qualifications_public_read" ON public.qualifications FOR SELECT USING (status = 'published' OR public.is_staff());
CREATE POLICY "qualifications_staff_write" ON public.qualifications FOR ALL USING (public.is_staff());

CREATE POLICY "boards_public_read" ON public.examination_boards FOR SELECT USING (TRUE);
CREATE POLICY "boards_staff_write" ON public.examination_boards FOR ALL USING (public.is_staff());

CREATE POLICY "subjects_public_read" ON public.subjects FOR SELECT USING (status = 'published' OR public.is_staff());
CREATE POLICY "subjects_staff_write" ON public.subjects FOR ALL USING (public.is_staff());

CREATE POLICY "syllabus_public_read" ON public.syllabus_versions FOR SELECT USING (TRUE);
CREATE POLICY "syllabus_staff_write" ON public.syllabus_versions FOR ALL USING (public.is_staff());

CREATE POLICY "chapters_public_read" ON public.chapters FOR SELECT USING (status = 'published' OR public.is_staff());
CREATE POLICY "chapters_staff_write" ON public.chapters FOR ALL USING (public.is_staff());

CREATE POLICY "topics_public_read" ON public.topics FOR SELECT USING (status = 'published' OR public.is_staff());
CREATE POLICY "topics_staff_write" ON public.topics FOR ALL USING (public.is_staff());

CREATE POLICY "subtopics_public_read" ON public.subtopics FOR SELECT USING (status = 'published' OR public.is_staff());
CREATE POLICY "subtopics_staff_write" ON public.subtopics FOR ALL USING (public.is_staff());

CREATE POLICY "notes_public_read" ON public.notes FOR SELECT USING (status = 'published' OR public.is_staff());
CREATE POLICY "notes_staff_write" ON public.notes FOR ALL USING (public.is_staff());

CREATE POLICY "content_blocks_public_read" ON public.content_blocks FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.notes n
    WHERE n.id = content_blocks.note_id AND (n.status = 'published' OR public.is_staff())
  )
);
CREATE POLICY "content_blocks_staff_write" ON public.content_blocks FOR ALL USING (public.is_staff());

CREATE POLICY "source_refs_public_read" ON public.source_references FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.notes n
    WHERE n.id = source_references.note_id AND (n.status = 'published' OR public.is_staff())
  )
);
CREATE POLICY "source_refs_staff_write" ON public.source_references FOR ALL USING (public.is_staff());

-- 4. PDFs & Import Jobs (private to staff unless explicitly marked public download)
CREATE POLICY "pdf_docs_read" ON public.pdf_documents FOR SELECT USING (is_public_download = TRUE OR public.is_staff());
CREATE POLICY "pdf_docs_staff_write" ON public.pdf_documents FOR ALL USING (public.is_staff());

CREATE POLICY "pdf_jobs_staff_only" ON public.pdf_import_jobs FOR ALL USING (public.is_staff());

CREATE POLICY "media_assets_read" ON public.media_assets FOR SELECT USING (TRUE);
CREATE POLICY "media_assets_staff_write" ON public.media_assets FOR ALL USING (public.is_staff());

-- 5. Formulas, Numericals, Questions, Quizzes, Flashcards, Practicals, Past Papers
CREATE POLICY "formulas_public_read" ON public.formulas FOR SELECT USING (status = 'published' OR public.is_staff());
CREATE POLICY "formulas_staff_write" ON public.formulas FOR ALL USING (public.is_staff());

CREATE POLICY "numericals_public_read" ON public.numericals FOR SELECT USING (status = 'published' OR public.is_staff());
CREATE POLICY "numericals_staff_write" ON public.numericals FOR ALL USING (public.is_staff());

CREATE POLICY "questions_public_read" ON public.questions FOR SELECT USING (status = 'published' OR public.is_staff());
CREATE POLICY "questions_staff_write" ON public.questions FOR ALL USING (public.is_staff());

CREATE POLICY "question_options_public_read" ON public.question_options FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.questions q WHERE q.id = question_options.question_id AND (q.status = 'published' OR public.is_staff()))
);
CREATE POLICY "question_options_staff_write" ON public.question_options FOR ALL USING (public.is_staff());

CREATE POLICY "quizzes_public_read" ON public.quizzes FOR SELECT USING (status = 'published' OR public.is_staff());
CREATE POLICY "quizzes_staff_write" ON public.quizzes FOR ALL USING (public.is_staff());

CREATE POLICY "quiz_questions_public_read" ON public.quiz_questions FOR SELECT USING (TRUE);
CREATE POLICY "quiz_questions_staff_write" ON public.quiz_questions FOR ALL USING (public.is_staff());

CREATE POLICY "flashcards_public_read" ON public.flashcards FOR SELECT USING (status = 'published' OR public.is_staff());
CREATE POLICY "flashcards_staff_write" ON public.flashcards FOR ALL USING (public.is_staff());

CREATE POLICY "practicals_public_read" ON public.practical_resources FOR SELECT USING (status = 'published' OR public.is_staff());
CREATE POLICY "practicals_staff_write" ON public.practical_resources FOR ALL USING (public.is_staff());

CREATE POLICY "past_papers_public_read" ON public.past_paper_resources FOR SELECT USING (status = 'published' OR public.is_staff());
CREATE POLICY "past_papers_staff_write" ON public.past_paper_resources FOR ALL USING (public.is_staff());

-- 6. Student-Owned Tables (Bookmarks, Progress, Personal Notes, Quiz Attempts & Answers)
CREATE POLICY "bookmarks_own" ON public.bookmarks FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "student_progress_own" ON public.student_progress FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "personal_notes_own" ON public.personal_notes FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "quiz_attempts_own" ON public.quiz_attempts FOR ALL USING (auth.uid() = user_id OR public.is_staff()) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "quiz_answers_own" ON public.quiz_answers FOR ALL USING (
  EXISTS (SELECT 1 FROM public.quiz_attempts qa WHERE qa.id = quiz_answers.attempt_id AND (qa.user_id = auth.uid() OR public.is_staff()))
);

-- 7. Revisions, SEO, Redirects, Feedback, Website Settings
CREATE POLICY "revisions_staff_only" ON public.content_revisions FOR ALL USING (public.is_staff());

CREATE POLICY "seo_public_read" ON public.seo_metadata FOR SELECT USING (TRUE);
CREATE POLICY "seo_staff_write" ON public.seo_metadata FOR ALL USING (public.is_staff());

CREATE POLICY "redirects_public_read" ON public.redirects FOR SELECT USING (is_active = TRUE OR public.is_staff());
CREATE POLICY "redirects_staff_write" ON public.redirects FOR ALL USING (public.is_staff());

CREATE POLICY "feedback_insert_any" ON public.feedback FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "feedback_own_or_staff" ON public.feedback FOR SELECT USING (auth.uid() = user_id OR public.is_staff());
CREATE POLICY "feedback_staff_update" ON public.feedback FOR UPDATE USING (public.is_staff());

CREATE POLICY "settings_public_read" ON public.website_settings FOR SELECT USING (TRUE);
CREATE POLICY "settings_admin_write" ON public.website_settings FOR ALL USING (public.is_admin());
-- AceMyLevels Storage Buckets & Access Policies
-- Creates 7 dedicated buckets:
--   Public:  brand-assets, diagrams, note-images, educational-resources, downloadable-notes, user-avatars
--   Private: lecture-pdfs (accessible only to staff or via server-signed URLs)

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('brand-assets', 'brand-assets', TRUE, 5242880, ARRAY['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']),
  ('lecture-pdfs', 'lecture-pdfs', FALSE, 52428800, ARRAY['application/pdf']),
  ('diagrams', 'diagrams', TRUE, 10485760, ARRAY['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']),
  ('note-images', 'note-images', TRUE, 10485760, ARRAY['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']),
  ('educational-resources', 'educational-resources', TRUE, 26214400, ARRAY['application/pdf', 'image/png', 'image/jpeg', 'image/webp']),
  ('downloadable-notes', 'downloadable-notes', TRUE, 26214400, ARRAY['application/pdf']),
  ('user-avatars', 'user-avatars', TRUE, 2097152, ARRAY['image/png', 'image/jpeg', 'image/webp'])
ON CONFLICT (id) DO NOTHING;

-- Public read for approved public buckets
CREATE POLICY "public_read_approved_buckets"
ON storage.objects FOR SELECT
USING (
  bucket_id IN ('brand-assets', 'diagrams', 'note-images', 'educational-resources', 'downloadable-notes', 'user-avatars')
);

-- Staff can upload/update/delete in all educational & brand buckets
CREATE POLICY "staff_manage_educational_storage"
ON storage.objects FOR ALL
USING (
  bucket_id IN ('brand-assets', 'lecture-pdfs', 'diagrams', 'note-images', 'educational-resources', 'downloadable-notes')
  AND public.is_staff()
)
WITH CHECK (
  bucket_id IN ('brand-assets', 'lecture-pdfs', 'diagrams', 'note-images', 'educational-resources', 'downloadable-notes')
  AND public.is_staff()
);

-- Authenticated users can upload/manage their own avatar under user-avatars/<user_id>/*
CREATE POLICY "users_manage_own_avatar"
ON storage.objects FOR ALL
USING (
  bucket_id = 'user-avatars'
  AND auth.uid()::TEXT = (storage.foldername(name))[1]
)
WITH CHECK (
  bucket_id = 'user-avatars'
  AND auth.uid()::TEXT = (storage.foldername(name))[1]
);
-- PostgreSQL Full-Text Search RPC for AceMyLevels
-- Searches across subjects, chapters, topics, notes, formulas, numericals, and questions

CREATE OR REPLACE FUNCTION public.search_platform(
  search_query TEXT,
  filter_type TEXT DEFAULT 'all',
  page_num INTEGER DEFAULT 1,
  page_size INTEGER DEFAULT 15
)
RETURNS TABLE (
  result_type TEXT,
  id UUID,
  title TEXT,
  subtitle TEXT,
  snippet TEXT,
  url_path TEXT,
  rank REAL,
  total_count BIGINT
) AS $$
DECLARE
  ts_q TSQUERY;
  offset_val INTEGER;
BEGIN
  offset_val := GREATEST(page_num - 1, 0) * page_size;
  ts_q := websearch_to_tsquery('english', COALESCE(NULLIF(TRIM(search_query), ''), 'physics'));

  RETURN QUERY
  WITH combined AS (
    -- Subjects
    SELECT
      'subject'::TEXT AS result_type,
      s.id,
      s.name AS title,
      COALESCE(s.code, 'Subject') AS subtitle,
      COALESCE(s.description, '') AS snippet,
      ('/o-level/' || s.slug)::TEXT AS url_path,
      ts_rank(s.search_vector, ts_q) AS rank
    FROM public.subjects s
    WHERE s.status = 'published'
      AND (filter_type IN ('all', 'subject'))
      AND (s.search_vector @@ ts_q OR s.name ILIKE '%' || search_query || '%')

    UNION ALL

    -- Chapters
    SELECT
      'chapter'::TEXT AS result_type,
      c.id,
      c.title,
      ('Chapter ' || c.chapter_number || ' • ' || sub.name)::TEXT AS subtitle,
      COALESCE(c.summary, '') AS snippet,
      ('/o-level/' || sub.slug || '#' || c.slug)::TEXT AS url_path,
      ts_rank(c.search_vector, ts_q) AS rank
    FROM public.chapters c
    JOIN public.subjects sub ON sub.id = c.subject_id
    WHERE c.status = 'published' AND sub.status = 'published'
      AND (filter_type IN ('all', 'chapter'))
      AND (c.search_vector @@ ts_q OR c.title ILIKE '%' || search_query || '%')

    UNION ALL

    -- Topics
    SELECT
      'topic'::TEXT AS result_type,
      t.id,
      t.title,
      (COALESCE(t.topic_number, 'Topic') || ' • ' || ch.title)::TEXT AS subtitle,
      COALESCE(t.overview, '') AS snippet,
      ('/o-level/' || sub.slug || '/' || t.slug)::TEXT AS url_path,
      ts_rank(t.search_vector, ts_q) * 1.3 AS rank
    FROM public.topics t
    JOIN public.chapters ch ON ch.id = t.chapter_id
    JOIN public.subjects sub ON sub.id = ch.subject_id
    WHERE t.status = 'published' AND ch.status = 'published' AND sub.status = 'published'
      AND (filter_type IN ('all', 'topic'))
      AND (t.search_vector @@ ts_q OR t.title ILIKE '%' || search_query || '%')

    UNION ALL

    -- Notes
    SELECT
      'note'::TEXT AS result_type,
      n.id,
      n.title,
      ('Study Note • ' || t.title)::TEXT AS subtitle,
      LEFT(COALESCE(n.summary, n.plain_text_body, ''), 180) AS snippet,
      ('/o-level/' || sub.slug || '/' || t.slug || '#' || n.slug)::TEXT AS url_path,
      ts_rank(n.search_vector, ts_q) * 1.2 AS rank
    FROM public.notes n
    JOIN public.topics t ON t.id = n.topic_id
    JOIN public.chapters ch ON ch.id = t.chapter_id
    JOIN public.subjects sub ON sub.id = ch.subject_id
    WHERE n.status = 'published' AND t.status = 'published'
      AND (filter_type IN ('all', 'note', 'definition'))
      AND (n.search_vector @@ ts_q OR n.title ILIKE '%' || search_query || '%')

    UNION ALL

    -- Formulas
    SELECT
      'formula'::TEXT AS result_type,
      f.id,
      f.title,
      ('Formula • ' || t.title)::TEXT AS subtitle,
      (f.equation_plain || COALESCE(' (' || f.units_note || ')', '')) AS snippet,
      ('/o-level/' || sub.slug || '/' || t.slug || '#formulas')::TEXT AS url_path,
      ts_rank(f.search_vector, ts_q) * 1.15 AS rank
    FROM public.formulas f
    JOIN public.topics t ON t.id = f.topic_id
    JOIN public.chapters ch ON ch.id = t.chapter_id
    JOIN public.subjects sub ON sub.id = ch.subject_id
    WHERE f.status = 'published' AND t.status = 'published'
      AND (filter_type IN ('all', 'formula'))
      AND (f.search_vector @@ ts_q OR f.title ILIKE '%' || search_query || '%' OR f.equation_plain ILIKE '%' || search_query || '%')

    UNION ALL

    -- Numericals
    SELECT
      'numerical'::TEXT AS result_type,
      nm.id,
      nm.title,
      ('Solved Numerical • ' || t.title)::TEXT AS subtitle,
      LEFT(nm.problem_statement, 180) AS snippet,
      ('/o-level/' || sub.slug || '/' || t.slug || '#numericals')::TEXT AS url_path,
      ts_rank(nm.search_vector, ts_q) AS rank
    FROM public.numericals nm
    JOIN public.topics t ON t.id = nm.topic_id
    JOIN public.chapters ch ON ch.id = t.chapter_id
    JOIN public.subjects sub ON sub.id = ch.subject_id
    WHERE nm.status = 'published' AND t.status = 'published'
      AND (filter_type IN ('all', 'numerical'))
      AND (nm.search_vector @@ ts_q OR nm.title ILIKE '%' || search_query || '%' OR nm.problem_statement ILIKE '%' || search_query || '%')

    UNION ALL

    -- Questions
    SELECT
      'question'::TEXT AS result_type,
      q.id,
      LEFT(q.prompt, 90) AS title,
      ('Practice Question • ' || t.title)::TEXT AS subtitle,
      COALESCE(q.explanation, '') AS snippet,
      ('/o-level/' || sub.slug || '/' || t.slug || '#practice')::TEXT AS url_path,
      ts_rank(q.search_vector, ts_q) AS rank
    FROM public.questions q
    JOIN public.topics t ON t.id = q.topic_id
    JOIN public.chapters ch ON ch.id = t.chapter_id
    JOIN public.subjects sub ON sub.id = ch.subject_id
    WHERE q.status = 'published' AND t.status = 'published'
      AND (filter_type IN ('all', 'question'))
      AND (q.search_vector @@ ts_q OR q.prompt ILIKE '%' || search_query || '%')
  ),
  counted AS (
    SELECT *, COUNT(*) OVER() AS total_count FROM combined
  )
  SELECT
    c.result_type,
    c.id,
    c.title,
    c.subtitle,
    c.snippet,
    c.url_path,
    c.rank,
    c.total_count
  FROM counted c
  ORDER BY c.rank DESC, c.title ASC
  LIMIT page_size OFFSET offset_val;
END;
$$ LANGUAGE plpgsql STABLE SECURITY DEFINER;
-- AceMyLevels Initial Seed Data
-- Safe to run multiple times (uses ON CONFLICT DO NOTHING / DO UPDATE)

INSERT INTO public.roles (id, name, display_name, description) VALUES
  (1, 'super_admin', 'Super Admin', 'Full system access including settings, roles, and publishing'),
  (2, 'admin', 'Admin', 'Manage educational content, PDF imports, users, and SEO'),
  (3, 'content_editor', 'Content Editor', 'Create, edit, and submit notes for admin review'),
  (4, 'student', 'Student', 'Track progress, bookmark topics, take quizzes, write personal notes'),
  (5, 'guest', 'Guest', 'Read all published educational notes without an account')
ON CONFLICT (name) DO NOTHING;

SELECT setval(pg_get_serial_sequence('public.roles', 'id'), COALESCE((SELECT MAX(id) FROM public.roles), 5));

INSERT INTO public.qualifications (name, slug, description, sort_order, status) VALUES
  ('O Level / IGCSE', 'o-level', 'Cambridge O Level and Pearson Edexcel IGCSE structured revision notes, worked examples, formulas, and quizzes.', 1, 'published')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.examination_boards (name, short_code, slug, website_url) VALUES
  ('Pearson Edexcel International GCSE', 'Edexcel', 'edexcel-igcse', 'https://qualifications.pearson.com'),
  ('Cambridge Assessment International Education', 'CAIE', 'cambridge-caie', 'https://www.cambridgeinternational.org')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.website_settings (key, value, description) VALUES
  ('site_brand', '{"name":"AceMyLevels","tagline":"Master O Level & IGCSE Physics with Exam-Focused Notes","primary_color":"#111F4D","secondary_color":"#6D28D9","accent_color":"#F59E0B"}'::JSONB, 'Primary brand identity derived from AceMyLevels logo'),
  ('seo_defaults', '{"title_suffix":" | AceMyLevels","default_description":"Free O Level & IGCSE Physics notes, worked examples, formulas, practicals, and quizzes prepared from structured lecture PDFs."}'::JSONB, 'Default SEO configuration')
ON CONFLICT (key) DO NOTHING;
