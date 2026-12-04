import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { getPublishedSubjects } from '@/lib/database/queries';
import { buildPageMetadata, buildBreadcrumbSchema } from '@/lib/seo/metadata';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'O Level & IGCSE Physics Syllabus & Study Packs',
  description:
    'Browse AceMyLevels O Level (5054) and Edexcel IGCSE (4PH1) Physics chapters, 18 structured lecture packs, formulas, ATP practicals, and quizzes.',
  path: '/o-level',
});

export default async function OLevelIndexPage() {
  const subjects = await getPublishedSubjects();
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'O Level & IGCSE', href: '/o-level' },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema(breadcrumbs)) }}
      />

      <div style={{ backgroundColor: '#35C8EA', color: '#FFFFFF', padding: '10px 0', fontSize: '13.5px', fontWeight: 700 }}>
        <div className="container">
          <Link href="/" style={{ color: '#FFFFFF' }}>Home</Link> &gt; <span>O Level &amp; IGCSE</span>
        </div>
      </div>

      <div className="container" style={{ padding: '2rem 1rem 3.5rem' }}>
        <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '5px solid #35C8EA', backgroundColor: '#FAF9F6' }}>
          <span className="badge" style={{ marginBottom: '0.5rem', backgroundColor: '#0E0E0E', color: '#FFD12E' }}>
            <BookOpen size={13} /> O Level &amp; IGCSE Physics
          </span>
          <h1 style={{ fontSize: '1.9rem', margin: '0 0 0.35rem', color: '#0E0E0E' }}>
            O Level &amp; IGCSE Subjects
          </h1>
          <p style={{ color: '#3D3B37', margin: 0 }}>
            Open our complete Physics syllabus covering 5 chapters, 18 structured lecture packs, 30 formulas, ATP practical guides, and topical MCQs.
          </p>
        </div>

        <div className="grid-2">
          {subjects.map((sub) => (
            <Link key={sub.id} href={`/o-level/${sub.slug}`} className="card" style={{ borderTop: '4px solid #FFD12E' }}>
              <span className="badge" style={{ backgroundColor: '#E6F7FC', color: '#0B6A85' }}>{sub.code || 'Physics'}</span>
              <h2 style={{ margin: '0.55rem 0 0.35rem', color: '#0E0E0E', fontSize: '1.35rem' }}>
                O Level &amp; IGCSE {sub.name}
              </h2>
              <p style={{ color: '#6B6963', margin: '0 0 0.9rem', fontSize: '0.92rem' }}>{sub.description}</p>
              <span style={{ color: '#0B6A85', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.9rem' }}>
                Open All 18 Physics Lecture Packs <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
