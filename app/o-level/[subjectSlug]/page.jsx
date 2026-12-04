import { notFound } from 'next/navigation';
import { getSubjectBySlug } from '@/lib/database/queries';
import { buildPageMetadata, buildBreadcrumbSchema } from '@/lib/seo/metadata';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import PhysicsShelf from '@/components/home/PhysicsShelf';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return [{ subjectSlug: 'physics' }];
}

export async function generateMetadata({ params }) {
  const { subjectSlug } = await params;
  const subject = await getSubjectBySlug(subjectSlug);
  if (!subject) {
    return buildPageMetadata({ title: 'Subject Not Found', description: 'Subject not found', path: `/o-level/${subjectSlug}`, noIndex: true });
  }
  return buildPageMetadata({
    title: `O Level & IGCSE ${subject.name} Revision Notes`,
    description: subject.description || `Complete O Level & IGCSE ${subject.name} notes, formulas, and quizzes.`,
    path: `/o-level/${subject.slug}`,
  });
}

export default async function SubjectPage({ params }) {
  const { subjectSlug } = await params;
  const subject = await getSubjectBySlug(subjectSlug);

  if (!subject) {
    notFound();
  }

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'O Level', href: '/o-level' },
    { label: subject.name, href: `/o-level/${subject.slug}` },
  ];

  return (
    <div className="container" style={{ padding: '1.75rem 1rem 3.5rem' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema(breadcrumbs)) }}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '5px solid #0B1E47' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <span className="badge">{subject.code || 'O Level / IGCSE'}</span>
          {subject.examination_boards?.name && (
            <span className="badge badge-accent">{subject.examination_boards.name}</span>
          )}
        </div>
        <h1 style={{ fontSize: '1.85rem', margin: '0 0 0.4rem', color: '#0B1E47' }}>
          O Level &amp; IGCSE {subject.name}
        </h1>
        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>{subject.description}</p>
      </div>

      <PhysicsShelf chapters={subject.chapters || []} subjectSlug={subject.slug} />
    </div>
  );
}
