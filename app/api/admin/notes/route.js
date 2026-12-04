import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { getCurrentUserWithProfile, STAFF_ROLES, ADMIN_ROLES } from '@/lib/auth/session';
import { sanitizeRichHtml, slugify } from '@/lib/utils/sanitize';

export async function POST(request) {
  const session = await getCurrentUserWithProfile();
  if (!session.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  if (!STAFF_ROLES.includes(session.role)) {
    return NextResponse.json({ error: 'Forbidden: Staff role required' }, { status: 403 });
  }

  const { id, topicId, title, summary, richHtml, status = 'draft' } = await request.json();
  if (!topicId || !title) {
    return NextResponse.json({ error: 'topicId and title are required' }, { status: 400 });
  }

  const safeStatus = status === 'published' && !ADMIN_ROLES.includes(session.role) ? 'in_review' : status;
  const cleanHtml = sanitizeRichHtml(richHtml || '');
  const plainText = cleanHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  if (session.mode === 'supabase') {
    const supabase = await createServerSupabaseClient();
    const payload = {
      topic_id: topicId,
      title: title.trim(),
      slug: slugify(title),
      summary: summary || '',
      rich_html: cleanHtml,
      plain_text_body: plainText,
      status: safeStatus,
      author_id: session.user.id,
      ...(safeStatus === 'published' ? { published_at: new Date().toISOString(), reviewer_id: session.user.id } : {}),
    };

    const query = id
      ? supabase.from('notes').update(payload).eq('id', id).select().single()
      : supabase.from('notes').insert(payload).select().single();

    const { data: savedNote, error } = await query;
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    await supabase.from('content_revisions').insert({
      note_id: savedNote.id,
      editor_id: session.user.id,
      snapshot: { title: savedNote.title, rich_html: savedNote.rich_html, status: savedNote.status },
      change_summary: `Updated via Admin Editor (${safeStatus})`,
    });

    revalidatePath('/');
    revalidatePath('/o-level');
    revalidatePath('/o-level/physics');

    return NextResponse.json({ note: savedNote });
  }

  // Lightweight mode preview response
  return NextResponse.json({
    note: {
      id: id || `draft-${Date.now()}`,
      topic_id: topicId,
      title: title.trim(),
      slug: slugify(title),
      summary: summary || '',
      rich_html: cleanHtml,
      plain_text_body: plainText,
      status: safeStatus,
    },
  });
}
