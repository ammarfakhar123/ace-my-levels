import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { getPublishedSubjects } from '@/lib/database/queries';
import { buildPageMetadata } from '@/lib/seo/metadata';
import Breadcrumbs from '@/components/seo/Breadcrumbs';

export const revalidate = 300;

export const metadata = buildPageMetadata({
  title: 'O Level & IGCSE Subjects',
  description: 'Browse all published O Level and IGCSE subjects on AceMyLevels.',
  path: '/o-level',
});

export default async function OLevelIndexPage() {
  const subjects = await getPublishedSubjects();

  return (
    <div className="container" style={{ padding: '1.75rem 1rem 3.5rem' }}>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'O Level & IGCSE', href: '/o-level' }]} />

      <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '5px solid #0B1E47' }}>
        <span className="badge" style={{ marginBottom: '0.5rem' }}>
          <BookOpen size={13} /> Subject Directory
        </span>
        <h1 style={{ fontSize: '1.85rem', margin: '0 0 0.35rem', color: '#0B1E47' }}>
          O Level &amp; IGCSE Subjects
        </h1>
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
          Select a subject below to browse chapters, structured lecture notes, formulas, practicals, and quizzes.
        </p>
      </div>

      <div className="grid-2">
        {subjects.map((sub) => (
          <Link key={sub.id} href={`/o-level/${sub.slug}`} className="card">
            <span className="badge">{sub.code || 'Subject'}</span>
            <h2 style={{ margin: '0.5rem 0 0.35rem', color: '#0B1E47', fontSize: '1.35rem' }}>{sub.name}</h2>
            <p style={{ color: 'var(--text-secondary)', margin: '0 0 0.9rem', fontSize: '0.92rem' }}>{sub.description}</p>
            <span style={{ color: '#B45309', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.9rem' }}>
              Open {sub.name} Notes <ArrowRight size={15} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
