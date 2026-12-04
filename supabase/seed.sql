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
