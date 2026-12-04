import Link from 'next/link';
import { requireStaffUser, ADMIN_ROLES } from '@/lib/auth/session';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { PHYSICS_SUBJECT } from '@/lib/content/physics-catalog';
import { buildPageMetadata } from '@/lib/seo/metadata';
import AdminNotesManager from '@/components/admin/AdminNotesManager';

export const metadata = buildPageMetadata({
  title: 'Manage Notes — Admin',
  description: 'Create, edit, and publish educational notes.',
  path: '/admin/notes',
  noIndex: true,
});

export default async function AdminNotesPage() {
  const { role, mode } = await requireStaffUser();
  const supabase = mode === 'supabase' ? await createServerSupabaseClient() : null;

  let topics = PHYSICS_SUBJECT.chapters.flatMap((c) => c.topics);
  let notes = topics.map((t) => ({
    id: `local-note-${t.slug}`,
    topic_id: t.id,
    title: `${t.topic_number}: ${t.title}`,
    summary: t.overview,
    rich_html: `<p>${t.overview}</p>`,
    plain_text_body: t.overview,
    status: 'published',
  }));

  if (supabase) {
    const [{ data: dbTopics }, { data: dbNotes }] = await Promise.all([
      supabase.from('topics').select('id, topic_number, title').order('sort_order'),
      supabase.from('notes').select('id, topic_id, title, summary, rich_html, plain_text_body, status').order('updated_at', { ascending: false }),
    ]);
    if (dbTopics?.length) topics = dbTopics;
    if (dbNotes?.length) notes = dbNotes;
  }

  return (
    <div className="container" style={{ padding: '2.5rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <Link href="/admin" style={{ fontSize: '0.88rem', color: '#0B1E47', fontWeight: 600 }}>← Back to Admin</Link>
          <h1 style={{ margin: '0.35rem 0 0', fontSize: '1.85rem' }}>Notes &amp; Content Editor</h1>
        </div>
      </div>

      <AdminNotesManager
        topics={topics}
        initialNotes={notes}
        canPublish={ADMIN_ROLES.includes(role)}
      />
    </div>
  );
}
