'use client';

import Link from 'next/link';
import { useState, useEffect, useMemo } from 'react';
import { CheckCircle2, Circle, BookOpen, ChevronDown, ChevronUp, ArrowRight, Filter } from 'lucide-react';
import styles from './QuestionBankExplorer.module.css';

export default function QuestionBankExplorer({ unit, noteTopicMap = {} }) {
  const [activeSub, setActiveSub] = useState('ALL');
  const [specFilter, setSpecFilter] = useState('ALL');
  const [fullOnly, setFullOnly] = useState(false);
  const [showObjectives, setShowObjectives] = useState(true);
  const [completedIds, setCompletedIds] = useState({});

  const storageKey = `aml_qb_done_${unit.unitSlug}`;

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setCompletedIds(JSON.parse(saved));
    } catch {}

    try {
      const params = new URLSearchParams(window.location.search);
      const sub = params.get('sub');
      if (sub && unit.subtopics.some((s) => s.letter === sub.toUpperCase())) {
        setActiveSub(sub.toUpperCase());
      }
    } catch {}
  }, [storageKey, unit.subtopics]);

  function toggleCompleted(qId) {
    setCompletedIds((prev) => {
      const next = { ...prev, [qId]: !prev[qId] };
      if (!next[qId]) delete next[qId];
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {}
      return next;
    });
  }

  const allSpecCodes = useMemo(() => {
    const set = new Set();
    for (const st of unit.subtopics) {
      for (const q of st.questions) {
        for (const sp of q.specPoints) set.add(sp);
      }
    }
    return [...set].sort((a, b) => parseFloat(a) - parseFloat(b));
  }, [unit.subtopics]);

  const completedCount = Object.keys(completedIds).filter((k) => completedIds[k]).length;
  const pct = unit.totalQuestions ? Math.round((completedCount / unit.totalQuestions) * 100) : 0;

  const visibleSubtopics = useMemo(() => {
    return unit.subtopics
      .filter((st) => activeSub === 'ALL' || st.letter === activeSub)
      .map((st) => {
        const filteredQuestions = st.questions.filter((q) => {
          if (fullOnly && q.trimmed) return false;
          if (specFilter !== 'ALL' && !q.specPoints.includes(specFilter)) return false;
          return true;
        });
        return { ...st, filteredQuestions };
      })
      .filter((st) => st.filteredQuestions.length > 0);
  }, [unit.subtopics, activeSub, specFilter, fullOnly]);

  return (
    <div>
      {/* Filter & Progress Controls */}
      <div className={styles.controlsCard}>
        <div className={styles.subTabs} role="tablist" aria-label="Filter by sub-topic">
          <button
            type="button"
            onClick={() => setActiveSub('ALL')}
            className={`${styles.subTab} ${activeSub === 'ALL' ? styles.subTabActive : ''}`}
          >
            All Sub-topics ({unit.totalQuestions})
          </button>
          {unit.subtopics.map((st) => (
            <button
              key={st.letter}
              type="button"
              onClick={() => setActiveSub(st.letter)}
              className={`${styles.subTab} ${activeSub === st.letter ? styles.subTabActive : ''}`}
            >
              {st.letter}. {st.title} ({st.questions.length})
            </button>
          ))}
        </div>

        <div className={styles.filterRow}>
          <div className={styles.filterGroup}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '12.5px', fontWeight: 700, color: '#6B6963' }}>
              <Filter size={14} /> Filter:
            </span>
            <select
              value={specFilter}
              onChange={(e) => setSpecFilter(e.target.value)}
              className={styles.selectInput}
              aria-label="Filter by syllabus spec code"
            >
              <option value="ALL">All Spec Points ({allSpecCodes.length})</option>
              {allSpecCodes.map((code) => (
                <option key={code} value={code}>Spec {code}</option>
              ))}
            </select>

            <label className={styles.checkLabel}>
              <input
                type="checkbox"
                checked={fullOnly}
                onChange={(e) => setFullOnly(e.target.checked)}
              />
              Full questions only
            </label>
          </div>

          <div className={styles.progressWrap}>
            <span>Completed: {completedCount}/{unit.totalQuestions}</span>
            <div className={styles.progressTrack} aria-hidden="true">
              <div className={styles.progressFill} style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Sub-topic Sections */}
      {visibleSubtopics.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <p style={{ margin: '0 0 12px', color: '#6B6963' }}>No questions match the selected filter combination.</p>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setActiveSub('ALL');
              setSpecFilter('ALL');
              setFullOnly(false);
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        visibleSubtopics.map((st) => (
          <section key={st.letter} id={`sub-${st.letter}`} className={styles.subtopicSection}>
            <div className={styles.subtopicHeader}>
              <div className={styles.subtopicTop}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span className={styles.letterBadge}>{st.letter}</span>
                  <div>
                    <h2 style={{ margin: 0, fontSize: '1.35rem', color: '#FFFFFF' }}>{st.title}</h2>
                    <div style={{ fontSize: '12.5px', color: '#35C8EA', fontWeight: 700, marginTop: '2px' }}>
                      {st.specSummary} &bull; {st.questions.length} questions &bull; {st.totalMarks} marks
                    </div>
                  </div>
                </div>
              </div>

              {st.seoNote && <p className={styles.subtopicSeoLine}>{st.seoNote}</p>}

              <div className={styles.subtopicLinks}>
                {(st.noteSlugs || []).map((slug) => {
                  const topicInfo = noteTopicMap[slug];
                  return (
                    <Link key={slug} href={`/o-level/physics/${slug}`} className={styles.noteLinkPill}>
                      <BookOpen size={13} />
                      Notes: {topicInfo ? topicInfo.title : slug}
                      <ArrowRight size={12} />
                    </Link>
                  );
                })}
                {(st.keyFormulas || []).map((eq) => (
                  <span key={eq} className={styles.formulaPill}>{eq}</span>
                ))}
              </div>
            </div>

            {st.objectives?.length > 0 && (
              <div className={styles.objectivesBox}>
                <button
                  type="button"
                  onClick={() => setShowObjectives((p) => !p)}
                  className={styles.objectivesBtn}
                >
                  <span>Syllabus Learning Objectives Covered ({st.objectives.length})</span>
                  {showObjectives ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {showObjectives && (
                  <ul className={styles.objectivesList}>
                    {st.objectives.map((obj) => (
                      <li key={obj.code} className={styles.objectiveItem}>
                        <span className={styles.objectiveCode}>{obj.code}</span>
                        <span>{obj.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className={styles.questionsStack}>
              {st.filteredQuestions.map((q) => {
                const isDone = Boolean(completedIds[q.id]);
                return (
                  <article
                    key={q.id}
                    id={`q-${q.id}`}
                    className={`${styles.questionCard} ${isDone ? styles.questionCardDone : ''}`}
                  >
                    <header className={styles.qHeader}>
                      <div className={styles.qHeaderLeft}>
                        <span className={styles.qNumBadge}>
                          {q.subtopicLetter}{q.indexInSubtopic} &middot; {q.label}
                        </span>
                        {q.specPoints.map((sp) => (
                          <span key={sp} className={styles.specChip}>Spec {sp}</span>
                        ))}
                        {q.sourceRef && (
                          <span className={styles.sourceChip}>{q.sourceRef}</span>
                        )}
                        {q.trimmedNote && (
                          <span className={styles.trimChip}>{q.trimmedNote}</span>
                        )}
                      </div>

                      <div className={styles.qHeaderRight}>
                        <span className={styles.marksPill}>
                          {q.marks} {q.marks === 1 ? 'mark' : 'marks'}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleCompleted(q.id)}
                          className={`${styles.doneBtn} ${isDone ? styles.doneBtnActive : ''}`}
                          aria-pressed={isDone}
                        >
                          {isDone ? <CheckCircle2 size={14} /> : <Circle size={14} />}
                          {isDone ? 'Solved' : 'Mark solved'}
                        </button>
                      </div>
                    </header>

                    <div className={styles.qBody}>
                      {q.images.map((img, idx) => (
                        <img
                          key={img.src}
                          src={img.src}
                          alt={`Unit ${unit.unitNumber} ${unit.title} — ${q.subtopicLetter}${q.indexInSubtopic} (${q.sourceRef || q.label}) ${q.specPoints.map((s) => `Spec ${s}`).join(', ')} — page ${idx + 1} (${q.marks} marks)`}
                          width={img.width}
                          height={img.height}
                          loading={q.indexInSubtopic <= 2 && st.letter === unit.subtopics[0].letter ? 'eager' : 'lazy'}
                          className={styles.qSheetImg}
                        />
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
