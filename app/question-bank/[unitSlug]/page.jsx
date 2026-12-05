import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, Calculator, Layers } from 'lucide-react';
import { getAllQuestionBankUnits, getQuestionBankUnit } from '@/lib/content/question-bank';
import { getSubjectBySlug } from '@/lib/database/queries';
import {
  buildPageMetadata,
  buildBreadcrumbSchema,
  buildLearningResourceSchema,
  buildFaqSchema,
} from '@/lib/seo/metadata';
import { getQuestionBankUnitSeo } from '@/lib/seo/topic-seo';
import QuestionBankExplorer from '@/components/question-bank/QuestionBankExplorer';
import styles from '@/app/o-level/[subjectSlug]/[topicSlug]/TopicPage.module.css';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return getAllQuestionBankUnits().map((u) => ({ unitSlug: u.unitSlug }));
}

export async function generateMetadata({ params }) {
  const { unitSlug } = await params;
  const unit = getQuestionBankUnit(unitSlug);
  if (!unit) return {};
  return buildPageMetadata({
    title: `Unit ${unit.unitNumber}: ${unit.title} Question Bank (${unit.totalQuestions} Qs)`,
    description: unit.seoSummary,
    path: `/question-bank/${unit.unitSlug}`,
    keywords: [
      `IGCSE Physics ${unit.title} questions`,
      `4WPH1 Unit ${unit.unitNumber} question bank`,
      `${unit.title} past paper questions marks`,
      ...unit.subtopics.map((s) => `${s.title} exam questions`),
    ],
  });
}

export default async function QuestionBankUnitPage({ params }) {
  const { unitSlug } = await params;
  const allUnits = getAllQuestionBankUnits();
  const currentIdx = allUnits.findIndex((u) => u.unitSlug === unitSlug);
  if (currentIdx === -1) notFound();

  const unit = allUnits[currentIdx];
  const unitSeo = getQuestionBankUnitSeo(unit.unitSlug);
  const prevUnit = currentIdx > 0 ? allUnits[currentIdx - 1] : null;
  const nextUnit = currentIdx < allUnits.length - 1 ? allUnits[currentIdx + 1] : null;

  const subject = await getSubjectBySlug('physics');
  const noteTopicMap = {};
  for (const ch of subject?.chapters || []) {
    for (const t of ch.topics || []) {
      noteTopicMap[t.slug] = { title: t.title, topicNumber: t.topic_number };
    }
  }

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Topic Question Bank', href: '/question-bank' },
    { label: `Unit ${unit.unitNumber}: ${unit.title}`, href: `/question-bank/${unit.unitSlug}` },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbSchema(breadcrumbs)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildLearningResourceSchema({
              title: `Unit ${unit.unitNumber}: ${unit.title} Topic Question Bank`,
              description: unit.seoSummary,
              path: `/question-bank/${unit.unitSlug}`,
              subject: `O Level & IGCSE Physics — ${unit.title}`,
            })
          ),
        }}
      />

      {/* Cyan Top Breadcrumb Bar */}
      <div className={styles.breadcrumbBar}>
        <div className="container">
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span>&gt;</span>
            <Link href="/question-bank">Question Bank</Link>
            <span>&gt;</span>
            <span>Unit {unit.unitNumber}: {unit.title}</span>
          </nav>
        </div>
      </div>

      <div className={styles.layout}>
        {/* Left Sticky Sidebar */}
        <aside className={styles.sidebar} aria-label="Question Bank Unit Navigation">
          <div className={styles.sideBox}>
            <div className={styles.sideHeader}>Question Bank Units</div>
            <div className={styles.sideScroll}>
              {allUnits.map((u) => {
                const isCurrent = u.unitSlug === unit.unitSlug;
                return (
                  <div key={u.unitSlug} className={styles.sideChapter}>
                    <div className={styles.sideChTitle}>
                      <Link
                        href={`/question-bank/${u.unitSlug}`}
                        style={{ color: isCurrent ? '#35C8EA' : 'inherit' }}
                      >
                        {u.shortTitle} ({u.totalQuestions})
                      </Link>
                    </div>
                    <ul className={styles.sideTopicList}>
                      {u.subtopics.map((st) => (
                        <li key={st.letter}>
                          <Link
                            href={isCurrent ? `#sub-${st.letter}` : `/question-bank/${u.unitSlug}?sub=${st.letter}`}
                            className={`${styles.sideTopicLink} ${isCurrent ? styles.activeTopic : ''}`}
                          >
                            {st.letter}. {st.title} ({st.questions.length})
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}

              <div className={styles.sideChapter}>
                <div className={styles.sideChTitle}>Revision Links</div>
                <ul className={styles.sideTopicList}>
                  <li>
                    <Link href={`/o-level/physics#${unit.chapterSlug}`} className={styles.sideTopicLink}>
                      Chapter {unit.chapterNumber} Lecture Notes
                    </Link>
                  </li>
                  <li>
                    <Link href="/formulas" className={styles.sideTopicLink}>
                      Complete Formula Sheet
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Question Bank Content */}
        <main className={styles.main}>
          <header className="card" style={{ marginBottom: '1.25rem', borderLeft: '5px solid #35C8EA' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '0.55rem' }}>
              <span className="badge" style={{ backgroundColor: '#0E0E0E', color: '#FFD12E' }}>
                {unit.shortTitle}
              </span>
              <span className="badge badge-accent">
                <Layers size={12} /> {unit.totalQuestions} Questions &bull; {unit.totalMarks} Marks
              </span>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0B6A85', marginLeft: 'auto' }}>
                {unit.specCode}
              </span>
            </div>

            <h1 style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.05rem)', margin: '0 0 0.45rem', color: '#0E0E0E' }}>
              {unit.title} — Topic Question Bank
            </h1>
            <p style={{ color: '#3D3B37', margin: '0 0 0.9rem', lineHeight: 1.6 }}>
              {unit.seoSummary}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <Link href={`/o-level/physics#${unit.chapterSlug}`} className="btn btn-outline" style={{ padding: '7px 14px', fontSize: '13px' }}>
                <BookOpen size={14} /> Read Chapter {unit.chapterNumber} Notes
              </Link>
              <Link href="/formulas" className="btn btn-outline" style={{ padding: '7px 14px', fontSize: '13px' }}>
                <Calculator size={14} /> Open Formula Sheet
              </Link>
            </div>
          </header>

          <QuestionBankExplorer unit={unit} noteTopicMap={noteTopicMap} />

          {/* Prev / Next Unit Navigation */}
          <nav aria-label="Unit pagination" style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginTop: '1.75rem', flexWrap: 'wrap' }}>
            {prevUnit ? (
              <Link href={`/question-bank/${prevUnit.unitSlug}`} className="btn btn-outline">
                <ArrowLeft size={16} /> {prevUnit.shortTitle}
              </Link>
            ) : (
              <Link href="/question-bank" className="btn btn-outline">
                <ArrowLeft size={16} /> All Question Bank Units
              </Link>
            )}

            {nextUnit ? (
              <Link href={`/question-bank/${nextUnit.unitSlug}`} className="btn btn-navy">
                {nextUnit.shortTitle} <ArrowRight size={16} />
              </Link>
            ) : (
              <Link href="/o-level/physics" className="btn btn-primary">
                Review All 18 Lecture Packs <ArrowRight size={16} />
              </Link>
            )}
          </nav>

          {unitSeo && (
            <section
              aria-label="Unit exam technique and FAQs"
              className="card"
              style={{
                marginTop: '1.75rem',
                backgroundColor: '#FAF9F6',
                borderTop: '3px solid #35C8EA',
              }}
            >
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(unitSeo.faqs)) }}
              />
              <div style={{ fontSize: '11.5px', fontWeight: 800, letterSpacing: '0.07em', color: '#0B6A85', marginBottom: '4px' }}>
                EXAMINER CHECKLIST &bull; {unit.specCode}
              </div>
              <h2 style={{ fontSize: '1.15rem', margin: '0 0 0.5rem', color: '#0E0E0E' }}>
                {unitSeo.heading}
              </h2>
              <p style={{ margin: '0 0 1rem', fontSize: '0.91rem', color: '#3D3B37', lineHeight: 1.65 }}>
                {unitSeo.tips}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                {unitSeo.faqs.map((faq) => (
                  <div
                    key={faq.q}
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid rgba(0, 0, 0, 0.08)',
                      borderRadius: '10px',
                      padding: '12px 14px',
                    }}
                  >
                    <h3 style={{ margin: '0 0 5px', fontSize: '0.94rem', color: '#0E0E0E' }}>{faq.q}</h3>
                    <p style={{ margin: 0, fontSize: '0.85rem', color: '#6B6963', lineHeight: 1.55 }}>{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
