import Link from 'next/link';
import { getSubjectBySlug } from '@/lib/database/queries';
import { buildPageMetadata, buildBreadcrumbSchema } from '@/lib/seo/metadata';
import { ArrowRight, BookOpen, Calculator, CheckCircle2, FlaskConical } from 'lucide-react';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'O Level & IGCSE Physics Exam Preparation — Topical MCQs, Formulas & ATP Guides',
  description:
    'Prepare for Cambridge O Level Physics (5054) and Edexcel IGCSE (4PH1) Papers 1, 2, and ATP Paper 4 using our 5 chapters, 18 lecture packs, 30 formulas, and interactive MCQs.',
  path: '/past-papers',
  keywords: ['O Level Physics Paper 1 MCQs', 'O Level Physics Paper 2 theory', 'O Level Physics ATP Paper 4'],
});

const EXAM_PAPERS = [
  {
    code: 'Paper 1 · MCQs',
    title: 'Multiple Choice Practice (Topics 1–19)',
    desc: 'Instant-marked topical questions across Forces & Motion, Electricity, Waves, Energy, and Solids/Liquids/Gases with examiner explanations.',
    href: '/#practice-tests',
    cta: 'Start Topical MCQs',
    accent: '#35C8EA',
  },
  {
    code: 'Paper 2 · Theory & Numericals',
    title: 'Definitions, Laws & Worked Numericals',
    desc: 'Revise exact command-word definitions, 30 KaTeX equations with unit conversions, and step-by-step worked calculations from every lecture pack.',
    href: '/formulas',
    cta: 'Open 30-Formula Sheet',
    accent: '#FFD12E',
  },
  {
    code: 'Paper 4 · ATP Practicals',
    title: 'Alternative to Practical Investigations',
    desc: 'Master independent/dependent/control variables, hooke’s law & density setups, light refraction pins, error sources, and safety steps.',
    href: '/o-level/physics/units-movement-and-position#practicals',
    cta: 'View ATP Practicals',
    accent: '#1F7A4D',
  },
];

export default async function ExamPrepPage() {
  const subject = await getSubjectBySlug('physics');
  const chapters = subject?.chapters || [];
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Exam Preparation', href: '/past-papers' },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema(breadcrumbs)) }}
      />

      <div style={{ backgroundColor: '#35C8EA', color: '#FFFFFF', padding: '10px 0', fontSize: '13.5px', fontWeight: 700 }}>
        <div className="container">
          <Link href="/" style={{ color: '#FFFFFF' }}>Home</Link> &gt; <span>O Level Physics Exam Prep</span>
        </div>
      </div>

      <section style={{ backgroundColor: '#FAF9F6', borderBottom: '1px solid rgba(0,0,0,0.08)', padding: '38px 0' }}>
        <div className="container">
          <div style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.08em', color: '#0B6A85', marginBottom: '6px' }}>
            CAMBRIDGE O LEVEL (5054) &middot; EDEXCEL IGCSE (4PH1)
          </div>
          <h1 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)', margin: '0 0 0.5rem', color: '#0E0E0E' }}>
            O Level &amp; IGCSE Physics Exam Preparation Hub
          </h1>
          <p style={{ color: '#3D3B37', margin: 0, maxWidth: '760px' }}>
            Focus your revision around high-yield exam skills from our 18 lecture packs — MCQs, structured numerical working, and ATP practical methodology.
          </p>
        </div>
      </section>

      <div className="container" style={{ padding: '2rem 1rem 4rem' }}>
        <div
          className="card"
          style={{
            backgroundColor: '#F2FBFE',
            border: '1.5px solid #35C8EA',
            borderLeft: '6px solid #35C8EA',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '14px',
            marginBottom: '2rem',
          }}
        >
          <div>
            <span className="badge" style={{ backgroundColor: '#0E0E0E', color: '#FFD12E', marginBottom: '6px' }}>
              NEW &bull; 188 SORTED EXAM QUESTIONS
            </span>
            <h2 style={{ margin: '4px 0 4px', fontSize: '1.25rem', color: '#0E0E0E' }}>
              Unit-by-Unit Physics Topic Question Bank (Units 1, 2, 4 &amp; 5)
            </h2>
            <p style={{ margin: 0, fontSize: '0.92rem', color: '#3D3B37', maxWidth: '720px' }}>
              Filter real Edexcel IGCSE (4WPH1) &amp; O Level compatible exam questions by sub-topic and specification code with exact mark totals and matching lecture note links.
            </p>
          </div>
          <Link href="/question-bank" className="btn btn-primary">
            Open Topic Question Bank <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid-3" style={{ marginBottom: '2.5rem' }}>
          {EXAM_PAPERS.map((p) => (
            <div key={p.code} className="card" style={{ borderTop: `4px solid ${p.accent}`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
              <div>
                <span className="badge" style={{ backgroundColor: '#F3F6F8', color: '#0E0E0E', marginBottom: '0.6rem' }}>
                  {p.code}
                </span>
                <h2 style={{ fontSize: '1.15rem', margin: '0.3rem 0 0.5rem', color: '#0E0E0E' }}>{p.title}</h2>
                <p style={{ fontSize: '0.92rem', color: '#6B6963', margin: 0 }}>{p.desc}</p>
              </div>
              <Link href={p.href} className="btn btn-primary" style={{ width: '100%' }}>
                {p.cta} <ArrowRight size={15} />
              </Link>
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: '1.35rem', margin: '0 0 1rem', color: '#0E0E0E' }}>
          Topical Practice by Chapter
        </h2>
        <div className="grid-2">
          {chapters.map((ch) => (
            <div key={ch.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span className="badge" style={{ backgroundColor: '#0E0E0E', color: '#FFD12E' }}>
                  Chapter {ch.chapter_number}
                </span>
                <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#0B6A85' }}>
                  {ch.topics?.length || 0} lecture packs
                </span>
              </div>
              <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.12rem', color: '#0E0E0E' }}>{ch.title}</h3>
              <p style={{ fontSize: '0.9rem', color: '#6B6963', margin: '0 0 0.85rem' }}>{ch.summary}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {(ch.topics || []).map((t) => (
                  <Link
                    key={t.id}
                    href={`/o-level/physics/${t.slug}#practice`}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      backgroundColor: '#FAF9F6',
                      border: '1px solid rgba(0,0,0,0.08)',
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      color: '#0E0E0E',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <CheckCircle2 size={14} color="#1F7A4D" /> {t.topic_number}: {t.title}
                    </span>
                    <span style={{ fontSize: '12px', color: '#0B6A85' }}>Notes &amp; Quiz →</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <Link href="/o-level/physics" className="btn btn-outline">
            <BookOpen size={16} /> Full Notes Shelf
          </Link>
          <Link href="/formulas" className="btn btn-outline">
            <Calculator size={16} /> All 30 Formulas
          </Link>
          <Link href="/o-level/physics/density-and-pressure#practicals" className="btn btn-outline">
            <FlaskConical size={16} /> Density &amp; Hooke&apos;s Law Practicals
          </Link>
        </div>
      </div>
    </div>
  );
}
