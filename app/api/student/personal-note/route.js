import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(request) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return NextResponse.json({ error: 'Database not configured' }, { status: 500 });

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { topicId, content } = await request.json();
  if (!topicId) return NextResponse.json({ error: 'topicId required' }, { status: 400 });

  const { error } = await supabase.from('personal_notes').upsert(
    {
      user_id: user.id,
      topic_id: topicId,
      content: String(content || ''),
    },
    { onConflict: 'user_id,topic_id' }
  );

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
