import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createServerSupabaseClient, createAdminClient } from '@/lib/supabase/server';
import { getCurrentUserWithProfile, STAFF_ROLES, ADMIN_ROLES } from '@/lib/auth/session';
import { extractPdfPageRange, structureExtractedPages } from '@/lib/pdf/extractor';
import { slugify } from '@/lib/utils/sanitize';

export async function POST(request) {
  const session = await getCurrentUserWithProfile();
  if (!session.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!STAFF_ROLES.includes(session.role)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const contentType = request.headers.get('content-type') || '';

  // Direct multipart PDF upload & extraction (works without Supabase Storage!)
  if (contentType.includes('multipart/form-data')) {
    const formData = await request.formData();
    const file = formData.get('file');
    const startPage = Number(formData.get('startPage') || 1);
    const batchSize = Number(formData.get('batchSize') || 8);

    if (!file || typeof file.arrayBuffer !== 'function') {
      return NextResponse.json({ error: 'PDF file is required' }, { status: 400 });
    }

    const buf = await file.arrayBuffer();
    const extraction = await extractPdfPageRange(buf, startPage, startPage + batchSize - 1);
    const blocks = structureExtractedPages(extraction.pages);

    return NextResponse.json({
      job: {
        id: `local-job-${Date.now()}`,
        status: extraction.hasMore ? 'processing' : 'awaiting_review',
        total_pages: extraction.totalPages,
        processed_pages: extraction.endPage,
        extracted_payload: { blocks },
        pdf_documents: { title: file.name.replace(/\.pdf$/i, ''), original_filename: file.name },
      },
      hasMore: extraction.hasMore,
      nextStartPage: extraction.endPage + 1,
    });
  }

  const body = await request.json();
  const { action = 'extract' } = body;

  if (session.mode !== 'supabase') {
    return NextResponse.json({ error: 'Use direct PDF upload in lightweight mode.' }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();

  if (action === 'extract') {
    const { jobId, startPage = 1, batchSize = 8 } = body;
    if (!jobId) return NextResponse.json({ error: 'jobId is required' }, { status: 400 });

    const { data: job, error: jobErr } = await supabase
      .from('pdf_import_jobs')
      .select('*, pdf_documents(*)')
      .eq('id', jobId)
      .single();

    if (jobErr || !job) return NextResponse.json({ error: 'Import job not found' }, { status: 404 });

    const adminClient = createAdminClient();
    const { data: fileBlob, error: dlErr } = await adminClient.storage
      .from(job.pdf_documents.storage_bucket)
      .download(job.pdf_documents.storage_path);

    if (dlErr || !fileBlob) {
      return NextResponse.json({ error: 'Failed to download PDF from storage' }, { status: 500 });
    }

    const arrayBuffer = await fileBlob.arrayBuffer();
    const extraction = await extractPdfPageRange(arrayBuffer, startPage, startPage + batchSize - 1);
    const newBlocks = structureExtractedPages(extraction.pages);

    const existingBlocks = Array.isArray(job.extracted_payload?.blocks) ? job.extracted_payload.blocks : [];
    const mergedBlocks = [...existingBlocks, ...newBlocks];
    const nextStatus = extraction.hasMore ? 'processing' : 'awaiting_review';

    const { data: updatedJob, error: updErr } = await supabase
      .from('pdf_import_jobs')
      .update({
        status: nextStatus,
        total_pages: extraction.totalPages,
        processed_pages: extraction.endPage,
        extracted_payload: { blocks: mergedBlocks },
      })
      .eq('id', job.id)
      .select()
      .single();

    if (updErr) return NextResponse.json({ error: updErr.message }, { status: 400 });

    return NextResponse.json({
      job: updatedJob,
      hasMore: extraction.hasMore,
      nextStartPage: extraction.endPage + 1,
    });
  }

  if (action === 'publish') {
    if (!ADMIN_ROLES.includes(session.role)) {
      return NextResponse.json({ error: 'Admin role required to publish imported notes' }, { status: 403 });
    }
    const { jobId, topicId, noteTitle } = body;
    const { data: job } = await supabase.from('pdf_import_jobs').select('*').eq('id', jobId).single();
    if (!job) return NextResponse.json({ error: 'Job not found' }, { status: 404 });

    const blocks = job.extracted_payload?.blocks || [];
    const plainText = blocks.map((b) => b.content?.text || b.content?.body || '').join(' ').trim();

    const { data: note, error: noteErr } = await supabase
      .from('notes')
      .insert({
        topic_id: topicId,
        title: noteTitle.trim(),
        slug: slugify(noteTitle),
        plain_text_body: plainText,
        source_pdf_id: job.pdf_document_id,
        source_page_start: 1,
        source_page_end: job.total_pages || 1,
        status: 'published',
        published_at: new Date().toISOString(),
        author_id: job.created_by || session.user.id,
        reviewer_id: session.user.id,
      })
      .select()
      .single();

    if (noteErr) return NextResponse.json({ error: noteErr.message }, { status: 400 });

    if (blocks.length > 0) {
      await supabase.from('content_blocks').insert(
        blocks.map((b, idx) => ({
          note_id: note.id,
          block_type: b.block_type,
          sort_order: idx + 1,
          content: b.content,
          source_page_number: b.source_page_number || 1,
        }))
      );
    }

    await supabase
      .from('pdf_import_jobs')
      .update({ status: 'completed', target_topic_id: topicId, reviewed_by: session.user.id, reviewed_at: new Date().toISOString() })
      .eq('id', job.id);

    revalidatePath('/');
    revalidatePath('/o-level');
    revalidatePath('/o-level/physics');

    return NextResponse.json({ note });
  }

  return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
}
