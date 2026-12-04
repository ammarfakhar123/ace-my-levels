import Link from 'next/link';
import { BookOpen, FileUp, FileText, Layers, ShieldCheck } from 'lucide-react';
import { requireStaffUser } from '@/lib/auth/session';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { PHYSICS_SUBJECT } from '@/lib/content/physics-catalog';
import { buildPageMetadata } from '@/lib/seo/metadata';
import LogoutButton from '@/components/common/LogoutButton';

export const metadata = buildPageMetadata({
  title: 'Admin Dashboard',
  description: 'AceMyLevels content management, PDF extraction, and publishing dashboard.',
  path: '/admin',
  noIndex: true,
});

export default async function AdminDashboardPage() {
  const { profile, role, mode } = await requireStaffUser();
  const supabase = mode === 'supabase' ? await createServerSupabaseClient() : null;

  let subjectsCount = 1;
  let topicsCount = PHYSICS_SUBJECT.chapters.reduce((a, c) => a + c.topics.length, 0);
  let notesCount = topicsCount;
  let reviewCount = 0;
  let jobsCount = 0;

  if (supabase) {
    const [s, t, n, r, j] = await Promise.all([
      supabase.from('subjects').select('*', { count: 'exact', head: true }),
      supabase.from('topics').select('*', { count: 'exact', head: true }),
      supabase.from('notes').select('*', { count: 'exact', head: true }).eq('status', 'published'),
      supabase.from('notes').select('*', { count: 'exact', head: true }).in('status', ['draft', 'in_review']),
      supabase.from('pdf_import_jobs').select('*', { count: 'exact', head: true }).neq('status', 'completed'),
    ]);
    if (s.count) subjectsCount = s.count;
    if (t.count) topicsCount = t.count;
    if (n.count) notesCount = n.count;
    reviewCount = r.count || 0;
    jobsCount = j.count || 0;
  }

  return (
    <div className="container" style={{ padding: '2.5rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <span className="badge">
            <ShieldCheck size={13} /> {role}
          </span>
          <h1 style={{ margin: '0.4rem 0 0.25rem', fontSize: '1.85rem' }}>AceMyLevels Admin Console</h1>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            Signed in as {profile?.full_name || profile?.email}
          </p>
        </div>
        <LogoutButton />
      </div>

      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <Layers size={22} color="#0B1E47" />
          <h2 style={{ margin: '0.5rem 0 0.2rem', fontSize: '1.75rem' }}>{subjectsCount}</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Subjects ({topicsCount} Topics)</p>
        </div>
        <div className="card">
          <BookOpen size={22} color="#15803D" />
          <h2 style={{ margin: '0.5rem 0 0.2rem', fontSize: '1.75rem' }}>{notesCount}</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Published Notes ({reviewCount} Pending)</p>
        </div>
        <div className="card">
          <FileUp size={22} color="#F2A900" />
          <h2 style={{ margin: '0.5rem 0 0.2rem', fontSize: '1.75rem' }}>{jobsCount}</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Active PDF Import Jobs</p>
        </div>
      </div>

      <div className="grid-2">
        <Link href="/admin/notes" className="card" style={{ display: 'block' }}>
          <FileText size={24} color="#0B1E47" />
          <h2 style={{ margin: '0.6rem 0 0.35rem', fontSize: '1.3rem' }}>Notes &amp; Rich Text Editor</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            Create, edit with Tiptap, review drafts, and publish educational notes.
          </p>
        </Link>

        <Link href="/admin/pdf-import" className="card" style={{ display: 'block' }}>
          <FileUp size={24} color="#F2A900" />
          <h2 style={{ margin: '0.6rem 0 0.35rem', fontSize: '1.3rem' }}>PDF Upload &amp; Extraction Workflow</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            Preview PDFs with PDF.js, extract structured text, review, and publish.
          </p>
        </Link>
      </div>
    </div>
  );
}
