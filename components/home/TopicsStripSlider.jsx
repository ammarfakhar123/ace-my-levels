'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './TopicsStripSlider.module.css';

const TOPIC_PILLS = [
  { label: 'Topic 1: Units & Kinematics', href: '/o-level/physics/units-movement-and-position' },
  { label: 'Topic 1(c): Forces & Hooke’s Law', href: '/o-level/physics/forces-and-shape' },
  { label: 'Topic 4: Momentum & Newton’s 3rd Law', href: '/o-level/physics/momentum-and-newtons-third-law' },
  { label: 'Topic 5: Moments & Centre of Gravity', href: '/o-level/physics/moments-and-centre-of-gravity' },
  { label: 'Topic 6: Mains Electricity', href: '/o-level/physics/mains-electricity' },
  { label: 'Topics 7 & 8: Circuits & I–V', href: '/o-level/physics/energy-and-voltage-in-circuits' },
  { label: 'Topic 9: Electric Charge', href: '/o-level/physics/electric-charge' },
  { label: 'Topic 10: Waves & v = fλ', href: '/o-level/physics/waves-properties' },
  { label: 'Topic 11: Electromagnetic Spectrum', href: '/o-level/physics/electromagnetic-spectrum' },
  { label: 'Topic 12: Light, Refraction & TIR', href: '/o-level/physics/light' },
  { label: 'Topic 13: Sound & Hearing', href: '/o-level/physics/sound' },
  { label: 'Topics 14–16: Energy, Work & Power', href: '/o-level/physics/work-and-power' },
  { label: 'Topics 18–19: Density, Pressure & State', href: '/o-level/physics/density-and-pressure' },
];

export default function TopicsStripSlider() {
  const trackRef = useRef(null);

  const scrollTrack = (direction) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: direction * 280, behavior: 'smooth' });
  };

  return (
    <div className={styles.bar}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.label}>Topics covered</span>

        <button
          type="button"
          onClick={() => scrollTrack(-1)}
          className={styles.arrowBtn}
          aria-label="Scroll topics left"
        >
          <ChevronLeft size={17} />
        </button>

        <div ref={trackRef} className={styles.track}>
          {TOPIC_PILLS.map((item) => (
            <Link key={item.href} href={item.href} className={styles.pill}>
              {item.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollTrack(1)}
          className={styles.arrowBtn}
          aria-label="Scroll topics right"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}
