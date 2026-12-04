import Link from 'next/link';
import { getAllFormulasBySubject } from '@/lib/database/queries';
import { buildPageMetadata } from '@/lib/seo/metadata';
import KatexFormula from '@/components/notes/KatexFormula';
import Breadcrumbs from '@/components/seo/Breadcrumbs';

export const revalidate = 300;

export const metadata = buildPageMetadata({
  title: 'Physics Formula Sheet',
  description: 'Complete O Level & IGCSE Physics formula sheet with units and topic links.',
  path: '/formulas',
});

export default async function FormulasPage() {
  const formulas = await getAllFormulasBySubject();

  return (
    <div className="container" style={{ padding: '2.5rem 1rem' }}>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Formula Sheet', href: '/formulas' }]} />
      <h1 style={{ fontSize: '2rem', margin: '0 0 0.5rem' }}>O Level &amp; IGCSE Formula Sheet</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Every essential equation with standard SI units and direct links to the full topic notes.
      </p>

      {formulas.length === 0 ? (
        <div className="card">No published formulas found yet. Run the seed script after configuring Supabase.</div>
      ) : (
        <div className="grid-2">
          {formulas.map((f) => (
            <div key={f.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                <h2 style={{ fontSize: '1.1rem', margin: 0 }}>{f.title}</h2>
                {f.units_note && <span className="badge">{f.units_note}</span>}
              </div>
              <div style={{ margin: '0.85rem 0', overflowX: 'auto' }}>
                <KatexFormula latex={f.equation_latex} displayMode />
              </div>
              {f.topics?.slug && (
                <Link
                  href={`/o-level/${f.topics.chapters?.subjects?.slug || 'physics'}/${f.topics.slug}`}
                  style={{ fontSize: '0.85rem', color: 'var(--color-secondary)', fontWeight: 600 }}
                >
                  Topic: {f.topics.title} →
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
