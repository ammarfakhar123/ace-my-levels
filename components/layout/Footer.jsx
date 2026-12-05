import Link from 'next/link';
import Image from 'next/image';
import { MessageCircle, Mail } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`ml-wrap-wide ${styles.main}`}>
        <div className={styles.brandCol}>
          <Image
            src="/logo/acemylevels-logo.png"
            alt="AceMyLevels O Level Physics"
            width={165}
            height={52}
            style={{ objectFit: 'contain', marginBottom: '12px' }}
          />
          <p className={styles.blurb}>
            Free O Level (5054) and IGCSE (4PH1) Physics revision notes, formulas, worked examples, practical guides, and topical quizzes.
          </p>
        </div>

        <div className={styles.col}>
          <div className={styles.colLabel}>IMPORTANT LINKS</div>
          <ul className={styles.linkList}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/o-level/physics">O Level Physics Notes</Link></li>
            <li><Link href="/question-bank">Topic Question Bank (188 Qs)</Link></li>
            <li><Link href="/formulas">Formula Sheet</Link></li>
            <li><Link href="/past-papers">Past Papers</Link></li>
            <li><Link href="/search">Search Topics</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className={styles.col}>
          <div className={styles.colLabel}>LEARN PHYSICS</div>
          <ul className={styles.linkList}>
            <li><Link href="/o-level/physics#forces-and-motion">Forces and Motion</Link></li>
            <li><Link href="/o-level/physics#electricity">Electricity</Link></li>
            <li><Link href="/o-level/physics#waves">Waves &amp; Light</Link></li>
            <li><Link href="/o-level/physics#energy-resources-and-transfers">Energy &amp; Thermal</Link></li>
            <li><Link href="/o-level/physics#solids-liquids-and-gases">Density &amp; Change of State</Link></li>
          </ul>
        </div>

        <div className={styles.col}>
          <div className={styles.colLabel}>CONTACT</div>
          <p className={styles.contactLine}>Prepared by Zain Ul Qamar</p>
          <p className={styles.contactLine}>
            <a href="mailto:info@acemylevels.com" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Mail size={14} /> info@acemylevels.com
            </a>
          </p>
          <a
            href="https://wa.me/97466485526"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            style={{ marginTop: '8px', fontSize: '13px', padding: '8px 14px' }}
          >
            <MessageCircle size={15} color="#128C7E" /> Chat on WhatsApp
          </a>
        </div>
      </div>

      <div className={`ml-wrap-wide ${styles.legal}`}>
        <span>&copy; {new Date().getFullYear()} AceMyLevels. All rights reserved.</span>
        <span>Cambridge O Level (5054) &bull; Pearson Edexcel IGCSE (4PH1)</span>
      </div>

      <div className={styles.bottomStrip}>
        <div className="ml-wrap-wide">
          O Level Physics Revision:{' '}
          <Link href="/o-level/physics/units-movement-and-position">Kinematics</Link> |{' '}
          <Link href="/o-level/physics/forces-and-shape">Hooke&apos;s Law</Link> |{' '}
          <Link href="/o-level/physics/moments-and-centre-of-gravity">Moments</Link> |{' '}
          <Link href="/o-level/physics/mains-electricity">Mains Electricity</Link> |{' '}
          <Link href="/o-level/physics/energy-and-voltage-in-circuits">Circuits</Link> |{' '}
          <Link href="/o-level/physics/light">Light &amp; TIR</Link> |{' '}
          <Link href="/o-level/physics/density-and-pressure">Density &amp; Pressure</Link> |{' '}
          <Link href="/formulas">Formula Sheet</Link>
        </div>
      </div>
    </footer>
  );
}
