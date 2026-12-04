import Link from 'next/link';
import { Mail, MessageCircle, BookOpen } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo/metadata';
import Breadcrumbs from '@/components/seo/Breadcrumbs';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Contact AceMyLevels',
  description: 'Get in touch with AceMyLevels via WhatsApp or Email for O Level & IGCSE Physics help.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="container" style={{ padding: '2.5rem 1rem', maxWidth: '820px' }}>
      <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact' }]} />

      <div className="card" style={{ borderLeft: '5px solid #0B1E47', marginBottom: '1.5rem' }}>
        <h1 style={{ margin: '0 0 0.4rem', fontSize: '1.9rem', color: '#0B1E47' }}>
          Contact AceMyLevels
        </h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
          Have a question about O Level or IGCSE Physics notes, formulas, or tuition? Reach out directly on WhatsApp or Email.
        </p>
      </div>

      <div className="grid-2">
        <div className="card" style={{ borderTop: '4px solid #16A34A' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <MessageCircle size={22} color="#16A34A" />
            <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#0B1E47' }}>WhatsApp</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: '0 0 1rem' }}>
            Message directly for quick Physics support and study help.
          </p>
          <a
            href="https://wa.me/97466485526"
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            style={{ backgroundColor: '#16A34A', color: '#FFFFFF', width: '100%' }}
          >
            <MessageCircle size={16} /> Chat on WhatsApp (+974 66485526)
          </a>
        </div>

        <div className="card" style={{ borderTop: '4px solid #F2A900' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Mail size={22} color="#0B1E47" />
            <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#0B1E47' }}>Email</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: '0 0 1rem' }}>
            Send feedback, topic requests, or questions via email.
          </p>
          <a
            href="mailto:contact@acemylevels.com"
            className="btn btn-navy"
            style={{ width: '100%' }}
          >
            <Mail size={16} /> contact@acemylevels.com
          </a>
        </div>
      </div>

      <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
        <Link href="/o-level/physics" className="btn btn-outline">
          <BookOpen size={16} /> Back to Physics Notes
        </Link>
      </div>
    </div>
  );
}
