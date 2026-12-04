'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import styles from './SpecCarousel.module.css';

export default function SpecCarousel({ items = [] }) {
  const trackRef = useRef(null);
  const tweenRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !trackRef.current) return undefined;

    const ctx = gsap.context(() => {
      tweenRef.current = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 78,
        repeat: -1,
        ease: 'none',
      });
    });

    return () => ctx.revert();
  }, []);

  const pauseCarousel = () => {
    tweenRef.current?.pause();
  };

  const resumeCarousel = () => {
    tweenRef.current?.resume();
  };

  const doubled = [...items, ...items];

  return (
    <div
      className={styles.viewport}
      onMouseEnter={pauseCarousel}
      onMouseLeave={resumeCarousel}
      onFocus={pauseCarousel}
      onBlur={resumeCarousel}
    >
      <div ref={trackRef} className={styles.track}>
        {doubled.map((u, idx) => (
          <Link
            key={`${u.title}-${idx}`}
            href={u.href}
            className={styles.card}
            style={{ borderLeftColor: u.border }}
            tabIndex={idx >= items.length ? -1 : undefined}
            aria-hidden={idx >= items.length ? 'true' : undefined}
          >
            <span className={styles.monogram} style={{ backgroundColor: u.bg, color: u.fg }}>
              {u.code}
            </span>
            <div className={styles.textWrap}>
              <div className={styles.cardTitle}>{u.title}</div>
              <div className={styles.cardSub}>{u.sub}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
