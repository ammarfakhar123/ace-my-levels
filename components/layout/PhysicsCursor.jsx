'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './PhysicsCursor.module.css';

export default function PhysicsCursor() {
  const ringRef = useRef(null);
  const orbitRef = useRef(null);
  const dotRef = useRef(null);
  const rippleRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return undefined;

    const ring = ringRef.current;
    const orbit = orbitRef.current;
    const dot = dotRef.current;
    const ripple = rippleRef.current;
    if (!ring || !orbit || !dot || !ripple) return undefined;

    gsap.set([ring, dot, ripple], { xPercent: -50, yPercent: -50, opacity: 0 });

    // Continuous electron orbit around the trailing cursor ring
    const orbitTween = gsap.to(orbit, {
      rotation: 360,
      duration: 2.4,
      repeat: -1,
      ease: 'none',
    });

    const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });

    let visible = false;

    const handleMove = (e) => {
      if (!visible) {
        visible = true;
        gsap.to([ring, dot], { opacity: 1, duration: 0.2 });
      }
      moveDotX(e.clientX);
      moveDotY(e.clientY);
      moveRingX(e.clientX);
      moveRingY(e.clientY);
    };

    const handleLeave = () => {
      visible = false;
      gsap.to([ring, dot], { opacity: 0, duration: 0.2 });
    };

    const handleOver = (e) => {
      const target = e.target?.closest?.('a, button, [role="button"], summary, input');
      if (target) {
        gsap.to(ring, {
          scale: 1.55,
          borderColor: '#FFD12E',
          backgroundColor: 'rgba(255, 209, 46, 0.1)',
          duration: 0.22,
          ease: 'power2.out',
        });
        gsap.to(dot, { scale: 1.35, duration: 0.2 });
      }
    };

    const handleOut = (e) => {
      const target = e.target?.closest?.('a, button, [role="button"], summary, input');
      if (target) {
        gsap.to(ring, {
          scale: 1,
          borderColor: '#35C8EA',
          backgroundColor: 'transparent',
          duration: 0.22,
          ease: 'power2.out',
        });
        gsap.to(dot, { scale: 1, duration: 0.2 });
      }
    };

    const handleDown = (e) => {
      gsap.killTweensOf(ripple);
      gsap.set(ripple, { x: e.clientX, y: e.clientY, scale: 0.4, opacity: 0.85 });
      gsap.to(ripple, {
        scale: 2.3,
        opacity: 0,
        duration: 0.48,
        ease: 'power2.out',
      });
      gsap.to(ring, { scale: 0.85, duration: 0.1, yoyo: true, repeat: 1 });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseover', handleOver);
    document.addEventListener('mouseout', handleOut);
    window.addEventListener('mousedown', handleDown);

    return () => {
      orbitTween.kill();
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
      window.removeEventListener('mousedown', handleDown);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className={styles.ring} aria-hidden="true">
        <div ref={orbitRef} className={styles.orbitArm}>
          <span className={styles.electron} />
        </div>
      </div>
      <div ref={dotRef} className={styles.dot} aria-hidden="true" />
      <div ref={rippleRef} className={styles.ripple} aria-hidden="true" />
    </>
  );
}
