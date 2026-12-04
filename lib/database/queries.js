import { PHYSICS_SUBJECT, getLocalTopicData, getAllLocalFormulas } from '@/lib/content/physics-catalog';

export async function getPublishedSubjects() {
  return [PHYSICS_SUBJECT];
}

export async function getSubjectBySlug(subjectSlug) {
  if (subjectSlug === 'physics') return PHYSICS_SUBJECT;
  return null;
}

export async function getTopicFullContent(subjectSlug, topicSlug) {
  if (subjectSlug === 'physics') return getLocalTopicData(topicSlug);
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
  return [];
}
