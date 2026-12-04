import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronRight,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { getSubjectBySlug } from '@/lib/database/queries';
import { buildPageMetadata } from '@/lib/seo/metadata';
import MegaPracticeSlider from '@/components/home/MegaPracticeSlider';
import MegaEquationDeck from '@/components/home/MegaEquationDeck';
import PhysicsShelf from '@/components/home/PhysicsShelf';
import styles from './page.module.css';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'AceMyLevels — Free O Level & IGCSE Physics Notes, Formulas & Practice',
  description:
    'Free O Level (5054) and IGCSE (4PH1) Physics lecture notes, formula sheets, worked examples, practical guides, flashcards, and quizzes.',
  path: '/',
});

const SPEC_UNITS = [
  { code: '5054', title: 'Cambridge O Level', sub: 'Full 5054 Physics syllabus', bg: '#E6F7FC', fg: '#0B6A85', border: '#35C8EA', href: '/o-level/physics' },
  { code: '4PH1', title: 'Edexcel IGCSE', sub: 'Topics 1–19 structured packs', bg: '#FFF4D1', fg: '#0E0E0E', border: '#FFD12E', href: '/o-level/physics' },
  { code: 'T1–5', title: 'Forces & Motion', sub: 'Kinematics, Hooke’s law, moments', bg: '#E3F4EC', fg: '#1F7A4D', border: '#1F7A4D', href: '/o-level/physics#forces-and-motion' },
  { code: 'T6–9', title: 'Electricity', sub: 'Mains, circuits, I–V, static charge', bg: '#E6F7FC', fg: '#0B6A85', border: '#35C8EA', href: '/o-level/physics#electricity' },
  { code: 'T10–13', title: 'Waves, Light & Sound', sub: 'v=fλ, Doppler, TIR, hearing', bg: '#FFF4D1', fg: '#0E0E0E', border: '#FFD12E', href: '/o-level/physics#waves' },
  { code: 'T14–17', title: 'Energy & Power', sub: 'Sankey, thermal transfer, GPE & KE', bg: '#FBE9E7', fg: '#C8382C', border: '#C8382C', href: '/o-level/physics#energy-resources-and-transfers' },
  { code: 'T18–19', title: 'Solids, Liquids & Gases', sub: 'Density, pressure, specific heat', bg: '#E3F4EC', fg: '#1F7A4D', border: '#1F7A4D', href: '/o-level/physics#solids-liquids-and-gases' },
  { code: 'ATP', title: 'Paper 4 Practicals', sub: 'Apparatus, variables & errors', bg: '#E6F7FC', fg: '#0B6A85', border: '#35C8EA', href: '/o-level/physics/units-movement-and-position#practicals' },
];

export default async function HomePage() {
  const physics = await getSubjectBySlug('physics');
  const chapters = physics?.chapters || [];

  const practiceSlides = chapters.map((ch) => {
    const firstTopic = ch.topics?.[0];
    const firstQ = firstTopic?._raw?.questions?.[0];
    return {
      id: ch.id,
      shortTitle: ch.title,
      eyebrow: `Chapter ${ch.chapter_number} • O Level & IGCSE Physics`,
      title: ch.title,
      description: ch.summary,
      topicCount: ch.topics?.length || 0,
      topicHref: firstTopic ? `/o-level/physics/${firstTopic.slug}` : '/o-level/physics',
      question: firstQ
        ? {
            prompt: firstQ.prompt,
            explanation: firstQ.explanation,
            options: (firstQ.options || []).map((o, i) => ({
              id: `${ch.id}-opt-${i}`,
              option_label: o.label,
              option_text: o.text,
              is_correct: o.is_correct,
            })),
          }
        : null,
    };
  });

  return (
    <div>
      {/* Band 1: MegaLecture Hero (#FFFFFF with radial glows + tilted card + bottom boards strip) */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <div className={styles.heroEye}>Cambridge O Level (5054) &middot; Edexcel IGCSE (4PH1) &middot; Free Notes</div>
            <h1 className={styles.heroTitle}>
              Go from B to A* &mdash; <span className={styles.heroHighlight}>Master O Level Physics</span>
            </h1>
            <p className={styles.heroLede}>
              Read all 18 structured Physics lecture packs online for free — complete with exact definitions, KaTeX equations, solved numericals, practical methods, and interactive quizzes.
            </p>

            <div className={styles.heroCtas}>
              <Link href="#physics-shelf" className="btn btn-primary">
                Explore Physics Notes <ArrowRight size={16} />
              </Link>
              <Link href="#practice-tests" className="btn btn-cyan-outline">
                Take a Free Quiz
              </Link>
              <Link href="/formulas" className="btn btn-outline">
                Formula Sheet
              </Link>
            </div>

            <div className={styles.heroStats}>
              <div className={styles.statItem}>
                <strong>5 Chapters</strong>
                <span>Full Physics syllabus</span>
              </div>
              <div className={styles.statItem}>
                <strong>18 Topics</strong>
                <span>Original lecture notes</span>
              </div>
              <div className={styles.statItem}>
                <strong>25+ Formulas</strong>
                <span>With SI units</span>
              </div>
              <div className={styles.statItem}>
                <strong>100% Free</strong>
                <span>No sign-up needed</span>
              </div>
            </div>
          </div>

          <div className={styles.heroVisualWrap}>
            <div className={styles.floatTopRight}>
              <span className={styles.pulseDot} /> Marked instantly
            </div>

            <div className={styles.tiltedCard}>
              <div className={styles.tiltedTop}>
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
                  <div style={{ fontSize: '12px', color: '#35C8EA', fontWeight: 700 }}>LECTURE PACKS 1–19</div>
                  <div style={{ fontSize: '17px', fontWeight: 800 }}>O Level &amp; IGCSE Physics</div>
                </div>
              </div>

              <ul className={styles.tiltedChapters}>
                {chapters.map((ch) => (
                  <li key={ch.id}>
                    <Link href={`/o-level/physics#${ch.slug}`}>
                      <span>Ch {ch.chapter_number}: {ch.title}</span>
                      <ChevronRight size={15} color="#FFD12E" />
                    </Link>
                  </li>
                ))}
              </ul>

              <Link href="/o-level/physics/units-movement-and-position" className="btn btn-primary" style={{ width: '100%' }}>
                Start Topic 1: Units &amp; Motion <ArrowRight size={15} />
              </Link>
            </div>

            <div className={styles.floatBottomLeft}>
              A* from B, one topic at a time
            </div>
          </div>
        </div>

        <div className={styles.boardsBar}>
          <div className={`container ${styles.boardsInner}`}>
            <span className={styles.boardsLabel}>Topics covered</span>
            <span className={styles.boardTag}>1.1–1.10 Kinematics</span>
            <span className={styles.boardTag}>1.11–1.24 Forces &amp; Hooke&apos;s Law</span>
            <span className={styles.boardTag}>1.25P–1.33P Momentum &amp; Moments</span>
            <span className={styles.boardTag}>2.1–2.28P Electricity &amp; Circuits</span>
            <span className={styles.boardTag}>5.1–5.29P Waves, Light &amp; Sound</span>
            <span className={styles.boardTag}>3.1–4.14P Energy, Thermal &amp; Pressure</span>
          </div>
        </div>
      </section>

      {/* Band 2: Free Practice Tests Slider (#0E0E0E dark) */}
      <MegaPracticeSlider slides={practiceSlides} />

      {/* Band 3: Choose How You Learn (#FAF9F6 cream, 4 cards) */}
      <section className={styles.bandCream}>
        <div className="container">
          <div className={styles.secEye}>What we offer</div>
          <h2 className={styles.secTitle}>Choose how you revise</h2>
          <p className={styles.secSub}>
            Every resource is organized directly from our lecture PDFs for fast, exam-focused O Level and IGCSE revision.
          </p>

          <div className="grid-4">
            <div className={`${styles.pathCard} ${styles.pathTop}`}>
              <span className={styles.popularPill}>Most popular</span>
              <div>
                <span className={styles.numCircle}>1</span>
                <h3>Lecture Notes</h3>
                <p>All 18 structured Physics packs with definitions, tables, and page references.</p>
              </div>
              <Link href="/o-level/physics" className="btn btn-primary" style={{ width: '100%' }}>
                Read notes
              </Link>
            </div>

            <div className={styles.pathCard}>
              <div>
                <span className={styles.numCircle}>2</span>
                <h3>Formula Sheet</h3>
                <p>Every required equation rendered with KaTeX alongside exact SI units and traps.</p>
              </div>
              <Link href="/formulas" className="btn btn-outline" style={{ width: '100%' }}>
                Open formulas
              </Link>
            </div>

            <div className={styles.pathCard}>
              <div>
                <span className={styles.numCircle}>3</span>
                <h3>ATP Practicals</h3>
                <p>Variables, apparatus, methods, error sources, and safety precautions.</p>
              </div>
              <Link href="/o-level/physics/units-movement-and-position#practicals" className="btn btn-outline" style={{ width: '100%' }}>
                View practicals
              </Link>
            </div>

            <div className={styles.pathCard}>
              <div>
                <span className={styles.numCircle}>4</span>
                <h3>Flashcards &amp; MCQs</h3>
                <p>Flip cards and instant-marked practice quizzes on every single topic.</p>
              </div>
              <Link href="#practice-tests" className="btn btn-outline" style={{ width: '100%' }}>
                Practice now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Band 4: Interactive Formula & Example Deck (#0E0E0E dark) */}
      <MegaEquationDeck />

      {/* Band 5: Physics Chapters Directory (#FFFFFF) */}
      <section className={styles.bandWhite}>
        <div className="container">
          <div className={styles.secEye}>Browse by chapter</div>
          <h2 className={styles.secTitle}>O Level &amp; IGCSE Physics Chapters</h2>
          <p className={styles.secSub}>
            Jump directly into any chapter or open individual lecture packs below.
          </p>

          <div className="grid-3">
            {chapters.map((ch) => (
              <Link key={ch.id} href={`/o-level/physics#${ch.slug}`} className={styles.chapterCard}>
                <span className={styles.chapterCircle}>0{ch.chapter_number}</span>
                <div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '17px', color: '#0E0E0E' }}>{ch.title}</h3>
                  <p style={{ margin: '0 0 6px', fontSize: '13.5px', color: '#6B6963' }}>{ch.summary}</p>
                  <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#0B6A85' }}>
                    {ch.topics?.length || 0} lecture topics →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Band 6: Syllabus Units & Boards Grid (#FAF9F6 cream) */}
      <section className={styles.bandCream}>
        <div className="container">
          <div className={styles.secEye}>Syllabus coverage</div>
          <h2 className={styles.secTitle}>Exam boards &amp; topic packs</h2>
          <p className={styles.secSub}>
            Aligned with Cambridge O Level (5054) and Pearson Edexcel IGCSE (4PH1) specifications.
          </p>

          <div className="grid-4">
            {SPEC_UNITS.map((u) => (
              <Link key={u.title} href={u.href} className={styles.boardCard} style={{ borderLeftColor: u.border }}>
                <span className={styles.monogram} style={{ backgroundColor: u.bg, color: u.fg }}>
                  {u.code}
                </span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '14.5px', color: '#0E0E0E' }}>{u.title}</div>
                  <div style={{ fontSize: '12px', color: '#6B6963' }}>{u.sub}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Band 7: Three Steps (#0E0E0E dark) */}
      <section className={styles.bandDark}>
        <div className="container">
          <div className={styles.secEyeCyan}>How AceMyLevels works</div>
          <h2 className={`${styles.secTitle} ${styles.secTitleWhite}`}>Three steps to A* Physics</h2>

          <div className={styles.stepsWrap}>
            <div className={styles.stepsLine} aria-hidden="true" />
            <div className={styles.stepItem}>
              <span className={styles.stepPill}>Step 1</span>
              <h3>Pick your topic</h3>
              <p>Open any of the 18 structured Physics lecture packs from the shelf below.</p>
            </div>
            <div className={styles.stepItem}>
              <span className={styles.stepPill}>Step 2</span>
              <h3>Revise formulas &amp; examples</h3>
              <p>Master exact definitions, KaTeX equations, practical setups, and common mistakes.</p>
            </div>
            <div className={styles.stepItem}>
              <span className={styles.stepPill}>Step 3</span>
              <h3>Test with flashcards &amp; MCQs</h3>
              <p>Check your understanding immediately with topic flashcards and explained quizzes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Band 8: MegaLecture Notes & Worksheets Shelf (#FAF9F6 cream) */}
      <section id="physics-shelf" className={styles.bandCream}>
        <div className="container">
          <div className={styles.secEye}>Free resources &bull; Topics 1–19</div>
          <h2 className={styles.secTitle}>O Level Physics Notes &amp; Topic Shelf</h2>
          <p className={styles.secSub}>
            Filter topics, expand chapters, and read complete Physics notes online with zero sign-up.
          </p>

          <PhysicsShelf chapters={chapters} subjectSlug="physics" />
        </div>
      </section>

      {/* Band 9: Closing CTA Band (#0E0E0E dark) */}
      <section className={styles.closeBand}>
        <div className={`container ${styles.closeFlex}`}>
          <div>
            <h2 style={{ margin: '0 0 6px', fontSize: '28px', color: '#FFFFFF' }}>
              Questions on any Physics topic?
            </h2>
            <p style={{ margin: 0, color: '#C9CED6', fontSize: '15.5px' }}>
              Reach out directly via WhatsApp (+974 66485526) or Email (contact@acemylevels.com).
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <a
              href="https://wa.me/97466485526"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle size={16} /> WhatsApp us
            </a>
            <a
              href="mailto:contact@acemylevels.com"
              className="btn"
              style={{ borderColor: 'rgba(255,255,255,0.35)', color: '#FFFFFF', backgroundColor: 'transparent' }}
            >
              <Mail size={16} /> Email us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
