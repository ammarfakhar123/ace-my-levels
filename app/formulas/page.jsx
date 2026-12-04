import Link from 'next/link';
import { getAllFormulasBySubject } from '@/lib/database/queries';
import { buildPageMetadata, buildBreadcrumbSchema } from '@/lib/seo/metadata';
import KatexFormula from '@/components/notes/KatexFormula';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'O Level & IGCSE Physics Formula Sheet (30 Essential Equations)',
  description:
    'Complete Cambridge O Level (5054) and Edexcel IGCSE (4PH1) Physics formula sheet with standard SI units and direct links to all 18 topic lecture notes.',
  path: '/formulas',
  keywords: ['O Level Physics formulas', 'Physics equation sheet 5054', 'IGCSE Physics formulas 4PH1'],
});

export default async function FormulasPage() {
  const formulas = await getAllFormulasBySubject();
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Formula Sheet', href: '/formulas' },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema(breadcrumbs)) }}
      />

      <div style={{ backgroundColor: '#35C8EA', color: '#FFFFFF', padding: '10px 0', fontSize: '13.5px', fontWeight: 700 }}>
        <div className="container">
          <Link href="/" style={{ color: '#FFFFFF' }}>Home</Link> &gt; <span>Formula Sheet</span>
        </div>
      </div>

      <section style={{ backgroundColor: '#FAF9F6', borderBottom: '1px solid rgba(0,0,0,0.08)', padding: '36px 0' }}>
        <div className="container">
          <div style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.08em', color: '#0B6A85', marginBottom: '6px' }}>
            5054 &middot; 4PH1 EXAM PREPARATION
          </div>
          <h1 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)', margin: '0 0 0.5rem', color: '#0E0E0E' }}>
            O Level &amp; IGCSE Physics Formula Sheet ({formulas.length} Equations)
          </h1>
          <p style={{ color: '#3D3B37', margin: 0, maxWidth: '720px' }}>
            Every key Physics equation extracted from Topics 1–19, complete with standard SI units and direct links to worked numericals and lecture explanations.
          </p>
        </div>
      </section>

      <div className="container" style={{ padding: '2rem 1rem 4rem' }}>
        <div className="grid-2">
          {formulas.map((f) => (
            <div key={f.id} className="card" style={{ borderTop: '3px solid #35C8EA' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <h2 style={{ fontSize: '1.08rem', margin: 0, color: '#0E0E0E' }}>{f.title}</h2>
                {f.units_note && (
                  <span className="badge" style={{ backgroundColor: '#FFF4D1', color: '#0E0E0E' }}>
                    {f.units_note}
                  </span>
                )}
              </div>
              <div style={{ margin: '0.85rem 0', overflowX: 'auto' }}>
                <KatexFormula latex={f.equation_latex} displayMode />
              </div>
              {f.topics?.slug && (
                <Link
                  href={`/o-level/${f.topics.chapters?.subjects?.slug || 'physics'}/${f.topics.slug}`}
                  style={{ fontSize: '0.85rem', color: '#0B6A85', fontWeight: 700 }}
                >
                  Open {f.topics.title} notes →
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
