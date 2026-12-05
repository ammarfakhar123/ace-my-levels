'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Menu, X, Mail, MessageCircle, ChevronDown, ChevronRight } from 'lucide-react';
import styles from './Navbar.module.css';

const CONTACT_EMAIL = 'info@acemylevels.com';
const WHATSAPP_NUMBER = '97466485526';
const WHATSAPP_DISPLAY = '+974 66485526';

const CHAPTER_MENU = [
  {
    number: 1,
    title: 'Forces and Motion',
    slug: 'forces-and-motion',
    topics: [
      { code: 'Topic 1', title: 'Units, Movement & Position', slug: 'units-movement-and-position' },
      { code: 'Topic 1(c)', title: 'Forces & Shape (Hooke’s Law)', slug: 'forces-and-shape' },
      { code: 'Topic 1(c) cont.', title: 'Forces & Motion', slug: 'forces-and-motion' },
      { code: 'Topic 4', title: 'Momentum & Newton’s 3rd Law', slug: 'momentum-and-newtons-third-law' },
      { code: 'Topic 5', title: 'Moments & Centre of Gravity', slug: 'moments-and-centre-of-gravity' },
    ],
  },
  {
    number: 2,
    title: 'Electricity',
    slug: 'electricity',
    topics: [
      { code: 'Topic 6', title: 'Mains Electricity', slug: 'mains-electricity' },
      { code: 'Topics 7 & 8', title: 'Energy & Voltage in Circuits', slug: 'energy-and-voltage-in-circuits' },
      { code: 'Topic 9', title: 'Electric Charge', slug: 'electric-charge' },
    ],
  },
  {
    number: 3,
    title: 'Waves',
    slug: 'waves',
    topics: [
      { code: 'Topic 10', title: 'Wave Properties & Speed', slug: 'waves-properties' },
      { code: 'Topic 11', title: 'The Electromagnetic Spectrum', slug: 'electromagnetic-spectrum' },
      { code: 'Topic 12', title: 'Light, Refraction & TIR', slug: 'light' },
      { code: 'Topic 13', title: 'Sound & Hearing', slug: 'sound' },
    ],
  },
  {
    number: 4,
    title: 'Energy Resources & Transfers',
    slug: 'energy-resources-and-transfers',
    topics: [
      { code: 'Topic 14', title: 'Energy Transfers & Efficiency', slug: 'energy-transfers-and-efficiency' },
      { code: 'Topic 15', title: 'Thermal Energy Transfer', slug: 'thermal-energy-transfer' },
      { code: 'Topic 16', title: 'Work and Power', slug: 'work-and-power' },
      { code: 'Topic 17', title: 'Energy Resources & Generation', slug: 'energy-resources-electricity-generation' },
    ],
  },
  {
    number: 5,
    title: 'Solids, Liquids and Gases',
    slug: 'solids-liquids-and-gases',
    topics: [
      { code: 'Topic 18', title: 'Density and Pressure', slug: 'density-and-pressure' },
      { code: 'Topic 19', title: 'Change of State & SHC', slug: 'change-of-state' },
    ],
  },
];

const QUESTION_BANK_MENU = [
  {
    unitNumber: 1,
    title: 'Unit 1: Forces & Motion',
    slug: 'forces-and-motion',
    totalQuestions: 53,
    totalMarks: 461,
    subtopics: [
      { letter: 'A', title: 'Movement and position', questions: 14, marks: 121 },
      { letter: 'B', title: 'Forces, movement and shape', questions: 20, marks: 169 },
      { letter: 'C', title: 'Momentum and Newton’s 3rd law', questions: 11, marks: 96 },
      { letter: 'D', title: 'Moments', questions: 8, marks: 75 },
    ],
  },
  {
    unitNumber: 2,
    title: 'Unit 2: Electricity',
    slug: 'electricity',
    totalQuestions: 48,
    totalMarks: 450,
    subtopics: [
      { letter: 'A', title: 'Mains electricity', questions: 10, marks: 79 },
      { letter: 'B', title: 'Energy and voltage in circuits', questions: 26, marks: 261 },
      { letter: 'C', title: 'Electric charge', questions: 12, marks: 110 },
    ],
  },
  {
    unitNumber: 4,
    title: 'Unit 4: Energy Transfers',
    slug: 'energy-resources-and-transfers',
    totalQuestions: 47,
    totalMarks: 356,
    subtopics: [
      { letter: 'A', title: 'Units', questions: 2, marks: 6 },
      { letter: 'B', title: 'Energy transfers', questions: 23, marks: 199 },
      { letter: 'C', title: 'Work and power', questions: 15, marks: 100 },
      { letter: 'D', title: 'Energy resources & generation', questions: 7, marks: 51 },
    ],
  },
  {
    unitNumber: 5,
    title: 'Unit 5: Solids, Liquids & Gases',
    slug: 'solids-liquids-and-gases',
    totalQuestions: 40,
    totalMarks: 295,
    subtopics: [
      { letter: 'A', title: 'Density and pressure', questions: 23, marks: 162 },
      { letter: 'B', title: 'Change of state', questions: 17, marks: 133 },
    ],
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [activeChIndex, setActiveChIndex] = useState(0);
  const [qbOpen, setQbOpen] = useState(false);
  const [activeQbIndex, setActiveQbIndex] = useState(0);
  const [contactOpen, setContactOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const contactRef = useRef(null);
  const chaptersRef = useRef(null);
  const qbRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (contactRef.current && !contactRef.current.contains(e.target)) {
        setContactOpen(false);
      }
      if (chaptersRef.current && !chaptersRef.current.contains(e.target)) {
        setChaptersOpen(false);
      }
      if (qbRef.current && !qbRef.current.contains(e.target)) {
        setQbOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setContactOpen(false);
        setChaptersOpen(false);
        setQbOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    router.push(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
    setSearchOpen(false);
    setMobileOpen(false);
  };

  const activeChapter = CHAPTER_MENU[activeChIndex] || CHAPTER_MENU[0];
  const activeQbUnit = QUESTION_BANK_MENU[activeQbIndex] || QUESTION_BANK_MENU[0];

  return (
    <header className={styles.header}>
      <div className={`ml-wrap-wide ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="AceMyLevels Home">
          <Image
            src="/logo/acemylevels-logo.png"
            alt="AceMyLevels — O Level Physics"
            width={225}
            height={70}
            className={styles.logoImg}
            priority
          />
        </Link>

        <nav className={styles.nav} aria-label="Primary navigation">
          {/* Chapter-wise Dropdown */}
          <div
            ref={chaptersRef}
            className={styles.dropdownWrap}
            onMouseEnter={() => setChaptersOpen(true)}
            onMouseLeave={() => setChaptersOpen(false)}
          >
            <button
              type="button"
              onClick={() => setChaptersOpen((prev) => !prev)}
              className={`${styles.navLink} ${styles.navBtn} ${chaptersOpen ? styles.navLinkActive : ''}`}
              aria-expanded={chaptersOpen}
            >
              Chapters <ChevronDown size={14} />
            </button>

            {chaptersOpen && (
              <div className={styles.chapterMenu} role="region" aria-label="Physics Chapters and Topics">
                <div className={styles.chapterCols}>
                  <div className={styles.chapterSidebar}>
                    <div className={styles.dropLabel}>5 PHYSICS CHAPTERS</div>
                    {CHAPTER_MENU.map((ch, idx) => (
                      <button
                        key={ch.slug}
                        type="button"
                        onMouseEnter={() => setActiveChIndex(idx)}
                        onClick={() => {
                          setActiveChIndex(idx);
                          setChaptersOpen(false);
                          router.push(`/o-level/physics#${ch.slug}`);
                        }}
                        className={`${styles.chapterItem} ${activeChIndex === idx ? styles.chapterItemActive : ''}`}
                      >
                        <span>Ch {ch.number}: {ch.title}</span>
                        <ChevronRight size={14} />
                      </button>
                    ))}
                  </div>

                  <div className={styles.topicPane}>
                    <div className={styles.topicPaneHeader}>
                      <div>
                        <span className={styles.topicPaneEyebrow}>CHAPTER {activeChapter.number}</span>
                        <div className={styles.topicPaneTitle}>{activeChapter.title}</div>
                      </div>
                      <Link
                        href={`/o-level/physics#${activeChapter.slug}`}
                        onClick={() => setChaptersOpen(false)}
                        className={styles.topicPaneAll}
                      >
                        View chapter →
                      </Link>
                    </div>

                    <ul className={styles.topicGrid}>
                      {activeChapter.topics.map((t) => (
                        <li key={t.slug}>
                          <Link
                            href={`/o-level/physics/${t.slug}`}
                            onClick={() => setChaptersOpen(false)}
                            className={styles.topicLink}
                          >
                            <span className={styles.topicBadge}>{t.code}</span>
                            <span>{t.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link href="/o-level/physics" className={styles.navLink}>Study notes</Link>

          {/* Question Bank Dropdown */}
          <div
            ref={qbRef}
            className={styles.dropdownWrap}
            onMouseEnter={() => setQbOpen(true)}
            onMouseLeave={() => setQbOpen(false)}
          >
            <button
              type="button"
              onClick={() => setQbOpen((prev) => !prev)}
              className={`${styles.navLink} ${styles.navBtn} ${qbOpen ? styles.navLinkActive : ''}`}
              aria-expanded={qbOpen}
            >
              Question bank <ChevronDown size={14} />
            </button>

            {qbOpen && (
              <div className={styles.chapterMenu} role="region" aria-label="Physics Question Bank Units and Sub-topics">
                <div className={styles.chapterCols}>
                  <div className={styles.chapterSidebar}>
                    <div className={styles.dropLabel}>4 QUESTION BANK UNITS</div>
                    {QUESTION_BANK_MENU.map((u, idx) => (
                      <button
                        key={u.slug}
                        type="button"
                        onMouseEnter={() => setActiveQbIndex(idx)}
                        onClick={() => {
                          setActiveQbIndex(idx);
                          setQbOpen(false);
                          router.push(`/question-bank/${u.slug}`);
                        }}
                        className={`${styles.chapterItem} ${activeQbIndex === idx ? styles.chapterItemActive : ''}`}
                      >
                        <span>{u.title}</span>
                        <ChevronRight size={14} />
                      </button>
                    ))}
                    <Link
                      href="/question-bank"
                      onClick={() => setQbOpen(false)}
                      className={styles.topicPaneAll}
                      style={{ padding: '8px 10px 2px', marginTop: '4px' }}
                    >
                      All 4 units (188 Qs) →
                    </Link>
                  </div>

                  <div className={styles.topicPane}>
                    <div className={styles.topicPaneHeader}>
                      <div>
                        <span className={styles.topicPaneEyebrow}>
                          {activeQbUnit.totalQuestions} QUESTIONS &bull; {activeQbUnit.totalMarks} MARKS
                        </span>
                        <div className={styles.topicPaneTitle}>{activeQbUnit.title}</div>
                      </div>
                      <Link
                        href={`/question-bank/${activeQbUnit.slug}`}
                        onClick={() => setQbOpen(false)}
                        className={styles.topicPaneAll}
                      >
                        Open unit →
                      </Link>
                    </div>

                    <ul className={styles.topicGrid}>
                      {activeQbUnit.subtopics.map((st) => (
                        <li key={st.letter}>
                          <Link
                            href={`/question-bank/${activeQbUnit.slug}?sub=${st.letter}`}
                            onClick={() => setQbOpen(false)}
                            className={styles.topicLink}
                          >
                            <span className={styles.topicBadge}>{st.letter} ({st.questions} Qs)</span>
                            <span>{st.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link href="/formulas" className={styles.navLink}>Formula sheet</Link>
          <Link href="/o-level/physics/units-movement-and-position#practicals" className={styles.navLink}>Practicals</Link>
          <Link href="/contact" className={styles.navLink}>Contact</Link>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className={styles.circleBtn}
            aria-label="Search notes"
          >
            <Search size={17} />
          </button>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.waCircle}
            aria-label="Chat on WhatsApp"
            title={`WhatsApp: ${WHATSAPP_DISPLAY}`}
          >
            <MessageCircle size={18} />
          </a>

          <div ref={contactRef} style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setContactOpen((prev) => !prev)}
              className="btn btn-primary"
              style={{ padding: '9px 16px', fontSize: '14px' }}
              aria-expanded={contactOpen}
            >
              Contact us
            </button>

            {contactOpen && (
              <div className={styles.contactPopover}>
                <div className={styles.popoverTitle}>Contact AceMyLevels</div>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  style={{ backgroundColor: '#1F7A4D', color: '#FFFFFF', justifyContent: 'flex-start', fontSize: '13.5px', width: '100%' }}
                >
                  <MessageCircle size={15} /> WhatsApp: {WHATSAPP_DISPLAY}
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="btn btn-navy"
                  style={{ justifyContent: 'flex-start', fontSize: '13.5px', width: '100%' }}
                >
                  <Mail size={15} /> {CONTACT_EMAIL}
                </a>
                <Link
                  href="/contact"
                  onClick={() => setContactOpen(false)}
                  className={styles.popoverLink}
                >
                  Full Contact Details →
                </Link>
              </div>
            )}
          </div>

          <button
            type="button"
            className={styles.mobileToggle}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className={styles.searchDrop}>
          <form onSubmit={handleSearch} className={`ml-wrap-wide ${styles.searchDropForm}`}>
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search any O Level Physics topic, equation, or example..."
              className="input"
              autoFocus
            />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>
        </div>
      )}

      {mobileOpen && (
        <div className={styles.mobileDrawer}>
          <form onSubmit={handleSearch}>
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search notes, formulas..."
              className="input"
            />
          </form>

          <div className={styles.mobileChTitle}>Chapters</div>
          {CHAPTER_MENU.map((ch) => (
            <Link
              key={ch.slug}
              href={`/o-level/physics#${ch.slug}`}
              onClick={() => setMobileOpen(false)}
              className={styles.mobileChLink}
            >
              Ch {ch.number}: {ch.title}
            </Link>
          ))}

          <div className={styles.mobileChTitle} style={{ marginTop: '8px' }}>Question Bank (188 Qs)</div>
          {QUESTION_BANK_MENU.map((u) => (
            <Link
              key={u.slug}
              href={`/question-bank/${u.slug}`}
              onClick={() => setMobileOpen(false)}
              className={styles.mobileChLink}
            >
              {u.title} ({u.totalQuestions} Qs)
            </Link>
          ))}

          <hr style={{ border: 'none', borderTop: '1px solid rgba(0,0,0,0.08)', margin: '4px 0' }} />
          <Link href="/o-level/physics" onClick={() => setMobileOpen(false)}>All 18 Study Notes</Link>
          <Link href="/question-bank" onClick={() => setMobileOpen(false)}>All Question Bank Units</Link>
          <Link href="/formulas" onClick={() => setMobileOpen(false)}>Formula Sheet</Link>
          <Link href="/o-level/physics/units-movement-and-position#practicals" onClick={() => setMobileOpen(false)}>Practicals</Link>
          <Link href="/contact" onClick={() => setMobileOpen(false)}>Contact ({CONTACT_EMAIL})</Link>
        </div>
      )}
    </header>
  );
}
