import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSubjectBySlug } from '@/lib/database/queries';
import { buildPageMetadata, buildBreadcrumbSchema } from '@/lib/seo/metadata';
import PhysicsShelf from '@/components/home/PhysicsShelf';
import { ArrowRight, BookOpen, Calculator, FlaskConical, MessageCircle } from 'lucide-react';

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
    title: `O Level & IGCSE ${subject.name} Notes and Worksheets`,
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
    { label: `O Level ${subject.name} Notes & Worksheets`, href: `/o-level/${subject.slug}` },
  ];

  return (
    <div>
      {/* MegaLecture Cyan Breadcrumb Bar */}
      <div style={{ backgroundColor: '#35C8EA', color: '#FFFFFF', padding: '10px 0', fontSize: '13.5px', fontWeight: 700 }}>
        <div className="container">
          <Link href="/" style={{ color: '#FFFFFF' }}>Home</Link> &gt;{' '}
          <span>O Level {subject.name} Notes &amp; Worksheets</span>
        </div>
      </div>

      {/* Warm Cream Centered Hero Header */}
      <section style={{ backgroundColor: '#FAF9F6', borderBottom: '1px solid rgba(0,0,0,0.08)', padding: '44px 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <div style={{ fontSize: '13px', fontWeight: 800, letterSpacing: '0.08em', color: '#0B6A85', marginBottom: '8px' }}>
            O LEVEL &middot; FREE NOTES &amp; WORKSHEETS
          </div>
          <h1 style={{ margin: '0 0 12px', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: '#0E0E0E' }}>
            O Level {subject.name} Notes and Worksheets
          </h1>
          <p style={{ margin: '0 auto 22px', color: '#3D3B37', maxWidth: '640px', fontSize: '15.5px' }}>
            {subject.description}
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <a href="#shelf" className="btn btn-primary">
              Browse the notes <ArrowRight size={15} />
            </a>
            <Link href="/contact" className="btn btn-outline">
              <MessageCircle size={15} /> Contact us
            </Link>
          </div>
        </div>
      </section>

      <div className="container" style={{ padding: '32px 20px 64px' }}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema(breadcrumbs)) }}
        />

        {/* 3-Card Action Strip */}
        <h2 style={{ fontSize: '18px', margin: '0 0 14px', color: '#0E0E0E' }}>Practise and go further</h2>
        <div className="grid-3" style={{ marginBottom: '28px' }}>
          <Link href="/o-level/physics/units-movement-and-position#practice" className="card" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#E6F7FC', color: '#0B6A85', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <BookOpen size={19} />
            </span>
            <div>
              <strong style={{ display: 'block', fontSize: '14.5px' }}>Topic MCQs with answers</strong>
              <span style={{ fontSize: '12.5px', color: '#6B6963' }}>Instant scoring &amp; explanations</span>
            </div>
          </Link>

          <Link href="/formulas" className="card" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#0E0E0E', color: '#FFD12E', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Calculator size={19} />
            </span>
            <div>
              <strong style={{ display: 'block', fontSize: '14.5px' }}>Complete Formula Sheet</strong>
              <span style={{ fontSize: '12.5px', color: '#6B6963' }}>KaTeX equations &amp; SI units</span>
            </div>
          </Link>

          <Link href="/o-level/physics/units-movement-and-position#practicals" className="card" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#FFF4D1', color: '#0E0E0E', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <FlaskConical size={19} />
            </span>
            <div>
              <strong style={{ display: 'block', fontSize: '14.5px' }}>ATP Practical Guides</strong>
              <span style={{ fontSize: '12.5px', color: '#6B6963' }}>Apparatus, variables &amp; errors</span>
            </div>
          </Link>
        </div>

        {/* Cyan Highlight Banner */}
        <div
          style={{
            backgroundColor: '#F2FBFE',
            border: '1.5px solid #35C8EA',
            borderLeft: '6px solid #35C8EA',
            borderRadius: '12px',
            padding: '18px 22px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '28px',
          }}
        >
          <div>
            <span style={{ backgroundColor: '#0E0E0E', color: '#35C8EA', fontSize: '11px', fontWeight: 800, padding: '3px 8px', borderRadius: '999px' }}>
              TOPICS 1–19
            </span>
            <h2 style={{ margin: '6px 0 2px', fontSize: '18px', color: '#0E0E0E' }}>
              Complete O Level &amp; IGCSE Physics Lecture Packs
            </h2>
            <p style={{ margin: 0, fontSize: '13.5px', color: '#3D3B37' }}>
              Prepared by Zain Ul Qamar — original explanations, tables, worked numericals, and common exam mistakes.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <Link href="/question-bank" className="btn btn-primary">
              Topic Question Bank (188 Qs) <ArrowRight size={15} />
            </Link>
            <Link href="/o-level/physics/units-movement-and-position" className="btn btn-cyan">
              Start Topic 1 <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <section id="shelf">
          <PhysicsShelf chapters={subject.chapters || []} subjectSlug={subject.slug} />
        </section>
      </div>
    </div>
  );
}
