import { getAllPastPapers } from '@/lib/database/queries';
import { buildPageMetadata } from '@/lib/seo/metadata';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { FileText, ExternalLink } from 'lucide-react';

export const revalidate = 300;

export const metadata = buildPageMetadata({
  title: 'Past Papers & Mark Schemes',
  description: 'Downloadable O Level and IGCSE Physics past papers, mark schemes, and examiner reports.',
  path: '/past-papers',
});

export default async function PastPapersPage() {
  const papers = await getAllPastPapers();

  return (
    <div className="container" style={{ padding: '2.5rem 1rem' }}>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Past Papers', href: '/past-papers' }]} />
      <h1 style={{ fontSize: '2rem', margin: '0 0 0.5rem' }}>Past Papers &amp; Mark Schemes</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        Approved past paper resources and mark schemes uploaded by AceMyLevels staff.
      </p>

      {papers.length === 0 ? (
        <div className="card">
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            No past paper resources have been published yet. Administrators can upload and publish past papers from the Admin Dashboard.
          </p>
        </div>
      ) : (
        <div className="grid-2">
          {papers.map((p) => (
            <div key={p.id} className="card">
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <span className="badge">{p.paper_code || 'Paper'}</span>
                {p.exam_series && <span className="badge badge-accent">{p.exam_series}</span>}
              </div>
              <h2 style={{ fontSize: '1.15rem', margin: '0.4rem 0 0.75rem' }}>{p.title}</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {p.question_paper_url && (
                  <a href={p.question_paper_url} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                    <FileText size={15} /> Question Paper <ExternalLink size={13} />
                  </a>
                )}
                {p.mark_scheme_url && (
                  <a href={p.mark_scheme_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    Mark Scheme <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
