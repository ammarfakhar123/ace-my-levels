import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, Clock, FileText, FlaskConical } from 'lucide-react';
import { getTopicFullContent, getSubjectBySlug, getAllPublishedTopicRoutes } from '@/lib/database/queries';
import { getQuestionBankLinksForTopic } from '@/lib/content/question-bank';
import { buildPageMetadata, buildBreadcrumbSchema, buildLearningResourceSchema, buildFaqSchema } from '@/lib/seo/metadata';
import { getTopicSeoContent } from '@/lib/seo/topic-seo';
import NoteRenderer from '@/components/notes/NoteRenderer';
import KatexFormula from '@/components/notes/KatexFormula';
import FlashcardDeck from '@/components/quizzes/FlashcardDeck';
import TopicQuiz from '@/components/quizzes/TopicQuiz';
import TopicStudyTools from '@/components/student/TopicStudyTools';
import styles from './TopicPage.module.css';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  const routes = await getAllPublishedTopicRoutes();
  return routes.map((r) => ({
    subjectSlug: r.subjectSlug,
    topicSlug: r.topicSlug,
  }));
}

export async function generateMetadata({ params }) {
  const { subjectSlug, topicSlug } = await params;
  const data = await getTopicFullContent(subjectSlug, topicSlug);
  if (!data) {
    return buildPageMetadata({ title: 'Topic Not Found', description: 'Topic not found', path: `/o-level/${subjectSlug}/${topicSlug}`, noIndex: true });
  }
  return buildPageMetadata({
    title: `${data.topic.title} — O Level ${data.subject.name} Notes`,
    description: data.topic.overview || `Revision notes, formulas, worked examples and quizzes for ${data.topic.title}.`,
    path: `/o-level/${subjectSlug}/${topicSlug}`,
    type: 'article',
  });
}

export default async function TopicDetailPage({ params }) {
  const { subjectSlug, topicSlug } = await params;
  const [data, fullSubject] = await Promise.all([
    getTopicFullContent(subjectSlug, topicSlug),
    getSubjectBySlug(subjectSlug),
  ]);

  if (!data) {
    notFound();
  }

  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: data.subject.name, href: `/o-level/${data.subject.slug}` },
    { label: data.chapter.title, href: `/o-level/${data.subject.slug}#${data.chapter.slug}` },
    { label: data.topic.title, href: `/o-level/${data.subject.slug}/${data.topic.slug}` },
  ];

  const primaryNote = data.notes[0];
  const chapters = fullSubject?.chapters || [];
  const topicSeo = getTopicSeoContent(data.topic.slug, data.topic.title);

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
              title: data.topic.title,
              description: data.topic.overview || '',
              path: `/o-level/${data.subject.slug}/${data.topic.slug}`,
              subject: data.subject.name,
            })
          ),
        }}
      />
      {topicSeo.faqs?.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(topicSeo.faqs)) }}
        />
      )}

      {/* MegaLecture Cyan Breadcrumb Bar */}
      <div style={{ backgroundColor: '#35C8EA', color: '#FFFFFF', padding: '10px 0', fontSize: '13.5px', fontWeight: 700, marginBottom: '1.5rem' }}>
        <div className="container">
          <Link href="/" style={{ color: '#FFFFFF' }}>Home</Link> &gt;{' '}
          <Link href={`/o-level/${data.subject.slug}`} style={{ color: '#FFFFFF' }}>
            O Level {data.subject.name}
          </Link>{' '}
          &gt; <span>{data.topic.title}</span>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: '3.5rem' }}>
        <div className={styles.layout}>
        {/* Left Topic Index Sidebar (MegaLecture / PhysicsWithTalha style) */}
        <aside className={styles.sidebar} aria-label="Chapter and Topic navigation">
          <div className={styles.sideBox}>
            <div className={styles.sideHeader}>{data.subject.name} Topics</div>
            <div className={styles.sideScroll}>
              {chapters.map((ch) => (
                <div key={ch.id} className={styles.sideChapter}>
                  <div className={styles.sideChTitle}>
                    Ch {ch.chapter_number}: {ch.title}
                  </div>
                  <ul className={styles.sideTopicList}>
                    {(ch.topics || []).map((t) => {
                      const active = t.slug === data.topic.slug;
                      return (
                        <li key={t.id}>
                          <Link
                            href={`/o-level/${data.subject.slug}/${t.slug}`}
                            className={`${styles.sideTopicLink} ${active ? styles.activeTopic : ''}`}
                          >
                            {t.topic_number}: {t.title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Lecture Sheet */}
        <article className={styles.main}>
          <header className="card" style={{ marginBottom: '1.25rem', borderLeft: '5px solid #35C8EA' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span className="badge">{data.topic.topic_number || 'Topic'}</span>
              <span className="badge badge-accent">
                <Clock size={12} /> {data.topic.estimated_read_minutes} min read
              </span>
              {primaryNote?.pdf_documents?.author_credit && (
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginLeft: 'auto' }}>
                  Prepared by {primaryNote.pdf_documents.author_credit}
                </span>
              )}
            </div>
            <h1 style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', margin: '0 0 0.4rem', color: '#0E0E0E' }}>
              {data.topic.title}
            </h1>
            {data.topic.overview && (
              <p style={{ color: 'var(--text-secondary)', margin: 0 }}>{data.topic.overview}</p>
            )}
          </header>

          <TopicStudyTools
            topicId={data.topic.id}
            topicSlug={data.topic.slug}
            topicTitle={data.topic.title}
            noteId={primaryNote?.id || null}
          />

          {/* Subtopics Syllabus Coverage */}
          {data.subtopics.length > 0 && (
            <section className="card" style={{ marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.05rem', margin: '0 0 0.6rem', display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#0E0E0E' }}>
                <BookOpen size={17} /> Specification Coverage
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {data.subtopics.map((st) => (
                  <span key={st.id} className="badge">
                    {st.spec_code ? `${st.spec_code}: ` : ''}{st.title}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Structured Lecture Notes */}
          <section className="card">
            {data.notes.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Notes for this topic are currently being prepared.</p>
            ) : (
              data.notes.map((note) => (
                <div key={note.id} id={note.slug}>
                  <NoteRenderer blocks={note.content_blocks} richHtml={note.rich_html} />
                </div>
              ))
            )}
          </section>

          {/* Key Formulas */}
          {data.formulas.length > 0 && (
            <section className="card" id="formulas" style={{ marginTop: '1.25rem' }}>
              <h2 style={{ fontSize: '1.25rem', margin: '0 0 0.85rem', color: '#0E0E0E', borderBottom: '2px solid #FFD12E', paddingBottom: '0.35rem' }}>
                Key Formulas
              </h2>
              <div className="grid-2">
                {data.formulas.map((f) => (
                  <div key={f.id} style={{ padding: '0.85rem', border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', backgroundColor: '#FAF9F6' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                      <strong>{f.title}</strong>
                      {f.units_note && <span className="badge">{f.units_note}</span>}
                    </div>
                    <KatexFormula latex={f.equation_latex} displayMode />
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Solved Numericals */}
          {data.numericals.length > 0 && (
            <section className="card" id="numericals" style={{ marginTop: '1.25rem' }}>
              <h2 style={{ fontSize: '1.25rem', margin: '0 0 0.85rem', color: '#0E0E0E', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <FileText size={19} /> Solved Numericals
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                {data.numericals.map((nm) => (
                  <div key={nm.id} style={{ padding: '0.9rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--example-bg)' }}>
                    <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.02rem' }}>{nm.title}</h3>
                    <p style={{ margin: '0 0 0.5rem' }}>{nm.problem_statement}</p>
                    {nm.formula_used && (
                      <p style={{ margin: '0 0 0.45rem', fontSize: '0.88rem', color: '#0B6A85' }}>
                        <strong>Formula:</strong> {nm.formula_used}
                      </p>
                    )}
                    <ol style={{ margin: '0 0 0.45rem', paddingLeft: '1.25rem' }}>
                      {(nm.solution_steps || []).map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ol>
                    <p style={{ margin: 0, fontWeight: 700 }}>Answer: {nm.final_answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Practicals */}
          {data.practicals.length > 0 && (
            <section className="card" id="practicals" style={{ marginTop: '1.25rem' }}>
              <h2 style={{ fontSize: '1.25rem', margin: '0 0 0.85rem', color: '#0E0E0E', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <FlaskConical size={19} /> Practical Investigations
              </h2>
              {data.practicals.map((pr) => (
                <div key={pr.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <h3 style={{ margin: 0, fontSize: '1.05rem' }}>{pr.title}</h3>
                  <p style={{ margin: 0 }}><strong>Aim:</strong> {pr.aim}</p>
                  {pr.apparatus?.length > 0 && (
                    <p style={{ margin: 0 }}><strong>Apparatus:</strong> {pr.apparatus.join(', ')}</p>
                  )}
                  {pr.method_steps?.length > 0 && (
                    <div>
                      <strong>Method:</strong>
                      <ol style={{ margin: '0.3rem 0 0', paddingLeft: '1.25rem' }}>
                        {pr.method_steps.map((s, i) => <li key={i}>{s}</li>)}
                      </ol>
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* Interactive Flashcards & Topic Quiz */}
          <FlashcardDeck flashcards={data.flashcards} />
          <TopicQuiz quiz={data.quizzes[0]} questions={data.questions} isAuthenticated={false} />

          {/* Matching Topic Question Bank Cross-Link */}
          {(() => {
            const qbLinks = getQuestionBankLinksForTopic(data.topic.slug);
            if (!qbLinks.length) return null;
            return (
              <section
                className="card"
                style={{
                  marginTop: '1.25rem',
                  backgroundColor: '#FAF9F6',
                  borderLeft: '5px solid #FFD12E',
                }}
              >
                <div style={{ fontSize: '12px', fontWeight: 800, color: '#0B6A85', letterSpacing: '0.06em', marginBottom: '4px' }}>
                  PRACTICE EXAM QUESTIONS
                </div>
                <h2 style={{ fontSize: '1.15rem', margin: '0 0 0.45rem', color: '#0E0E0E' }}>
                  Solve Topical Question Bank Papers for {data.topic.title}
                </h2>
                <p style={{ margin: '0 0 0.85rem', fontSize: '0.9rem', color: '#6B6963' }}>
                  Apply these definitions and equations directly to specification-tagged exam questions with original mark allocations.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  {qbLinks.map((qb) => (
                    <Link key={`${qb.unitSlug}-${qb.letter}`} href={qb.href} className="btn btn-primary" style={{ fontSize: '13.5px', padding: '8px 14px' }}>
                      Unit {qb.unitNumber} · {qb.letter}. {qb.subtopicTitle} ({qb.questionCount} Qs · {qb.totalMarks} marks) <ArrowRight size={14} />
                    </Link>
                  ))}
                </div>
              </section>
            );
          })()}

          {/* Prev / Next Topic Navigation */}
          <nav aria-label="Topic pagination" style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginTop: '1.75rem', flexWrap: 'wrap' }}>
            {data.prevTopic ? (
              <Link href={`/o-level/${data.subject.slug}/${data.prevTopic.slug}`} className="btn btn-outline">
                <ArrowLeft size={16} /> {data.prevTopic.title}
              </Link>
            ) : <span />}

            {data.nextTopic && (
              <Link href={`/o-level/${data.subject.slug}/${data.nextTopic.slug}`} className="btn btn-navy">
                {data.nextTopic.title} <ArrowRight size={16} />
              </Link>
            )}
          </nav>

          {/* Concise Distinct Topic Exam Guide & FAQ (SEO) */}
          <section
            aria-label="Exam revision guide and FAQs"
            className="card"
            style={{
              marginTop: '1.75rem',
              backgroundColor: '#FAF9F6',
              borderTop: '3px solid #35C8EA',
            }}
          >
            <div style={{ fontSize: '11.5px', fontWeight: 800, letterSpacing: '0.07em', color: '#0B6A85', marginBottom: '4px' }}>
              EXAM PREPARATION SUMMARY &bull; CAMBRIDGE 5054 &bull; EDEXCEL 4PH1
            </div>
            <h2 style={{ fontSize: '1.15rem', margin: '0 0 0.5rem', color: '#0E0E0E' }}>
              {topicSeo.heading}
            </h2>
            <p style={{ margin: '0 0 1rem', fontSize: '0.91rem', color: '#3D3B37', lineHeight: 1.65 }}>
              {topicSeo.intro}
            </p>

            {topicSeo.faqs?.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.85rem' }}>
                {topicSeo.faqs.map((faq) => (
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
            )}
          </section>
        </article>
        </div>
      </div>
    </div>
  );
}
