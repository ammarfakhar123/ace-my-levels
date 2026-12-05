import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, FileText, Layers } from 'lucide-react';
import {
  getAllQuestionBankUnits,
  getQuestionBankStats,
  QUESTION_BANK_FAQS,
} from '@/lib/content/question-bank';
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  buildFaqSchema,
} from '@/lib/seo/metadata';

export const dynamic = 'force-static';

export const metadata = buildPageMetadata({
  title: 'Physics Topic Question Bank (Units 1, 2, 4 & 5) — 188 Sorted Exam Questions',
  description:
    'Practice 188 sorted Edexcel IGCSE (4WPH1) and O Level Physics past-paper questions organized unit-wise and sub-topic-wise across Forces & Motion, Electricity, Energy Transfers, and Solids, Liquids & Gases.',
  path: '/question-bank',
  keywords: [
    'IGCSE Physics topic question bank',
    '4WPH1 Physics topical questions',
    'O Level Physics Forces and Motion questions',
    'Electricity topical exam questions',
    'Energy transfers and Density past paper questions',
  ],
});

export default function QuestionBankHubPage() {
  const units = getAllQuestionBankUnits();
  const stats = getQuestionBankStats();
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Topic Question Bank', href: '/question-bank' },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(QUESTION_BANK_FAQS)) }}
      />

      {/* Cyan Breadcrumb Bar */}
      <div style={{ backgroundColor: '#35C8EA', color: '#FFFFFF', padding: '10px 0', fontSize: '13.5px', fontWeight: 700 }}>
        <div className="container">
          <Link href="/" style={{ color: '#FFFFFF' }}>Home</Link> &gt; <span>Topic Question Bank</span>
        </div>
      </div>

      {/* Hero Section */}
      <section style={{ backgroundColor: '#FAF9F6', borderBottom: '1px solid rgba(0,0,0,0.08)', padding: '38px 0' }}>
        <div className="container">
          <div style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.08em', color: '#0B6A85', marginBottom: '6px' }}>
            PEARSON EDEXCEL IGCSE PHYSICS (4WPH1) &bull; CAMBRIDGE O LEVEL (5054) ALIGNED
          </div>
          <h1 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.4rem)', margin: '0 0 0.6rem', color: '#0E0E0E' }}>
            O Level &amp; IGCSE Physics Topic Question Bank
          </h1>
          <p style={{ color: '#3D3B37', margin: '0 0 1.25rem', maxWidth: '780px', lineHeight: 1.6 }}>
            Work through {stats.totalQuestions} structured exam questions ({stats.totalMarks.toLocaleString()} total marks) extracted directly from unit booklets and organized sub-topic by sub-topic alongside syllabus learning objectives and AceMyLevels lecture notes.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <span className="badge" style={{ backgroundColor: '#0E0E0E', color: '#FFD12E', padding: '6px 12px' }}>
              {stats.unitCount} Physics Units
            </span>
            <span className="badge" style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.12)', padding: '6px 12px' }}>
              {stats.subtopicCount} Sub-topic Booklets
            </span>
            <span className="badge" style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.12)', padding: '6px 12px' }}>
              {stats.totalQuestions} Exam Questions
            </span>
            <span className="badge" style={{ backgroundColor: '#E7F7FC', color: '#0B6A85', padding: '6px 12px' }}>
              {stats.totalMarks.toLocaleString()} Total Marks
            </span>
          </div>
        </div>
      </section>

      <div className="container" style={{ padding: '2rem 1rem 4rem' }}>
        {/* Units Grid */}
        <div className="grid-2" style={{ gap: '1.5rem', marginBottom: '3rem' }}>
          {units.map((u) => (
            <section
              key={u.unitSlug}
              className="card"
              style={{
                borderTop: '5px solid #35C8EA',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                  <span className="badge" style={{ backgroundColor: '#0E0E0E', color: '#FFD12E' }}>
                    {u.shortTitle}
                  </span>
                  <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#0B6A85' }}>
                    {u.totalQuestions} Qs &bull; {u.totalMarks} marks
                  </span>
                </div>

                <h2 style={{ fontSize: '1.35rem', margin: '0 0 6px', color: '#0E0E0E' }}>
                  {u.title}
                </h2>
                <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#6B6963', marginBottom: '10px' }}>
                  {u.specCode}
                </div>
                <p style={{ fontSize: '0.92rem', color: '#3D3B37', lineHeight: 1.55, margin: '0 0 14px' }}>
                  {u.seoSummary}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {u.subtopics.map((st) => (
                    <Link
                      key={st.letter}
                      href={`/question-bank/${u.unitSlug}?sub=${st.letter}`}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '8px 11px',
                        borderRadius: '9px',
                        backgroundColor: '#FAF9F6',
                        border: '1px solid rgba(0,0,0,0.08)',
                        fontSize: '13px',
                        color: '#0E0E0E',
                      }}
                    >
                      <span>
                        <strong style={{ color: '#0B6A85' }}>{st.letter}.</strong> {st.title}
                      </span>
                      <span style={{ fontSize: '12px', color: '#6B6963', fontWeight: 700, whiteSpace: 'nowrap', marginLeft: '8px' }}>
                        {st.questions.length} Qs &middot; {st.totalMarks}m
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', paddingTop: '6px' }}>
                <Link href={`/question-bank/${u.unitSlug}`} className="btn btn-primary" style={{ flex: 1 }}>
                  Open Unit {u.unitNumber} Questions <ArrowRight size={15} />
                </Link>
                <Link href={`/o-level/physics#${u.chapterSlug}`} className="btn btn-outline">
                  <BookOpen size={15} /> Lecture Notes
                </Link>
              </div>
            </section>
          ))}
        </div>

        {/* Concise SEO Study Guide Section */}
        <section
          className="card"
          style={{
            backgroundColor: '#FAF9F6',
            borderLeft: '5px solid #FFD12E',
            marginBottom: '2.5rem',
          }}
        >
          <div style={{ fontSize: '12px', fontWeight: 800, color: '#0B6A85', letterSpacing: '0.06em', marginBottom: '4px' }}>
            SPECIFICATION-TAGGED REVISION
          </div>
          <h2 style={{ fontSize: '1.35rem', margin: '0 0 0.75rem', color: '#0E0E0E' }}>
            Focused Exam Practice Across Forces, Electricity, Energy &amp; Matter
          </h2>
          <p style={{ margin: '0 0 0.75rem', fontSize: '0.94rem', color: '#3D3B37', lineHeight: 1.65 }}>
            Instead of searching through mixed past papers, this topic question bank groups real Edexcel International GCSE Modular Physics (4WPH1) and Cambridge O Level (5054) compatible questions directly under their syllabus sub-topics. Each booklet lists the exact specification statements tested — from kinematics graphs, Newton’s laws, and moments to domestic mains safety, I-V characteristics, Sankey efficiency, specific heat capacity, and hydrostatic pressure.
          </p>
          <div className="grid-3" style={{ gap: '1rem', marginTop: '1rem' }}>
            <div style={{ background: '#FFFFFF', padding: '12px 14px', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.08)' }}>
              <strong style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13.5px', marginBottom: '4px' }}>
                <Layers size={15} color="#0B6A85" /> Filter by Spec Code
              </strong>
              <p style={{ margin: 0, fontSize: '12.5px', color: '#6B6963', lineHeight: 1.5 }}>
                Pinpoint exact syllabus codes like 1.17 (F = ma) or 2.13 (V = IR) and track completed questions per unit.
              </p>
            </div>
            <div style={{ background: '#FFFFFF', padding: '12px 14px', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.08)' }}>
              <strong style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13.5px', marginBottom: '4px' }}>
                <FileText size={15} color="#B45309" /> Clear Trimmed Labels
              </strong>
              <p style={{ margin: 0, fontSize: '12.5px', color: '#6B6963', lineHeight: 1.5 }}>
                Multi-topic paper questions keep only matching parts with original part labels and exact mark allocations.
              </p>
            </div>
            <div style={{ background: '#FFFFFF', padding: '12px 14px', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.08)' }}>
              <strong style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13.5px', marginBottom: '4px' }}>
                <CheckCircle2 size={15} color="#1F7A4D" /> Paired With Lecture Notes
              </strong>
              <p style={{ margin: 0, fontSize: '12.5px', color: '#6B6963', lineHeight: 1.5 }}>
                Every sub-topic links straight back to concise definitions, worked numericals, and our 30-formula KaTeX sheet.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 style={{ fontSize: '1.35rem', margin: '0 0 1rem', color: '#0E0E0E' }}>
            Question Bank Frequently Asked Questions
          </h2>
          <div className="grid-3">
            {QUESTION_BANK_FAQS.map((item) => (
              <div key={item.q} className="card" style={{ borderTop: '3px solid #35C8EA' }}>
                <h3 style={{ margin: '0 0 8px', fontSize: '1rem', color: '#0E0E0E' }}>{item.q}</h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: '#6B6963', lineHeight: 1.55 }}>{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
