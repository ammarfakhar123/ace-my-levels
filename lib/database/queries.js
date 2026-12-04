import { createServerSupabaseClient, isSupabaseConfigured } from '@/lib/supabase/server';
import {
  PHYSICS_SUBJECT,
  getLocalTopicData,
  getAllLocalFormulas,
} from '@/lib/content/physics-catalog';

export async function getPublishedSubjects() {
  return [PHYSICS_SUBJECT];
}

export async function getSubjectBySlug(subjectSlug) {
  if (subjectSlug === 'physics') {
    return PHYSICS_SUBJECT;
  }
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      const { data } = await supabase
        .from('subjects')
        .select('*, qualifications(name, slug), examination_boards(name, short_code), chapters(*, topics(*))')
        .eq('slug', subjectSlug)
        .eq('status', 'published')
        .single();
      if (data) return data;
    } catch {
      return null;
    }
  }
  return null;
}

export async function getTopicFullContent(subjectSlug, topicSlug) {
  if (subjectSlug === 'physics') {
    const local = getLocalTopicData(topicSlug);
    if (local) return local;
  }
  return null;
}

export async function getAllPublishedTopicRoutes() {
  return PHYSICS_SUBJECT.chapters.flatMap((ch) =>
    ch.topics.map((t) => ({
      subjectSlug: 'physics',
      topicSlug: t.slug,
      updatedAt: '2026-12-01T00:00:00.000Z',
    }))
  );
}

export async function getAllFormulasBySubject() {
  return getAllLocalFormulas();
}

export async function getAllPastPapers() {
  if (!isSupabaseConfigured()) return [];
  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase
      .from('past_paper_resources')
      .select('*, subjects(name, slug, code)')
      .eq('status', 'published')
      .order('created_at', { ascending: false });
    return data || [];
  } catch {
    return [];
  }
}
