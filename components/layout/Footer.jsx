import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <div className={styles.brandRow}>
            <Image src="/logo/acemylevels-logo.png" alt="AceMyLevels O Level Physics" width={185} height={58} style={{ objectFit: 'contain' }} />
          </div>
          <p className={styles.desc}>
            Free O Level (5054) &amp; IGCSE (4PH1) Physics lecture notes, formula sheets, practical guides, flashcards, and topical quizzes.
          </p>
        </div>

        <div>
          <h3 className={styles.heading}>Physics Chapters</h3>
          <ul className={styles.list}>
            <li><Link href="/o-level/physics#forces-and-motion">1. Forces and Motion</Link></li>
            <li><Link href="/o-level/physics#electricity">2. Electricity</Link></li>
            <li><Link href="/o-level/physics#waves">3. Waves &amp; Light</Link></li>
            <li><Link href="/o-level/physics#energy-resources-and-transfers">4. Energy &amp; Thermal</Link></li>
            <li><Link href="/o-level/physics#solids-liquids-and-gases">5. Solids, Liquids &amp; Gases</Link></li>
          </ul>
        </div>

        <div>
          <h3 className={styles.heading}>Resources &amp; Contact</h3>
          <ul className={styles.list}>
            <li><Link href="/formulas">Formula Sheet</Link></li>
            <li><Link href="/past-papers">Past Papers</Link></li>
            <li><Link href="/search">Search Notes</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><a href="https://wa.me/97466485526" target="_blank" rel="noopener noreferrer">WhatsApp: +974 66485526</a></li>
            <li><a href="mailto:contact@acemylevels.com">Email: contact@acemylevels.com</a></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} AceMyLevels — O Level &amp; IGCSE Physics Notes.</p>
        </div>
      </div>
    </footer>
  );
}
