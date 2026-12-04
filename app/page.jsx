import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  FileText,
  FlaskConical,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { getSubjectBySlug } from '@/lib/database/queries';
import { buildPageMetadata } from '@/lib/seo/metadata';
import PhysicsShelf from '@/components/home/PhysicsShelf';
import styles from './page.module.css';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'AceMyLevels — Free O Level & IGCSE Physics Notes, Formulas & Past Papers',
  description:
    'Access free O Level (5054) and IGCSE (4PH1) Physics lecture notes, formula sheets, practical guides, flashcards, and quizzes on AceMyLevels.',
  path: '/',
});

export default async function HomePage() {
  const physics = await getSubjectBySlug('physics');
  const chapters = physics?.chapters || [];

  return (
    <div>
      {/* MegaLecture-Style Deep Navy & Gold Banner */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <span className={styles.boardsBadge}>
              Cambridge O Level (5054) &bull; Pearson Edexcel IGCSE (4PH1)
            </span>
            <h1 className={styles.heroTitle}>
              Free O Level &amp; IGCSE <span className={styles.heroGold}>Physics Notes</span>, Formulas &amp; Quizzes
            </h1>
            <p className={styles.heroDesc}>
              Read all 18 structured Physics lecture packs online for free — complete with exact definitions, KaTeX equations, worked numericals, practical methods, and topical MCQs.
            </p>

            <div className={styles.ctaRow}>
              <Link href="#physics-shelf" className="btn btn-primary">
                Explore Physics Shelf <ArrowRight size={16} />
              </Link>
              <Link href="/o-level/physics" className={styles.btnGhostWhite}>
                Browse All 18 Topics
              </Link>
              <Link href="/formulas" className={styles.btnGhostWhite}>
                Formula Sheet
              </Link>
            </div>

            <div className={styles.boardsStrip}>
              <span className={styles.boardItem}>
                <CheckCircle2 size={15} color="#F2A900" /> 5 Core Chapters
              </span>
              <span className={styles.boardItem}>
                <CheckCircle2 size={15} color="#F2A900" /> 18 Lecture Packs
              </span>
              <span className={styles.boardItem}>
                <CheckCircle2 size={15} color="#F2A900" /> 100% Free Notes
              </span>
              <span className={styles.boardItem}>
                <CheckCircle2 size={15} color="#F2A900" /> Topical Quizzes
              </span>
            </div>
          </div>

          <div className={styles.heroPanel}>
            <div className={styles.panelHeader}>
              <div className={styles.badgeMask}>
                <Image
                  src="/logo/acemylevels-icon.jpg"
                  alt="AceMyLevels O Level Physics"
                  width={64}
                  height={64}
                  className={styles.badgeImg}
                  priority
                />
              </div>
              <div>
                <h2 className={styles.panelTitle}>O Level Physics Syllabus</h2>
                <p className={styles.panelSub}>Prepared by Zain Ul Qamar &bull; Topics 1–19</p>
              </div>
            </div>

            <ul className={styles.panelList}>
              {chapters.map((ch) => (
                <li key={ch.id}>
                  <Link href={`/o-level/physics#${ch.slug}`} className={styles.panelLink}>
                    <span>Ch {ch.chapter_number}: {ch.title}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.78rem', color: '#D99500' }}>
                      {ch.topics?.length || 0} topics <ChevronRight size={14} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className={styles.panelFooter}>
              <Link href="/o-level/physics/units-movement-and-position" className="btn btn-navy" style={{ width: '100%', fontSize: '0.86rem' }}>
                Start Topic 1: Units &amp; Motion <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Resource Strip + MegaLecture Physics Shelf */}
      <div className="container" style={{ paddingBottom: '3rem' }}>
        <div className={styles.quickLinks}>
          <Link href="/o-level/physics" className={styles.quickCard}>
            <span className={styles.quickCardTitle}>
              <BookOpen size={17} color="#0B1E47" /> Lecture Notes
            </span>
            <span className={styles.quickCardDesc}>18 topic-by-topic study guides</span>
          </Link>
          <Link href="/formulas" className={styles.quickCard}>
            <span className={styles.quickCardTitle}>
              <Calculator size={17} color="#D99500" /> Formula Sheet
            </span>
            <span className={styles.quickCardDesc}>All equations &amp; SI units</span>
          </Link>
          <Link href="/o-level/physics/units-movement-and-position#practicals" className={styles.quickCard}>
            <span className={styles.quickCardTitle}>
              <FlaskConical size={17} color="#0284C7" /> ATP Practicals
            </span>
            <span className={styles.quickCardDesc}>Apparatus, variables &amp; errors</span>
          </Link>
          <Link href="/past-papers" className={styles.quickCard}>
            <span className={styles.quickCardTitle}>
              <FileText size={17} color="#15803D" /> Past Papers
            </span>
            <span className={styles.quickCardDesc}>Question papers &amp; mark schemes</span>
          </Link>
        </div>

        <section id="physics-shelf">
          <PhysicsShelf chapters={chapters} subjectSlug="physics" />
        </section>

        {/* MegaLecture-style Support / Contact CTA */}
        <section
          className="card"
          style={{
            marginTop: '1.75rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            borderLeft: '5px solid #F2A900',
          }}
        >
          <div>
            <h2 style={{ margin: '0 0 0.25rem', fontSize: '1.2rem', color: '#0B1E47' }}>
              Need help with O Level or IGCSE Physics?
            </h2>
            <p style={{ margin: 0, fontSize: '0.9rem', color: '#4B5563' }}>
              Message us directly on WhatsApp or Email for guidance on any topic or formula.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <a
              href="https://wa.me/97466485526"
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              style={{ backgroundColor: '#16A34A', color: '#FFFFFF' }}
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
            <a href="mailto:contact@acemylevels.com" className="btn btn-navy">
              <Mail size={16} /> Email Us
            </a>
            <Link href="/contact" className="btn btn-outline">
              Contact Details
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
