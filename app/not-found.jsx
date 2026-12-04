import Link from 'next/link';
import { BookOpen, Search, Home } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const metadata = buildPageMetadata({
  title: 'Page Not Found',
  description: 'The requested educational page could not be found on AceMyLevels.',
  path: '/404',
  noIndex: true,
});

export default function NotFound() {
  return (
    <section className="container" style={{ padding: '5rem 1rem', textAlign: 'center' }}>
      <span className="badge" style={{ marginBottom: '1rem' }}>404 Error</span>
      <h1 style={{ fontSize: '2.25rem', margin: '0 0 0.75rem' }}>We couldn&apos;t find that study page</h1>
      <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', margin: '0 auto 2rem' }}>
        The topic or note you are looking for may have been moved or is still being reviewed by our academic team.
      </p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
        <Link href="/" className="btn btn-primary">
          <Home size={16} /> Back to Home
        </Link>
        <Link href="/o-level/physics" className="btn btn-outline">
          <BookOpen size={16} /> Browse Physics Notes
        </Link>
        <Link href="/search" className="btn btn-outline">
          <Search size={16} /> Search Platform
        </Link>
      </div>
    </section>
  );
}
