import Link from 'next/link';
import {
  ArrowRight,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { getSubjectBySlug } from '@/lib/database/queries';
import { buildPageMetadata, buildCourseSchema, buildFaqSchema } from '@/lib/seo/metadata';
import HeroPhysicsLab from '@/components/home/HeroPhysicsLab';
import GsapHomeMotion from '@/components/home/GsapHomeMotion';
import TopicsStripSlider from '@/components/home/TopicsStripSlider';
import ChaptersCarousel from '@/components/home/ChaptersCarousel';
import SpecCarousel from '@/components/home/SpecCarousel';
import MegaPracticeSlider from '@/components/home/MegaPracticeSlider';
import MegaEquationDeck from '@/components/home/MegaEquationDeck';
import PhysicsShelf from '@/components/home/PhysicsShelf';
import styles from './page.module.css';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'AceMyLevels — Free O Level Physics (5054) & IGCSE (4PH1) Notes, Formulas & Practice',
  description:
    'Complete free O Level Physics (5054) and Edexcel IGCSE (4PH1) exam preparation: 5 chapters, 18 structured lecture packs (Topics 1–19), 30 KaTeX equations, solved numericals, ATP practical guides, flashcards, and instant quizzes.',
  path: '/',
});

const SPEC_UNITS = [
  { code: '5054', title: 'Cambridge O Level', sub: 'Core 5054 Physics exam preparation', bg: '#E6F7FC', fg: '#0B6A85', border: '#35C8EA', href: '/o-level/physics' },
  { code: '4PH1', title: 'Edexcel IGCSE', sub: 'Topics 1–19 structured packs', bg: '#FFF4D1', fg: '#0E0E0E', border: '#FFD12E', href: '/o-level/physics' },
  { code: 'CH 1', title: 'Forces & Motion', sub: 'Kinematics, Hooke’s law, momentum, moments', bg: '#E3F4EC', fg: '#1F7A4D', border: '#1F7A4D', href: '/o-level/physics#forces-and-motion' },
  { code: 'CH 2', title: 'Electricity', sub: 'Mains safety, circuits, I–V curves, charge', bg: '#E6F7FC', fg: '#0B6A85', border: '#35C8EA', href: '/o-level/physics#electricity' },
  { code: 'CH 3', title: 'Waves, Light & Sound', sub: 'v = fλ, Doppler effect, EM spectrum, TIR', bg: '#FFF4D1', fg: '#0E0E0E', border: '#FFD12E', href: '/o-level/physics#waves' },
  { code: 'CH 4', title: 'Energy & Transfers', sub: 'Sankey, conduction, convection, GPE & KE', bg: '#FBE9E7', fg: '#C8382C', border: '#C8382C', href: '/o-level/physics#energy-resources-and-transfers' },
  { code: 'CH 5', title: 'Solids, Liquids & Gases', sub: 'Density, pressure, changes of state, SHC', bg: '#E3F4EC', fg: '#1F7A4D', border: '#1F7A4D', href: '/o-level/physics#solids-liquids-and-gases' },
  { code: 'ATP', title: 'Paper 4 Practicals', sub: '5 full investigations: variables & errors', bg: '#E6F7FC', fg: '#0B6A85', border: '#35C8EA', href: '/o-level/physics/units-movement-and-position#practicals' },
];

const PREP_FAQS = [
  {
    q: 'Are all O Level Physics lecture packs free to read without logging in?',
    a: 'Yes. All 5 chapters and 18 Physics lecture packs (Topics 1–19), along with 30 formulas, worked numericals, ATP practicals, flashcards, and topical MCQs, are 100% free with zero sign-up required.',
  },
  {
    q: 'Which exam syllabi do these O Level Physics notes cover?',
    a: 'Our lecture notes by Zain Ul Qamar are written for Pearson Edexcel IGCSE Physics (4PH1) and Cambridge O Level Physics (5054) across Forces and Motion, Electricity, Waves, Energy Transfers, and Solids, Liquids & Gases.',
  },
  {
    q: 'How should I revise formulas and numericals for Paper 1 & Paper 2?',
    a: 'Start with each topic’s lecture sheet to learn command-word definitions, practise the worked numericals inside our 30-formula directory, and test yourself with the instant-marked MCQs and 25 flashcards.',
  },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildCourseSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(PREP_FAQS)) }}
      />
      <GsapHomeMotion />

      {/* Band 1: MegaLecture Hero (#FFFFFF with radial glows + Physics Lab card + Topics slider) */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroGrid}`}>
          <div>
            <div data-gsap="hero" className={styles.heroEye}>Cambridge O Level (5054) &middot; Edexcel IGCSE (4PH1) &middot; Free Physics Prep</div>
            <h1 data-gsap="hero" className={styles.heroTitle}>
              Go from B to A* &mdash; <span className={styles.heroHighlight}>Master O Level Physics</span>
            </h1>
            <p data-gsap="hero" className={styles.heroLede}>
              Revise all 5 Physics chapters and 18 lecture packs online for free — complete with exam definitions, 30 KaTeX equations, solved numericals, ATP practical guides, flashcards, and MCQs.
            </p>

            <div data-gsap="hero" className={styles.heroCtas}>
              <Link href="#physics-shelf" className="btn btn-primary">
                Explore Physics Notes <ArrowRight size={16} />
              </Link>
              <Link href="#practice-tests" className="btn btn-cyan-outline">
                Take a Free Quiz
              </Link>
              <Link href="/formulas" className="btn btn-outline">
                30 Formulas Sheet
              </Link>
            </div>

            <div data-gsap="hero" className={styles.heroStats}>
              <div className={styles.statItem}>
                <strong>5 Chapters</strong>
                <span>Topics 1–19 syllabus</span>
              </div>
              <div className={styles.statItem}>
                <strong>18 Lecture Packs</strong>
                <span>By Zain Ul Qamar</span>
              </div>
              <div className={styles.statItem}>
                <strong>30 Formulas</strong>
                <span>With exact SI units</span>
              </div>
              <div className={styles.statItem}>
                <strong>100% Free</strong>
                <span>Notes, ATP &amp; MCQs</span>
              </div>
            </div>
          </div>

          <HeroPhysicsLab chapters={chapters} />
        </div>

        <TopicsStripSlider />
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

          <div data-gsap="reveal-grid" className="grid-4">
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

      {/* Band 5: Physics Chapters Animated Carousel (#FFFFFF) */}
      <section className={styles.bandWhite}>
        <div className="container">
          <div className={styles.secEye}>Browse by chapter</div>
          <h2 className={styles.secTitle}>O Level &amp; IGCSE Physics Chapters</h2>
          <p className={styles.secSub}>
            Explore all 5 chapters or click arrows to jump into individual lecture packs.
          </p>

          <ChaptersCarousel chapters={chapters} />
        </div>
      </section>

      {/* Band 6: Syllabus Units & Boards Slow Carousel (#FAF9F6 cream) */}
      <section className={styles.bandCream}>
        <div className="container">
          <div className={styles.secEye}>Syllabus coverage</div>
          <h2 className={styles.secTitle}>Exam boards &amp; topic packs</h2>
          <p className={styles.secSub}>
            Aligned with Cambridge O Level (5054) and Pearson Edexcel IGCSE (4PH1) specifications. Hover any card to pause.
          </p>

          <SpecCarousel items={SPEC_UNITS} />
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
              <p>Master exact definitions, 30 KaTeX equations, ATP practical setups, and common mistakes.</p>
            </div>
            <div className={styles.stepItem}>
              <span className={styles.stepPill}>Step 3</span>
              <h3>Test with flashcards &amp; MCQs</h3>
              <p>Check your understanding immediately with 25 flashcards and explained quizzes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Band 8: MegaLecture Notes & Worksheets Shelf + Exam Prep FAQ (#FAF9F6 cream) */}
      <section id="physics-shelf" className={styles.bandCream}>
        <div className="container">
          <div className={styles.secEye}>Free resources &bull; Topics 1–19</div>
          <h2 className={styles.secTitle}>O Level Physics Notes &amp; Topic Shelf</h2>
          <p className={styles.secSub}>
            Filter topics, expand chapters, and read complete Physics lecture packs online with zero sign-up.
          </p>

          <PhysicsShelf chapters={chapters} subjectSlug="physics" />

          {/* Topic Question Bank Strip */}
          <div
            className="card"
            style={{
              marginTop: '32px',
              backgroundColor: '#FFFFFF',
              borderLeft: '6px solid #35C8EA',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
              <div>
                <div className={styles.secEye} style={{ marginBottom: '2px' }}>Exam Question Booklets &bull; 188 Questions</div>
                <h3 style={{ margin: 0, fontSize: '20px', color: '#0E0E0E' }}>
                  O Level &amp; IGCSE Physics Topic Question Bank
                </h3>
              </div>
              <Link href="/question-bank" className="btn btn-primary">
                Open All 4 Units <ArrowRight size={15} />
              </Link>
            </div>
            <p style={{ margin: '0 0 14px', fontSize: '14px', color: '#3D3B37', maxWidth: '780px', lineHeight: 1.55 }}>
              Reinforce every chapter with sub-topic exam booklets organized directly by specification objectives, mark totals, and paired lecture notes across Forces &amp; Motion, Electricity, Energy Transfers, and Solids, Liquids &amp; Gases.
            </p>
            <div className="grid-4" style={{ gap: '10px' }}>
              <Link href="/question-bank/forces-and-motion" className="card" style={{ padding: '12px 14px', backgroundColor: '#FAF9F6' }}>
                <strong style={{ display: 'block', fontSize: '14px', color: '#0E0E0E' }}>Unit 1: Forces &amp; Motion</strong>
                <span style={{ fontSize: '12.5px', color: '#0B6A85', fontWeight: 700 }}>53 Qs &bull; 461 marks</span>
              </Link>
              <Link href="/question-bank/electricity" className="card" style={{ padding: '12px 14px', backgroundColor: '#FAF9F6' }}>
                <strong style={{ display: 'block', fontSize: '14px', color: '#0E0E0E' }}>Unit 2: Electricity</strong>
                <span style={{ fontSize: '12.5px', color: '#0B6A85', fontWeight: 700 }}>48 Qs &bull; 450 marks</span>
              </Link>
              <Link href="/question-bank/energy-resources-and-transfers" className="card" style={{ padding: '12px 14px', backgroundColor: '#FAF9F6' }}>
                <strong style={{ display: 'block', fontSize: '14px', color: '#0E0E0E' }}>Unit 4: Energy Transfers</strong>
                <span style={{ fontSize: '12.5px', color: '#0B6A85', fontWeight: 700 }}>47 Qs &bull; 356 marks</span>
              </Link>
              <Link href="/question-bank/solids-liquids-and-gases" className="card" style={{ padding: '12px 14px', backgroundColor: '#FAF9F6' }}>
                <strong style={{ display: 'block', fontSize: '14px', color: '#0E0E0E' }}>Unit 5: Solids &amp; Gases</strong>
                <span style={{ fontSize: '12.5px', color: '#0B6A85', fontWeight: 700 }}>40 Qs &bull; 295 marks</span>
              </Link>
            </div>
          </div>

          <div style={{ marginTop: '48px', paddingTop: '32px', borderTop: '1px solid rgba(0, 0, 0, 0.08)' }}>
            <div className={styles.secEye}>O Level Physics Preparation FAQ</div>
            <h2 className={styles.secTitle} style={{ fontSize: '24px', marginBottom: '16px' }}>
              Frequently asked questions
            </h2>
            <div className="grid-3">
              {PREP_FAQS.map((faq) => (
                <div key={faq.q} className="card" style={{ borderTop: '3px solid #35C8EA' }}>
                  <h3 style={{ margin: '0 0 8px', fontSize: '15.5px', color: '#0E0E0E' }}>{faq.q}</h3>
                  <p style={{ margin: 0, fontSize: '13.5px', color: '#6B6963', lineHeight: 1.55 }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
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
              Reach out directly via WhatsApp (+974 66485526) or Email (info@acemylevels.com).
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
              href="mailto:info@acemylevels.com"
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
