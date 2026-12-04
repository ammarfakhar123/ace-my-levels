import Link from 'next/link';
import { requireStaffUser, ADMIN_ROLES } from '@/lib/auth/session';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { buildPageMetadata } from '@/lib/seo/metadata';
import AdminNotesManager from '@/components/admin/AdminNotesManager';

export const metadata = buildPageMetadata({
  title: 'Manage Notes — Admin',
  description: 'Create, edit, and publish educational notes.',
  path: '/admin/notes',
  noIndex: true,
});

export default async function AdminNotesPage() {
  const { role } = await requireStaffUser();
  const supabase = await createServerSupabaseClient();

  const [{ data: topics }, { data: notes }] = await Promise.all([
    supabase.from('topics').select('id, topic_number, title').order('sort_order'),
    supabase.from('notes').select('id, topic_id, title, summary, rich_html, plain_text_body, status').order('updated_at', { ascending: false }),
  ]);

  return (
    <div className="container" style={{ padding: '2.5rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <Link href="/admin" style={{ fontSize: '0.88rem', color: 'var(--color-secondary)' }}>← Back to Admin</Link>
          <h1 style={{ margin: '0.35rem 0 0', fontSize: '1.85rem' }}>Notes &amp; Content Editor</h1>
        </div>
      </div>

      <AdminNotesManager
        topics={topics || []}
        initialNotes={notes || []}
        canPublish={ADMIN_ROLES.includes(role)}
      />
    </div>
  );
}
