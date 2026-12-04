import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { STAFF_ROLES, ADMIN_ROLES } from '@/lib/auth/session';
import { sanitizeRichHtml, slugify } from '@/lib/utils/sanitize';

async function getStaffContext() {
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
    return { error: 'Forbidden: Staff role required', status: 403 };
  }

  return { supabase, user, role };
}

export async function POST(request) {
  const ctx = await getStaffContext();
  if (ctx.error) return NextResponse.json({ error: ctx.error }, { status: ctx.status });

  const { id, topicId, title, summary, richHtml, status = 'draft' } = await request.json();
  if (!topicId || !title) {
    return NextResponse.json({ error: 'topicId and title are required' }, { status: 400 });
  }

  // Only Admins / Super Admins can publish directly
  const safeStatus = status === 'published' && !ADMIN_ROLES.includes(ctx.role) ? 'in_review' : status;
  const cleanHtml = sanitizeRichHtml(richHtml || '');
  const plainText = cleanHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  const payload = {
    topic_id: topicId,
    title: title.trim(),
    slug: slugify(title),
    summary: summary || '',
    rich_html: cleanHtml,
    plain_text_body: plainText,
    status: safeStatus,
    author_id: ctx.user.id,
    ...(safeStatus === 'published' ? { published_at: new Date().toISOString(), reviewer_id: ctx.user.id } : {}),
  };

  let savedNote;
  if (id) {
    const { data, error } = await ctx.supabase
      .from('notes')
      .update(payload)
      .eq('id', id)
      .select()
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    savedNote = data;
  } else {
    const { data, error } = await ctx.supabase
      .from('notes')
      .insert(payload)
      .select()
      .single();
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    savedNote = data;
  }

  // Record content revision
  await ctx.supabase.from('content_revisions').insert({
    note_id: savedNote.id,
    editor_id: ctx.user.id,
    snapshot: { title: savedNote.title, rich_html: savedNote.rich_html, status: savedNote.status },
    change_summary: `Updated via Admin Editor (${safeStatus})`,
  });

  // Revalidate affected public pages
  revalidatePath('/');
  revalidatePath('/o-level');
  revalidatePath('/o-level/physics');

  return NextResponse.json({ note: savedNote });
}
