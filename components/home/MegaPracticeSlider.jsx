'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import styles from './MegaPracticeSlider.module.css';

export default function MegaPracticeSlider({ slides = [] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [chosenOpt, setChosenOpt] = useState({});

  if (!slides.length) return null;

  const slide = slides[activeIdx];
  const selectedId = chosenOpt[slide.id];
  const q = slide.question;

  const prev = () => setActiveIdx((i) => (i === 0 ? slides.length - 1 : i - 1));
  const next = () => setActiveIdx((i) => (i === slides.length - 1 ? 0 : i + 1));

  return (
    <section id="practice-tests" className={styles.section}>
      <div className="container">
        <div className={styles.topRow}>
          <div>
            <div className={styles.eye}>Free practice tests</div>
            <h2 className={styles.heading}>Test yourself by Physics chapter</h2>
          </div>
          <div className={styles.controls}>
            <button type="button" onClick={prev} className={styles.arrowBtn} aria-label="Previous chapter">
              <ChevronLeft size={18} />
            </button>
            <span className={styles.counter}>{activeIdx + 1} / {slides.length}</span>
            <button type="button" onClick={next} className={styles.arrowBtn} aria-label="Next chapter">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className={styles.tabs}>
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`${styles.tabBtn} ${idx === activeIdx ? styles.tabActive : ''}`}
            >
              {s.shortTitle}
            </button>
          ))}
        </div>

        {/* #171717 Split Card */}
        <div className={styles.splitCard}>
          <div className={styles.leftCol}>
            <div className={styles.cardEye}>{slide.eyebrow}</div>
            <h3 className={styles.cardTitle}>{slide.title}</h3>
            <p className={styles.cardDesc}>{slide.description}</p>

            <div className={styles.ctaRow}>
              <Link href={slide.topicHref} className="btn btn-primary">
                Read {slide.shortTitle} Notes <ArrowRight size={15} />
              </Link>
              <Link href={`${slide.topicHref}#practice`} className={styles.cyanOutlineBtn}>
                Full Topic Quiz
              </Link>
            </div>

            <div className={styles.pillRow}>
              <span className={styles.darkPill}>{slide.topicCount} lecture topics</span>
              <span className={styles.darkPill}>Instant marking</span>
              <span className={styles.darkPill}>Free &bull; No sign-up</span>
            </div>
          </div>

          {/* Interactive White MCQ Widget */}
          {q && (
            <div className={styles.mcqCard}>
              <div className={styles.mcqTop}>
                <span className={styles.mcqTag}>Sample MCQ &bull; {slide.shortTitle}</span>
                {selectedId && (
                  <button
                    type="button"
                    onClick={() => setChosenOpt((p) => ({ ...p, [slide.id]: null }))}
                    className={styles.resetBtn}
                  >
                    Reset
                  </button>
                )}
              </div>
              <p className={styles.mcqPrompt}>{q.prompt}</p>

              <div className={styles.optList}>
                {q.options.map((opt) => {
                  const isChosen = selectedId === opt.id;
                  let cls = styles.optBtn;
                  if (selectedId) {
                    if (opt.is_correct) cls = `${styles.optBtn} ${styles.optCorrect}`;
                    else if (isChosen && !opt.is_correct) cls = `${styles.optBtn} ${styles.optWrong}`;
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setChosenOpt((p) => ({ ...p, [slide.id]: opt.id }))}
                      className={cls}
                    >
                      <span><strong>{opt.option_label}.</strong> {opt.option_text}</span>
                      {selectedId && opt.is_correct && <CheckCircle2 size={16} color="#1F7A4D" />}
                      {selectedId && isChosen && !opt.is_correct && <XCircle size={16} color="#C8382C" />}
                    </button>
                  );
                })}
              </div>

              {selectedId && q.explanation && (
                <div className={styles.explainBox}>
                  <strong>Explanation:</strong> {q.explanation}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
