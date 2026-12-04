import Link from 'next/link';
import { requireStaffUser, ADMIN_ROLES } from '@/lib/auth/session';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { PHYSICS_SUBJECT } from '@/lib/content/physics-catalog';
import { buildPageMetadata } from '@/lib/seo/metadata';
import PdfImportManager from '@/components/admin/PdfImportManager';

export const metadata = buildPageMetadata({
  title: 'PDF Import Workflow — Admin',
  description: 'Upload lecture PDFs, extract content in bounded batches, review, and publish.',
  path: '/admin/pdf-import',
  noIndex: true,
});

export default async function AdminPdfImportPage() {
  const { role, mode } = await requireStaffUser();
  const supabase = mode === 'supabase' ? await createServerSupabaseClient() : null;

  let topics = PHYSICS_SUBJECT.chapters.flatMap((c) => c.topics);
  let jobs = [];

  if (supabase) {
    const [{ data: dbTopics }, { data: dbJobs }] = await Promise.all([
      supabase.from('topics').select('id, topic_number, title').order('sort_order'),
      supabase.from('pdf_import_jobs').select('*, pdf_documents(title, original_filename)').order('created_at', { ascending: false }).limit(20),
    ]);
    if (dbTopics?.length) topics = dbTopics;
    if (dbJobs?.length) jobs = dbJobs;
  }

  return (
    <div className="container" style={{ padding: '2.5rem 1rem' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <Link href="/admin" style={{ fontSize: '0.88rem', color: '#0B1E47', fontWeight: 600 }}>← Back to Admin</Link>
        <h1 style={{ margin: '0.35rem 0 0', fontSize: '1.85rem' }}>PDF Extraction &amp; Import Workflow</h1>
      </div>

      <PdfImportManager
        topics={topics}
        initialJobs={jobs}
        canPublish={ADMIN_ROLES.includes(role)}
      />
    </div>
  );
}
