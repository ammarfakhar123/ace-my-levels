'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Menu, X, Mail, MessageCircle, ChevronDown } from 'lucide-react';
import styles from './Navbar.module.css';

const CONTACT_EMAIL = 'contact@acemylevels.com';
const WHATSAPP_NUMBER = '97466485526';
const WHATSAPP_DISPLAY = '+974 66485526';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const contactRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (contactRef.current && !contactRef.current.contains(e.target)) {
        setContactOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    router.push(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
    setSearchOpen(false);
    setMobileOpen(false);
  };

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
          <Link href="/o-level/physics" className={styles.navLink}>Study notes</Link>
          <Link href="/formulas" className={styles.navLink}>Formula sheet</Link>
          <Link href="/#practice-tests" className={styles.navLink}>
            Free tests <span className={styles.newBadge}>NEW</span>
          </Link>
          <Link href="/o-level/physics/units-movement-and-position#practicals" className={styles.navLink}>Practicals</Link>
          <Link href="/past-papers" className={styles.navLink}>Past papers</Link>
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
              Contact us <ChevronDown size={15} />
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
          <Link href="/o-level/physics" onClick={() => setMobileOpen(false)}>Study notes</Link>
          <Link href="/formulas" onClick={() => setMobileOpen(false)}>Formula sheet</Link>
          <Link href="/#practice-tests" onClick={() => setMobileOpen(false)}>Free tests</Link>
          <Link href="/past-papers" onClick={() => setMobileOpen(false)}>Past papers</Link>
          <Link href="/contact" onClick={() => setMobileOpen(false)}>Contact (Email &amp; WhatsApp)</Link>
        </div>
      )}
    </header>
  );
}
