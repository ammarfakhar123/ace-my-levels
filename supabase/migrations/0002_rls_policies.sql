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
