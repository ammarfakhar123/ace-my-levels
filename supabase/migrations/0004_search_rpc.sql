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
