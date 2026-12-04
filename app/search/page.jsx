import Link from 'next/link';
import { Search as SearchIcon } from 'lucide-react';
import { searchPlatform } from '@/lib/search/search';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Search Study Notes & Formulas',
  description: 'Full-text search across AceMyLevels subjects, chapters, topics, notes, formulas, numericals, and questions.',
  path: '/search',
  noIndex: true,
});

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'topic', label: 'Topics' },
  { key: 'note', label: 'Notes' },
  { key: 'formula', label: 'Formulas' },
  { key: 'numerical', label: 'Numericals' },
  { key: 'question', label: 'Questions' },
];

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const query = String(params?.q || '');
  const type = String(params?.type || 'all');
  const page = Math.max(1, Number(params?.page || 1));

  const { results, totalCount, pageSize } = await searchPlatform({
    query,
    type,
    page,
    pageSize: 15,
  });

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

  return (
    <div className="container" style={{ padding: '2.5rem 1rem', maxWidth: '900px' }}>
      <h1 style={{ fontSize: '2rem', margin: '0 0 1rem' }}>Search AceMyLevels</h1>

      <form action="/search" method="GET" style={{ display: 'flex', gap: '0.6rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <input type="hidden" name="type" value={type} />
        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Search e.g. acceleration, Hooke's law, momentum, refraction..."
          className="input"
          style={{ flex: 1, minWidth: '240px' }}
        />
        <button type="submit" className="btn btn-primary">
          <SearchIcon size={16} /> Search
        </button>
      </form>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
        {FILTERS.map((f) => {
          const active = type === f.key;
          return (
            <Link
              key={f.key}
              href={`/search?q=${encodeURIComponent(query)}&type=${f.key}`}
              className={`btn ${active ? 'btn-navy' : 'btn-outline'}`}
              style={{ padding: '0.35rem 0.85rem', fontSize: '0.85rem' }}
            >
              {f.label}
            </Link>
          );
        })}
      </div>

      {!query.trim() ? (
        <div className="card">
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            Enter a physics term, equation, or topic title above to search across all published notes.
          </p>
        </div>
      ) : results.length === 0 ? (
        <div className="card">
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            No published results matched &ldquo;{query}&rdquo;. Try a broader keyword such as <em>velocity</em>, <em>momentum</em>, or <em>refraction</em>.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Showing {results.length} of {totalCount} results for &ldquo;{query}&rdquo;
          </p>
          {results.map((r) => (
            <Link key={`${r.result_type}-${r.id}`} href={r.url_path} className="card" style={{ display: 'block', padding: '1.1rem 1.25rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.35rem' }}>
                <span className="badge">{r.result_type}</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{r.subtitle}</span>
              </div>
              <h2 style={{ fontSize: '1.15rem', margin: '0 0 0.3rem', color: 'var(--color-primary)' }}>{r.title}</h2>
              {r.snippet && <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{r.snippet}</p>}
            </Link>
          ))}

          {totalPages > 1 && (
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '1rem' }}>
              {page > 1 && (
                <Link href={`/search?q=${encodeURIComponent(query)}&type=${type}&page=${page - 1}`} className="btn btn-outline">
                  Previous
                </Link>
              )}
              <span style={{ alignSelf: 'center', fontSize: '0.9rem' }}>
                Page {page} of {totalPages}
              </span>
              {page < totalPages && (
                <Link href={`/search?q=${encodeURIComponent(query)}&type=${type}&page=${page + 1}`} className="btn btn-outline">
                  Next
                </Link>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
