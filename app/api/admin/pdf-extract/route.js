import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createServerSupabaseClient, createAdminClient } from '@/lib/supabase/server';
import { STAFF_ROLES, ADMIN_ROLES } from '@/lib/auth/session';
import { extractPdfPageRange, structureExtractedPages } from '@/lib/pdf/extractor';
import { slugify } from '@/lib/utils/sanitize';

async function requireStaff() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { error: 'Database not configured', status: 500 };

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: 'Unauthorized', status: 401 };

  const { data: profile } = await supabase
    .from('profiles')
    .select('id, roles(name)')
    .eq('id', user.id)
    .single();

  const role = profile?.roles?.name;
  if (!STAFF_ROLES.includes(role)) {
    return { error: 'Forbidden', status: 403 };
  }
  return { supabase, user, role };
}

/**
 * POST /api/admin/pdf-extract
 * Action 'extract': Downloads PDF from Supabase Storage and processes a bounded page range (resumable).
 * Action 'publish': Converts reviewed job payload into a Note + Content Blocks (requires Admin approval).
 */
export async function POST(request) {
  const ctx = await requireStaff();
  if (ctx.error) return NextResponse.json({ error: ctx.error }, { status: ctx.status });

  const body = await request.json();
  const { action = 'extract' } = body;

  if (action === 'extract') {
    const { jobId, startPage = 1, batchSize = 8 } = body;
    if (!jobId) return NextResponse.json({ error: 'jobId is required' }, { status: 400 });

    const { data: job, error: jobErr } = await ctx.supabase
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
      await ctx.supabase
        .from('pdf_import_jobs')
        .update({ status: 'failed', error_message: dlErr?.message || 'Storage download failed' })
        .eq('id', job.id);
      return NextResponse.json({ error: 'Failed to download PDF from storage' }, { status: 500 });
    }

    const arrayBuffer = await fileBlob.arrayBuffer();
    const endPage = startPage + batchSize - 1;
    const extraction = await extractPdfPageRange(arrayBuffer, startPage, endPage);
    const newBlocks = structureExtractedPages(extraction.pages);

    const existingBlocks = Array.isArray(job.extracted_payload?.blocks)
      ? job.extracted_payload.blocks
      : [];
    const mergedBlocks = [...existingBlocks, ...newBlocks];
    const nextStatus = extraction.hasMore ? 'processing' : 'awaiting_review';

    const { data: updatedJob, error: updErr } = await ctx.supabase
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
    if (!ADMIN_ROLES.includes(ctx.role)) {
      return NextResponse.json({ error: 'Admin role required to publish imported notes' }, { status: 403 });
    }

    const { jobId, topicId, noteTitle } = body;
    if (!jobId || !topicId || !noteTitle) {
      return NextResponse.json({ error: 'jobId, topicId, and noteTitle are required' }, { status: 400 });
    }

    const { data: job } = await ctx.supabase
      .from('pdf_import_jobs')
      .select('*, pdf_documents(*)')
      .eq('id', jobId)
      .single();

    if (!job) return NextResponse.json({ error: 'Job not found' }, { status: 404 });

    const blocks = job.extracted_payload?.blocks || [];
    const plainText = blocks.map((b) => b.content?.text || b.content?.body || '').join(' ').trim();

    const { data: note, error: noteErr } = await ctx.supabase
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
        author_id: job.created_by || ctx.user.id,
        reviewer_id: ctx.user.id,
      })
      .select()
      .single();

    if (noteErr) return NextResponse.json({ error: noteErr.message }, { status: 400 });

    if (blocks.length > 0) {
      await ctx.supabase.from('content_blocks').insert(
        blocks.map((b, idx) => ({
          note_id: note.id,
          block_type: b.block_type,
          sort_order: idx + 1,
          content: b.content,
          source_page_number: b.source_page_number || 1,
        }))
      );
    }

    await ctx.supabase
      .from('pdf_import_jobs')
      .update({
        status: 'completed',
        target_topic_id: topicId,
        reviewed_by: ctx.user.id,
        reviewed_at: new Date().toISOString(),
      })
      .eq('id', job.id);

    revalidatePath('/');
    revalidatePath('/o-level');
    revalidatePath('/o-level/physics');

    return NextResponse.json({ note });
  }

  return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
}
