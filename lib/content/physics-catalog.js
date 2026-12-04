import { CHAPTERS_PART_1 } from '@/scripts/import-notes/physics-data-part1.mjs';
import { CHAPTERS_PART_2 } from '@/scripts/import-notes/physics-data-part2.mjs';

const RAW_CHAPTERS = [...CHAPTERS_PART_1, ...CHAPTERS_PART_2];

export const PHYSICS_SUBJECT = {
  id: 'local-physics',
  name: 'Physics',
  code: '4PH1 / 5054',
  slug: 'physics',
  description:
    'Complete O Level & IGCSE Physics revision notes, worked examples, formulas, practicals, and quizzes extracted from Zain Ul Qamar’s lecture PDFs.',
  accent_color: '#6D28D9',
  icon_name: 'atom',
  status: 'published',
  qualifications: { name: 'O Level / IGCSE', slug: 'o-level' },
  examination_boards: { name: 'Pearson Edexcel / Cambridge', short_code: 'Edexcel / CAIE' },
  syllabus_versions: [{ id: 'local-syl-1', version_name: 'IGCSE / O Level Physics (Topics 1–19)', is_current: true }],
  chapters: RAW_CHAPTERS.map((ch) => ({
    id: `local-ch-${ch.chapter_number}`,
    chapter_number: ch.chapter_number,
    title: ch.title,
    slug: ch.slug,
    summary: ch.summary,
    sort_order: ch.chapter_number,
    status: 'published',
    topics: ch.topics.map((t, tIdx) => ({
      id: `local-topic-${t.slug}`,
      chapter_id: `local-ch-${ch.chapter_number}`,
      topic_number: t.topic_number,
      title: t.title,
      slug: t.slug,
      overview: t.overview,
      estimated_read_minutes: t.estimated_read_minutes || 12,
      sort_order: tIdx + 1,
      status: 'published',
      _raw: t,
    })),
  })),
};

export function getLocalTopicData(topicSlug) {
  for (const ch of PHYSICS_SUBJECT.chapters) {
    const idx = ch.topics.findIndex((t) => t.slug === topicSlug);
    if (idx === -1) continue;

    const topic = ch.topics[idx];
    const raw = topic._raw;

    const allTopics = PHYSICS_SUBJECT.chapters.flatMap((c) => c.topics);
    const flatIdx = allTopics.findIndex((t) => t.slug === topicSlug);
    const prevTopic = flatIdx > 0 ? allTopics[flatIdx - 1] : null;
    const nextTopic = flatIdx >= 0 && flatIdx < allTopics.length - 1 ? allTopics[flatIdx + 1] : null;

    const subtopics = (raw.subtopics || []).map((st, sIdx) => ({
      id: `local-st-${topic.slug}-${sIdx}`,
      topic_id: topic.id,
      spec_code: st.spec_code,
      title: st.title,
      slug: st.slug,
      sort_order: sIdx + 1,
    }));

    const noteId = `local-note-${topic.slug}`;
    const notes = [
      {
        id: noteId,
        topic_id: topic.id,
        title: `${raw.topic_number}: ${raw.title}`,
        slug: `${topic.slug}-notes`,
        summary: raw.overview,
        rich_html: null,
        pdf_documents: {
          title: raw.pdf_filename,
          author_credit: 'Zain Ul Qamar',
        },
        content_blocks: (raw.blocks || []).map((b, bIdx) => ({
          id: `local-blk-${topic.slug}-${bIdx}`,
          note_id: noteId,
          block_type: b.block_type,
          sort_order: bIdx + 1,
          content: b.content,
          source_page_number: b.page || 1,
        })),
      },
    ];

    const formulas = (raw.formulas || []).map((f, fIdx) => ({
      id: `local-fml-${topic.slug}-${fIdx}`,
      topic_id: topic.id,
      ...f,
    }));

    const numericals = (raw.numericals || []).map((nm, nIdx) => ({
      id: `local-num-${topic.slug}-${nIdx}`,
      topic_id: topic.id,
      ...nm,
    }));

    const practicals = (raw.practicals || []).map((pr, pIdx) => ({
      id: `local-prc-${topic.slug}-${pIdx}`,
      topic_id: topic.id,
      ...pr,
    }));

    const flashcards = (raw.flashcards || []).map((fc, fcIdx) => ({
      id: `local-fc-${topic.slug}-${fcIdx}`,
      topic_id: topic.id,
      ...fc,
    }));

    const questions = (raw.questions || []).map((q, qIdx) => ({
      id: `local-q-${topic.slug}-${qIdx}`,
      topic_id: topic.id,
      prompt: q.prompt,
      explanation: q.explanation,
      marks: 1,
      question_options: (q.options || []).map((o, oIdx) => ({
        id: `local-opt-${topic.slug}-${qIdx}-${oIdx}`,
        option_label: o.label,
        option_text: o.text,
        is_correct: o.is_correct,
        sort_order: oIdx + 1,
      })),
    }));

    const quizzes = questions.length
      ? [
          {
            id: `local-quiz-${topic.slug}`,
            topic_id: topic.id,
            title: `${raw.title} Quick Check`,
            slug: `${topic.slug}-quiz`,
          },
        ]
      : [];

    return {
      subject: PHYSICS_SUBJECT,
      chapter: ch,
      topic,
      subtopics,
      notes,
      formulas,
      numericals,
      questions,
      quizzes,
      flashcards,
      practicals,
      prevTopic,
      nextTopic,
      isLocalContent: true,
    };
  }
  return null;
}

export function getAllLocalFormulas() {
  const list = [];
  for (const ch of PHYSICS_SUBJECT.chapters) {
    for (const t of ch.topics) {
      for (let i = 0; i < (t._raw.formulas || []).length; i++) {
        const f = t._raw.formulas[i];
        list.push({
          id: `local-fml-${t.slug}-${i}`,
          ...f,
          topics: {
            title: t.title,
            slug: t.slug,
            chapters: {
              title: ch.title,
              subjects: { name: 'Physics', slug: 'physics' },
            },
          },
        });
      }
    }
  }
  return list;
}

export function searchLocalPhysics(query, type = 'all') {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const results = [];

  for (const ch of PHYSICS_SUBJECT.chapters) {
    for (const t of ch.topics) {
      const raw = t._raw;
      if (type === 'all' || type === 'topic' || type === 'note') {
        const blockText = (raw.blocks || [])
          .map((b) => b.content?.text || b.content?.body || b.content?.plain || '')
          .join(' ');
        const haystack = `${t.title} ${t.topic_number} ${t.overview} ${blockText}`.toLowerCase();
        if (haystack.includes(q)) {
          results.push({
            result_type: 'topic',
            id: t.id,
            title: `${t.topic_number}: ${t.title}`,
            subtitle: `Chapter ${ch.chapter_number} • ${ch.title}`,
            snippet: t.overview,
            url_path: `/o-level/physics/${t.slug}`,
          });
        }
      }

      if (type === 'all' || type === 'formula') {
        for (let i = 0; i < (raw.formulas || []).length; i++) {
          const f = raw.formulas[i];
          if (`${f.title} ${f.equation_plain} ${f.units_note || ''}`.toLowerCase().includes(q)) {
            results.push({
              result_type: 'formula',
              id: `local-fml-${t.slug}-${i}`,
              title: f.title,
              subtitle: `Formula • ${t.title}`,
              snippet: `${f.equation_plain}${f.units_note ? ` (${f.units_note})` : ''}`,
              url_path: `/o-level/physics/${t.slug}#formulas`,
            });
          }
        }
      }

      if (type === 'all' || type === 'numerical') {
        for (let i = 0; i < (raw.numericals || []).length; i++) {
          const nm = raw.numericals[i];
          if (`${nm.title} ${nm.problem_statement}`.toLowerCase().includes(q)) {
            results.push({
              result_type: 'numerical',
              id: `local-num-${t.slug}-${i}`,
              title: nm.title,
              subtitle: `Solved Numerical • ${t.title}`,
              snippet: nm.problem_statement,
              url_path: `/o-level/physics/${t.slug}#numericals`,
            });
          }
        }
      }
    }
  }

  return results;
}
