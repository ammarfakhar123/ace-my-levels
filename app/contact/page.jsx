import Link from 'next/link';
import { Mail, MessageCircle, BookOpen } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo/metadata';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Contact AceMyLevels — O Level & IGCSE Physics Support',
  description: 'Contact AceMyLevels via WhatsApp (+974 66485526) or Email (info@acemylevels.com) for O Level (5054) and IGCSE (4PH1) Physics preparation.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div>
      <div style={{ backgroundColor: '#35C8EA', color: '#FFFFFF', padding: '10px 0', fontSize: '13.5px', fontWeight: 700 }}>
        <div className="container">
          <Link href="/" style={{ color: '#FFFFFF' }}>Home</Link> &gt; <span>Contact</span>
        </div>
      </div>

      <div className="container" style={{ padding: '2.5rem 1rem 4rem', maxWidth: '860px' }}>
        <div className="card" style={{ borderLeft: '5px solid #35C8EA', marginBottom: '1.5rem', backgroundColor: '#FAF9F6' }}>
          <h1 style={{ margin: '0 0 0.45rem', fontSize: 'clamp(1.65rem, 3vw, 2.1rem)', color: '#0E0E0E' }}>
            Contact AceMyLevels
          </h1>
          <p style={{ margin: 0, color: '#3D3B37' }}>
            Questions about O Level (5054) or IGCSE (4PH1) Physics lecture packs, worked numericals, or ATP practicals? Reach out directly via WhatsApp or Email.
          </p>
        </div>

        <div className="grid-2">
          <div className="card" style={{ borderTop: '4px solid #1F7A4D' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <MessageCircle size={22} color="#1F7A4D" />
              <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#0E0E0E' }}>WhatsApp</h2>
            </div>
            <p style={{ color: '#6B6963', fontSize: '0.92rem', margin: '0 0 1rem' }}>
              Message directly for quick O Level Physics revision help and topic guidance.
            </p>
            <a
              href="https://wa.me/97466485526"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              style={{ backgroundColor: '#1F7A4D', color: '#FFFFFF', width: '100%' }}
            >
              <MessageCircle size={16} /> Chat on WhatsApp (+974 66485526)
            </a>
          </div>

          <div className="card" style={{ borderTop: '4px solid #FFD12E' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Mail size={22} color="#0E0E0E" />
              <h2 style={{ margin: 0, fontSize: '1.25rem', color: '#0E0E0E' }}>Email</h2>
            </div>
            <p style={{ color: '#6B6963', fontSize: '0.92rem', margin: '0 0 1rem' }}>
              Send syllabus queries, feedback, or study requests to our inbox.
            </p>
            <a
              href="mailto:info@acemylevels.com"
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              <Mail size={16} /> info@acemylevels.com
            </a>
          </div>
        </div>

        <div style={{ marginTop: '1.75rem', textAlign: 'center' }}>
          <Link href="/o-level/physics" className="btn btn-outline">
            <BookOpen size={16} /> Browse All 18 Physics Lecture Packs
          </Link>
        </div>
      </div>
    </div>
  );
}
