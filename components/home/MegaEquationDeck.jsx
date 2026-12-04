'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './MegaEquationDeck.module.css';

const DECK_TABS = [
  {
    key: 'forces',
    label: 'Forces & Motion',
    topicSlug: 'units-movement-and-position',
    equation: 'v² = u² + 2as   |   F = m × a   |   p = m × v   |   M = F × d',
    exampleTitle: 'Worked Example (Topic 1: Units & Motion)',
    exampleText: 'A car at 20 m/s brakes with a deceleration of 5 m/s² until it stops: 0² = 20² + 2(−5)s → 400 = 10s → s = 40 m.',
    tip: 'Always write deceleration as negative in v² = u² + 2as and remember to take the square root for v.',
  },
  {
    key: 'electricity',
    label: 'Electricity',
    topicSlug: 'mains-electricity',
    equation: 'P = I × V   |   E = I × V × t   |   Q = I × t   |   V = I × R',
    exampleTitle: 'Worked Example (Topic 6: Mains Electricity)',
    exampleText: 'A 2300 W kettle is used on 230 V mains: I = 2300 ÷ 230 = 10 A. Standard UK fuses are 3 A, 5 A, and 13 A → choose 13 A.',
    tip: 'Always convert mA to A (÷ 1000) and minutes to seconds (× 60) before substituting into Q = I × t or E = I × V × t.',
  },
  {
    key: 'waves',
    label: 'Waves & Light',
    topicSlug: 'light',
    equation: 'v = f × λ   |   f = 1 ÷ T   |   n = sin i ÷ sin r   |   sin c = 1 ÷ n',
    exampleTitle: 'Worked Example (Topic 12: Light & TIR)',
    exampleText: 'Find the critical angle for glass (n = 1.5): sin c = 1 ÷ 1.5 = 0.667 → c = sin⁻¹(0.667) = 41.8°.',
    tip: 'Angles of incidence and refraction are always measured from the normal (90° to the surface), never from the mirror/block edge.',
  },
  {
    key: 'energy',
    label: 'Energy & Matter',
    topicSlug: 'work-and-power',
    equation: 'GPE = mgh   |   KE = ½mv²   |   ΔQ = mcΔT   |   p = hρg',
    exampleTitle: 'Worked Example (Topic 16: Work & Power)',
    exampleText: 'A ball is dropped from 5 m (g = 10 N/kg): mgh = ½mv² → v² = 2gh = 2 × 10 × 5 = 100 → v = 10 m/s.',
    tip: 'During melting or boiling (Topic 19), temperature remains constant because thermal energy increases internal potential energy.',
  },
];

export default function MegaEquationDeck() {
  const [activeKey, setActiveKey] = useState('forces');
  const current = DECK_TABS.find((t) => t.key === activeKey) || DECK_TABS[0];

  return (
    <section className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <div>
          <div className={styles.eye}>Formula sheet &bull; rendered with KaTeX</div>
          <h2 className={styles.heading}>See the law, then solve it</h2>
          <p className={styles.body}>
            Every topic in our O Level &amp; IGCSE Physics notes pairs exact equations with SI units, worked numericals, and the most common exam mistakes to avoid.
          </p>

          <div className={styles.factsRow}>
            <span className={styles.factPill}>5 Chapters</span>
            <span className={styles.factPill}>18 Lecture Packs</span>
            <span className={styles.factPill}>30 Equations &amp; Units</span>
            <span className={`${styles.factPill} ${styles.factHighlight}`}>Free &bull; No sign-up</span>
          </div>

          <div className={styles.ctaRow}>
            <Link href="/formulas" className="btn btn-primary">
              Open Formula Sheet <ArrowRight size={15} />
            </Link>
            <Link href="/o-level/physics" className={styles.whiteOutlineBtn}>
              Browse all topics
            </Link>
          </div>
        </div>

        <div className={styles.deckCard}>
          <div className={styles.tabBar}>
            {DECK_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveKey(tab.key)}
                className={`${styles.tabBtn} ${activeKey === tab.key ? styles.tabActive : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className={styles.deckBody}>
            <div className={styles.eqBanner}>{current.equation}</div>
            <div className={styles.exBox}>
              <strong>{current.exampleTitle}</strong>
              <p>{current.exampleText}</p>
            </div>
            <div className={styles.tipBox}>
              <strong>Exam tip:</strong> {current.tip}
            </div>
            <Link href={`/o-level/physics/${current.topicSlug}`} className={styles.deckLink}>
              Read full {current.label} notes →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
