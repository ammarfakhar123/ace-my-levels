import { createClient } from '@supabase/supabase-js';
import { CHAPTERS_PART_1 } from './physics-data-part1.mjs';
import { CHAPTERS_PART_2 } from './physics-data-part2.mjs';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const ALL_CHAPTERS = [...CHAPTERS_PART_1, ...CHAPTERS_PART_2];

async function run() {
  console.log('Starting AceMyLevels IGCSE/O Level Physics import...');

  // 1. Ensure qualification & board
  const { data: qual } = await supabase
    .from('qualifications')
    .select('id')
    .eq('slug', 'o-level')
    .single();

  const { data: board } = await supabase
    .from('examination_boards')
    .select('id')
    .eq('slug', 'edexcel-igcse')
    .single();

  if (!qual) {
    throw new Error('Qualification "o-level" not found. Run supabase/seed.sql first.');
  }

  // 2. Upsert Physics subject
  const { data: subject, error: subErr } = await supabase
    .from('subjects')
    .upsert(
      {
        qualification_id: qual.id,
        board_id: board?.id || null,
        name: 'Physics',
        code: '4PH1 / 5054',
        slug: 'physics',
        description:
          'Complete O Level & IGCSE Physics revision notes, worked examples, formulas, practicals, and quizzes extracted from Zain Ul Qamar’s lecture PDFs.',
        accent_color: '#6D28D9',
        icon_name: 'atom',
        sort_order: 1,
        status: 'published',
      },
      { onConflict: 'slug' }
    )
    .select()
    .single();

  if (subErr) throw subErr;

  // 3. Upsert Syllabus Version
  const { data: syllabus } = await supabase
    .from('syllabus_versions')
    .upsert(
      {
        subject_id: subject.id,
        version_name: 'IGCSE / O Level Physics (Topics 1–19)',
        year_start: 2024,
        year_end: 2027,
        is_current: true,
      },
      { onConflict: 'subject_id,version_name' }
    )
    .select()
    .single();

  let topicCount = 0;

  for (const chData of ALL_CHAPTERS) {
    const { data: chapter, error: chErr } = await supabase
      .from('chapters')
      .upsert(
        {
          subject_id: subject.id,
          syllabus_version_id: syllabus?.id || null,
          chapter_number: chData.chapter_number,
          title: chData.title,
          slug: chData.slug,
          summary: chData.summary,
          sort_order: chData.chapter_number,
          status: 'published',
        },
        { onConflict: 'subject_id,slug' }
      )
      .select()
      .single();

    if (chErr) throw chErr;

    for (let tIdx = 0; tIdx < chData.topics.length; tIdx++) {
      const tData = chData.topics[tIdx];
      topicCount++;

      const { data: topic, error: tErr } = await supabase
        .from('topics')
        .upsert(
          {
            chapter_id: chapter.id,
            topic_number: tData.topic_number,
            title: tData.title,
            slug: tData.slug,
            overview: tData.overview,
            estimated_read_minutes: tData.estimated_read_minutes || 12,
            sort_order: tIdx + 1,
            status: 'published',
          },
          { onConflict: 'chapter_id,slug' }
        )
        .select()
        .single();

      if (tErr) throw tErr;

      // Subtopics
      for (let sIdx = 0; sIdx < (tData.subtopics || []).length; sIdx++) {
        const sData = tData.subtopics[sIdx];
        await supabase.from('subtopics').upsert(
          {
            topic_id: topic.id,
            spec_code: sData.spec_code,
            title: sData.title,
            slug: sData.slug,
            sort_order: sIdx + 1,
            status: 'published',
          },
          { onConflict: 'topic_id,slug' }
        );
      }

      // PDF Document record
      const { data: pdfDoc } = await supabase
        .from('pdf_documents')
        .insert({
          subject_id: subject.id,
          title: `${tData.topic_number}: ${tData.title}`,
          original_filename: tData.pdf_filename,
          storage_bucket: 'lecture-pdfs',
          storage_path: `igcse-physics/${tData.slug}.pdf`,
          page_count: tData.page_count,
          author_credit: 'Zain Ul Qamar',
          is_public_download: false,
        })
        .select()
        .single();

      // Plain text summary for full-text search
      const plainText = (tData.blocks || [])
        .map((b) => {
          if (b.content?.text) return b.content.text;
          if (b.content?.body) return b.content.body;
          if (b.content?.plain) return b.content.plain;
          if (b.content?.items) return b.content.items.join(' ');
          return '';
        })
        .join(' ')
        .trim();

      const { data: note, error: nErr } = await supabase
        .from('notes')
        .upsert(
          {
            topic_id: topic.id,
            title: `${tData.topic_number}: ${tData.title}`,
            slug: `${tData.slug}-notes`,
            summary: tData.overview,
            plain_text_body: plainText,
            source_pdf_id: pdfDoc?.id || null,
            source_page_start: 1,
            source_page_end: tData.page_count,
            status: 'published',
            published_at: new Date().toISOString(),
            sort_order: 1,
          },
          { onConflict: 'topic_id,slug' }
        )
        .select()
        .single();

      if (nErr) throw nErr;

      // Replace content_blocks & source_references cleanly on re-seed
      await supabase.from('content_blocks').delete().eq('note_id', note.id);
      await supabase.from('source_references').delete().eq('note_id', note.id);

      if (tData.blocks?.length) {
        await supabase.from('content_blocks').insert(
          tData.blocks.map((b, idx) => ({
            note_id: note.id,
            block_type: b.block_type,
            sort_order: idx + 1,
            content: b.content,
            source_page_number: b.page || 1,
          }))
        );

        await supabase.from('source_references').insert({
          note_id: note.id,
          pdf_document_id: pdfDoc?.id || null,
          page_number: 1,
          section_label: tData.topic_number,
          excerpt: tData.overview,
        });
      }

      // Formulas
      await supabase.from('formulas').delete().eq('topic_id', topic.id);
      if (tData.formulas?.length) {
        await supabase.from('formulas').insert(
          tData.formulas.map((f) => ({
            topic_id: topic.id,
            title: f.title,
            equation_latex: f.equation_latex,
            equation_plain: f.equation_plain,
            units_note: f.units_note || '',
            source_page_number: f.source_page_number || 1,
            status: 'published',
          }))
        );
      }

      // Numericals
      await supabase.from('numericals').delete().eq('topic_id', topic.id);
      if (tData.numericals?.length) {
        await supabase.from('numericals').insert(
          tData.numericals.map((nm) => ({
            topic_id: topic.id,
            title: nm.title,
            problem_statement: nm.problem_statement,
            formula_used: nm.formula_used,
            solution_steps: nm.solution_steps,
            final_answer: nm.final_answer,
            difficulty: nm.difficulty || 'medium',
            source_page_number: nm.source_page_number || 1,
            status: 'published',
          }))
        );
      }

      // Practicals
      await supabase.from('practical_resources').delete().eq('topic_id', topic.id);
      if (tData.practicals?.length) {
        await supabase.from('practical_resources').insert(
          tData.practicals.map((pr) => ({
            topic_id: topic.id,
            title: pr.title,
            aim: pr.aim,
            apparatus: pr.apparatus,
            variables_json: pr.variables_json,
            method_steps: pr.method_steps,
            errors_improvements: pr.errors_improvements,
            safety_notes: pr.safety_notes,
            source_page_number: pr.source_page_number || 1,
            status: 'published',
          }))
        );
      }

      // Flashcards
      await supabase.from('flashcards').delete().eq('topic_id', topic.id);
      if (tData.flashcards?.length) {
        await supabase.from('flashcards').insert(
          tData.flashcards.map((fc, idx) => ({
            topic_id: topic.id,
            front_text: fc.front_text,
            back_text: fc.back_text,
            sort_order: idx + 1,
            status: 'published',
          }))
        );
      }

      // Questions + Quiz
      if (tData.questions?.length) {
        await supabase.from('questions').delete().eq('topic_id', topic.id);
        const { data: quiz } = await supabase
          .from('quizzes')
          .upsert(
            {
              topic_id: topic.id,
              title: `${tData.title} Quick Check`,
              slug: `${tData.slug}-quiz`,
              description: `Practice quiz for ${tData.topic_number}: ${tData.title}`,
              time_limit_minutes: 10,
              pass_percentage: 60,
              status: 'published',
            },
            { onConflict: 'slug' }
          )
          .select()
          .single();

        for (let qIdx = 0; qIdx < tData.questions.length; qIdx++) {
          const qData = tData.questions[qIdx];
          const { data: qRow } = await supabase
            .from('questions')
            .insert({
              topic_id: topic.id,
              question_type: 'mcq',
              prompt: qData.prompt,
              explanation: qData.explanation,
              marks: 1,
              status: 'published',
            })
            .select()
            .single();

          if (qRow && qData.options?.length) {
            await supabase.from('question_options').insert(
              qData.options.map((opt, oIdx) => ({
                question_id: qRow.id,
                option_label: opt.label,
                option_text: opt.text,
                is_correct: opt.is_correct,
                sort_order: oIdx + 1,
              }))
            );

            if (quiz) {
              await supabase.from('quiz_questions').upsert(
                {
                  quiz_id: quiz.id,
                  question_id: qRow.id,
                  sort_order: qIdx + 1,
                },
                { onConflict: 'quiz_id,question_id' }
              );
            }
          }
        }
      }

      console.log(`  ✓ Imported ${tData.topic_number}: ${tData.title}`);
    }
  }

  console.log(`Done! Imported ${ALL_CHAPTERS.length} chapters and ${topicCount} topics.`);
}

run().catch((err) => {
  console.error('Import failed:', err);
  process.exit(1);
});
