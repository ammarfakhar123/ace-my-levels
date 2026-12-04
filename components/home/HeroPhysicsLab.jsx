'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ArrowRight, ChevronRight, Pause, Play } from 'lucide-react';
import styles from './HeroPhysicsLab.module.css';

const MODES = [
  {
    id: 'pendulum',
    label: 'Pendulum',
    formula: 'T = 2π√(L/g)',
    rule: 'SHM · KE ↔ GPE conserved',
  },
  {
    id: 'wave',
    label: 'Wave',
    formula: 'v = f × λ',
    rule: 'Transverse · ⊥ oscillation',
  },
  {
    id: 'orbit',
    label: 'Orbit',
    formula: 'F = mv² / r',
    rule: 'Centripetal force toward center',
  },
];

export default function HeroPhysicsLab({ chapters = [] }) {
  const [mode, setMode] = useState('pendulum');
  const [playing, setPlaying] = useState(true);

  const wrapRef = useRef(null);
  const pendulumArmRef = useRef(null);
  const arcGlowRef = useRef(null);
  const wavePathRef = useRef(null);
  const waveDotsRef = useRef([]);
  const orbitRingRef = useRef(null);
  const pulseDotRef = useRef(null);
  const topPillRef = useRef(null);
  const bottomPillRef = useRef(null);
  const angleTextRef = useRef(null);

  // Subtle ambient GSAP float on the status pills
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (topPillRef.current) {
        gsap.to(topPillRef.current, {
          y: -6,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (bottomPillRef.current) {
        gsap.to(bottomPillRef.current, {
          y: 6,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (pulseDotRef.current) {
        gsap.to(pulseDotRef.current, {
          scale: 1.45,
          opacity: 0.45,
          duration: 0.95,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
        });
      }
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  // Main interactive GSAP Physics simulation timeline
  useEffect(() => {
    if (!playing) return undefined;

    const ctx = gsap.context(() => {
      if (mode === 'pendulum' && pendulumArmRef.current) {
        gsap.set(pendulumArmRef.current, {
          svgOrigin: '160 18',
          rotation: -28,
        });

        gsap.to(pendulumArmRef.current, {
          rotation: 28,
          duration: 1.35,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          onUpdate: () => {
            if (!angleTextRef.current || !pendulumArmRef.current) return;
            const rot = Number(gsap.getProperty(pendulumArmRef.current, 'rotation')) || 0;
            const kePct = Math.max(0, Math.min(100, Math.round((1 - Math.abs(rot) / 28) * 100)));
            angleTextRef.current.textContent = `θ = ${rot >= 0 ? '+' : ''}${rot.toFixed(0)}° · KE ${kePct}%`;
          },
        });

        if (arcGlowRef.current) {
          gsap.fromTo(
            arcGlowRef.current,
            { opacity: 0.3 },
            { opacity: 0.9, duration: 1.35, repeat: -1, yoyo: true, ease: 'sine.inOut' }
          );
        }
      }

      if (mode === 'wave') {
        const phase = { t: 0 };
        const renderWave = () => {
          const pts = [];
          const step = 8;
          for (let x = 16; x <= 304; x += step) {
            const y = 78 + Math.sin((x - 16) * 0.045 - phase.t) * 28;
            pts.push(`${x === 16 ? 'M' : 'L'}${x},${y.toFixed(1)}`);
          }
          if (wavePathRef.current) {
            wavePathRef.current.setAttribute('d', pts.join(' '));
          }
          waveDotsRef.current.forEach((dot, idx) => {
            if (!dot) return;
            const x = 44 + idx * 46;
            const y = 78 + Math.sin((x - 16) * 0.045 - phase.t) * 28;
            dot.setAttribute('cy', y.toFixed(1));
          });
          if (angleTextRef.current) {
            const fPhase = ((phase.t / (Math.PI * 2)) % 1).toFixed(2);
            angleTextRef.current.textContent = `λ = 140px · φ = ${fPhase}T`;
          }
        };

        renderWave();
        gsap.to(phase, {
          t: Math.PI * 2,
          duration: 1.8,
          repeat: -1,
          ease: 'none',
          onUpdate: renderWave,
        });
      }

      if (mode === 'orbit' && orbitRingRef.current) {
        gsap.set(orbitRingRef.current, { svgOrigin: '160 78', rotation: 0 });
        gsap.to(orbitRingRef.current, {
          rotation: 360,
          duration: 3.2,
          repeat: -1,
          ease: 'none',
          onUpdate: () => {
            if (!angleTextRef.current || !orbitRingRef.current) return;
            const deg = Math.round(Number(gsap.getProperty(orbitRingRef.current, 'rotation')) || 0) % 360;
            angleTextRef.current.textContent = `ω = 1.96 rad/s · ${deg}°`;
          },
        });
      }
    }, wrapRef);

    return () => ctx.revert();
  }, [mode, playing]);

  const activeMode = MODES.find((m) => m.id === mode) || MODES[0];

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <div ref={topPillRef} className={styles.floatTopRight}>
        <span ref={pulseDotRef} className={styles.pulseDot} /> GSAP Physics Live
      </div>

      <div className={styles.tiltedCard}>
        {/* Header with AceMyLevels crest */}
        <div className={styles.tiltedTop}>
          <div className={styles.badgeMask}>
            <Image
              src="/logo/acemylevels-icon.jpg"
              alt="AceMyLevels O Level Physics"
              width={60}
              height={60}
              className={styles.badgeImg}
              priority
            />
          </div>
          <div style={{ flex: 1 }}>
            <div className={styles.cardEyebrow}>LECTURE PACKS 1–19 · LIVE SIMULATION</div>
            <div className={styles.cardHeading}>O Level &amp; IGCSE Physics</div>
          </div>
          <button
            type="button"
            onClick={() => setPlaying((prev) => !prev)}
            className={styles.playBtn}
            aria-label={playing ? 'Pause simulation' : 'Play simulation'}
            title={playing ? 'Pause physics animation' : 'Resume physics animation'}
          >
            {playing ? <Pause size={14} /> : <Play size={14} />}
          </button>
        </div>

        {/* Interactive GSAP Physics Stage */}
        <div className={styles.labBox}>
          <div className={styles.modeTabs} role="tablist" aria-label="Physics simulations">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={mode === m.id}
                onClick={() => setMode(m.id)}
                className={`${styles.modeTab} ${mode === m.id ? styles.modeTabActive : ''}`}
              >
                {m.label}
              </button>
            ))}
            <span ref={angleTextRef} className={styles.telemetry}>
              θ = 0° · KE 100%
            </span>
          </div>

          <svg viewBox="0 0 320 152" className={styles.svgStage} role="img" aria-label={`${activeMode.label} animated physics diagram`}>
            <defs>
              <linearGradient id="bobGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFE46B" />
                <stop offset="100%" stopColor="#FFD12E" />
              </linearGradient>
              <filter id="cyanSoft" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Subtle Physics Grid */}
            <g stroke="rgba(53,200,234,0.1)" strokeWidth="1">
              <line x1="0" y1="38" x2="320" y2="38" />
              <line x1="0" y1="78" x2="320" y2="78" />
              <line x1="0" y1="118" x2="320" y2="118" />
              <line x1="80" y1="0" x2="80" y2="152" />
              <line x1="160" y1="0" x2="160" y2="152" />
              <line x1="240" y1="0" x2="240" y2="152" />
            </g>

            {mode === 'pendulum' && (
              <g>
                {/* Pivot Ceiling Bracket */}
                <line x1="112" y1="14" x2="208" y2="14" stroke="#6B6963" strokeWidth="3" strokeLinecap="round" />
                <circle cx="160" cy="18" r="4.5" fill="#35C8EA" />

                {/* Equilibrium Dashed Line & Swing Arc */}
                <line x1="160" y1="18" x2="160" y2="132" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeDasharray="4 4" />
                <path
                  ref={arcGlowRef}
                  d="M 106 113 A 110 110 0 0 0 214 113"
                  fill="none"
                  stroke="#35C8EA"
                  strokeWidth="1.5"
                  strokeDasharray="3 4"
                />

                {/* Moving Pendulum Rod + Bob */}
                <g ref={pendulumArmRef}>
                  <line x1="160" y1="18" x2="160" y2="122" stroke="#FFFFFF" strokeWidth="2.4" />
                  <circle cx="160" cy="122" r="14" fill="rgba(255,209,46,0.2)" />
                  <circle cx="160" cy="122" r="10" fill="url(#bobGlow)" stroke="#0E0E0E" strokeWidth="1.5" />
                  {/* Velocity Tangent Indicator */}
                  <line x1="173" y1="122" x2="191" y2="122" stroke="#35C8EA" strokeWidth="2" strokeLinecap="round" />
                  <polygon points="195,122 189,118.5 189,125.5" fill="#35C8EA" />
                </g>

                <text x="16" y="30" fill="#35C8EA" fontSize="10.5" fontWeight="700">
                  Simple Pendulum
                </text>
                <text x="16" y="44" fill="#A8A6A1" fontSize="9.5" fontWeight="600">
                  GPE max at ends · KE max at 0°
                </text>
              </g>
            )}

            {mode === 'wave' && (
              <g>
                {/* Equilibrium Axis */}
                <line x1="16" y1="78" x2="304" y2="78" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" strokeDasharray="4 4" />

                {/* Vertical Oscillation Guides + Moving Yellow Medium Particles */}
                {[0, 1, 2, 3, 4, 5].map((idx) => {
                  const x = 44 + idx * 46;
                  return (
                    <g key={x}>
                      <line x1={x} y1="42" x2={x} y2="114" stroke="rgba(255,209,46,0.18)" strokeWidth="1" strokeDasharray="2 3" />
                      <circle
                        ref={(el) => {
                          waveDotsRef.current[idx] = el;
                        }}
                        cx={x}
                        cy="78"
                        r="5.5"
                        fill="#FFD12E"
                        stroke="#0E0E0E"
                        strokeWidth="1.2"
                      />
                    </g>
                  );
                })}

                {/* Continuous GSAP Sine Wave */}
                <path
                  ref={wavePathRef}
                  d="M16,78 L304,78"
                  fill="none"
                  stroke="#35C8EA"
                  strokeWidth="3"
                  strokeLinecap="round"
                  filter="url(#cyanSoft)"
                />

                <text x="16" y="25" fill="#35C8EA" fontSize="10.5" fontWeight="700">
                  Energy moves → · Particles oscillate ↕
                </text>
              </g>
            )}

            {mode === 'orbit' && (
              <g>
                {/* Circular Path */}
                <circle cx="160" cy="78" r="50" fill="none" stroke="rgba(53,200,234,0.45)" strokeWidth="1.8" strokeDasharray="5 4" />
                {/* Central Nucleus / Planet */}
                <circle cx="160" cy="78" r="15" fill="rgba(53,200,234,0.22)" />
                <circle cx="160" cy="78" r="9.5" fill="#35C8EA" />

                {/* Rotating Satellite + Force Vector Arrow */}
                <g ref={orbitRingRef}>
                  <line x1="160" y1="28" x2="160" y2="56" stroke="#FFD12E" strokeWidth="2" strokeDasharray="2 2" />
                  <polygon points="160,61 156.5,54 163.5,54" fill="#FFD12E" />
                  <circle cx="160" cy="28" r="8.5" fill="#FFD12E" stroke="#0E0E0E" strokeWidth="1.5" />
                  {/* Velocity Tangent Vector */}
                  <line x1="170" y1="28" x2="196" y2="28" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                  <polygon points="200,28 194,24.5 194,31.5" fill="#FFFFFF" />
                </g>

                <text x="16" y="25" fill="#35C8EA" fontSize="10.5" fontWeight="700">
                  Centripetal Force Fc ⊥ Velocity v
                </text>
              </g>
            )}
          </svg>

          <div className={styles.formulaStrip}>
            <span className={styles.formulaBadge}>{activeMode.formula}</span>
            <span className={styles.ruleText}>{activeMode.rule}</span>
          </div>
        </div>

        {/* Compact Quick Chapter Links */}
        <ul className={styles.tiltedChapters}>
          {chapters.map((ch) => (
            <li key={ch.id}>
              <Link href={`/o-level/physics#${ch.slug}`}>
                <span>Ch {ch.chapter_number}: {ch.title}</span>
                <ChevronRight size={14} color="#FFD12E" />
              </Link>
            </li>
          ))}
        </ul>

        <Link href="/o-level/physics/units-movement-and-position" className="btn btn-primary" style={{ width: '100%' }}>
          Start Topic 1: Units &amp; Motion <ArrowRight size={15} />
        </Link>
      </div>

      <div ref={bottomPillRef} className={styles.floatBottomLeft}>
        {activeMode.formula} &middot; Interactive Physics
      </div>
    </div>
  );
}
