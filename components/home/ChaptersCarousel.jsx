'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import styles from './ChaptersCarousel.module.css';

export default function ChaptersCarousel({ chapters = [] }) {
  const [paused, setPaused] = useState(false);
  const trackRef = useRef(null);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const tweeningRef = useRef(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !trackRef.current || chapters.length === 0) return undefined;

    const track = trackRef.current;

    const tick = (_time, deltaTime) => {
      if (pausedRef.current || tweeningRef.current) return;
      const loopWidth = track.scrollWidth / 2;
      if (!loopWidth) return;

      const dt = Math.min(deltaTime || 16.67, 50);
      offsetRef.current -= 0.02 * dt;
      if (offsetRef.current <= -loopWidth) {
        offsetRef.current += loopWidth;
      }
      gsap.set(track, { x: offsetRef.current });
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
    };
  }, [chapters.length]);

  const stepCarousel = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const loopWidth = track.scrollWidth / 2;
    if (!loopWidth) return;

    const cardWidth = window.innerWidth <= 640 ? 296 : 366;
    let target = offsetRef.current + direction * cardWidth;

    const proxy = { x: offsetRef.current };
    tweeningRef.current = true;

    gsap.to(proxy, {
      x: target,
      duration: 0.48,
      ease: 'power2.out',
      onUpdate: () => {
        let wrapped = proxy.x;
        if (wrapped <= -loopWidth) wrapped += loopWidth;
        if (wrapped > 0) wrapped -= loopWidth;
        offsetRef.current = wrapped;
        gsap.set(track, { x: wrapped });
      },
      onComplete: () => {
        tweeningRef.current = false;
      },
    });
  };

  const doubled = [...chapters, ...chapters];

  return (
    <div className={styles.wrapper}>
      <div className={styles.controlsBar}>
        <span className={styles.hint}>Slow auto-scroll &middot; Hover any chapter to pause</span>
        <div className={styles.btnGroup}>
          <button
            type="button"
            onClick={() => stepCarousel(1)}
            className={styles.ctrlBtn}
            aria-label="Previous chapter"
          >
            <ChevronLeft size={17} />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className={styles.ctrlBtn}
            aria-label={paused ? 'Play chapter carousel' : 'Pause chapter carousel'}
            title={paused ? 'Play carousel' : 'Pause carousel'}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
          <button
            type="button"
            onClick={() => stepCarousel(-1)}
            className={styles.ctrlBtn}
            aria-label="Next chapter"
          >
            <ChevronRight size={17} />
          </button>
        </div>
      </div>

      <div
        className={styles.viewport}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = paused;
        }}
        onTouchStart={() => {
          pausedRef.current = true;
        }}
        onTouchEnd={() => {
          pausedRef.current = paused;
        }}
      >
        <div ref={trackRef} className={styles.track}>
          {doubled.map((ch, idx) => (
            <Link
              key={`${ch.id}-${idx}`}
              href={`/o-level/physics#${ch.slug}`}
              className={styles.card}
              tabIndex={idx >= chapters.length ? -1 : undefined}
              aria-hidden={idx >= chapters.length ? 'true' : undefined}
            >
              <div className={styles.cardTop}>
                <span className={styles.chapterCircle}>0{ch.chapter_number}</span>
                <span className={styles.topicCountPill}>{ch.topics?.length || 0} lecture topics</span>
              </div>
              <h3 className={styles.cardTitle}>{ch.title}</h3>
              <p className={styles.cardSummary}>{ch.summary}</p>
              <span className={styles.cardCta}>Open Chapter {ch.chapter_number} →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
