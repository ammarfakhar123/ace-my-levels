'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Menu, X, Mail, MessageCircle, PhoneCall, ArrowRight } from 'lucide-react';
import styles from './Navbar.module.css';

const CONTACT_EMAIL = 'contact@acemylevels.com';
const WHATSAPP_NUMBER = '97466485526';
const WHATSAPP_DISPLAY = '+974 66485526';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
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
    setMobileOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="AceMyLevels Home">
          <Image
            src="/logo/acemylevels-logo.png"
            alt="AceMyLevels — O Level Physics"
            width={250}
            height={78}
            className={styles.logoImg}
            priority
          />
        </Link>

        <nav className={styles.nav} aria-label="Primary navigation">
          <Link href="/" className={styles.navLink}>Home</Link>
          <Link href="/o-level/physics" className={styles.navLink}>O Level Notes</Link>
          <Link href="/formulas" className={styles.navLink}>Formula Sheet</Link>
          <Link href="/past-papers" className={styles.navLink}>Past Papers</Link>
          <Link href="/search" className={styles.navLink}>Search</Link>
        </nav>

        <form onSubmit={handleSearch} className={styles.searchForm} role="search">
          <Search size={15} className={styles.searchIcon} aria-hidden="true" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search Physics notes..."
            aria-label="Search Physics notes"
            className={styles.searchInput}
          />
        </form>

        <div className={styles.actions}>
          <div ref={contactRef} style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={() => setContactOpen((prev) => !prev)}
              className="btn btn-outline"
              style={{ padding: '0.44rem 0.9rem', fontSize: '0.85rem' }}
              aria-expanded={contactOpen}
            >
              <PhoneCall size={15} /> Contact
            </button>

            {contactOpen && (
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: 'calc(100% + 8px)',
                  width: '270px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #D1D5DB',
                  borderTop: '3px solid #F2A900',
                  borderRadius: '8px',
                  boxShadow: '0 10px 28px rgba(11, 30, 71, 0.14)',
                  padding: '0.9rem',
                  zIndex: 100,
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#0B1E47', marginBottom: '0.6rem' }}>
                  Contact AceMyLevels
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn"
                    style={{ backgroundColor: '#16A34A', color: '#FFFFFF', justifyContent: 'flex-start', fontSize: '0.84rem' }}
                  >
                    <MessageCircle size={16} /> WhatsApp: {WHATSAPP_DISPLAY}
                  </a>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="btn btn-navy"
                    style={{ justifyContent: 'flex-start', fontSize: '0.84rem' }}
                  >
                    <Mail size={16} /> Email: {CONTACT_EMAIL}
                  </a>
                  <Link
                    href="/contact"
                    onClick={() => setContactOpen(false)}
                    style={{ fontSize: '0.8rem', color: '#0B1E47', fontWeight: 600, textAlign: 'center', marginTop: '0.2rem' }}
                  >
                    Open Contact Page →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link href="/o-level/physics" className="btn btn-primary" style={{ padding: '0.44rem 0.95rem', fontSize: '0.85rem' }}>
            Start Notes <ArrowRight size={14} />
          </Link>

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

      {mobileOpen && (
        <div className={styles.mobileDrawer}>
          <form onSubmit={handleSearch}>
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search notes, formulas, topics..."
              className="input"
            />
          </form>
          <Link href="/" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link href="/o-level/physics" onClick={() => setMobileOpen(false)}>O Level Physics Notes</Link>
          <Link href="/formulas" onClick={() => setMobileOpen(false)}>Formula Sheet</Link>
          <Link href="/past-papers" onClick={() => setMobileOpen(false)}>Past Papers</Link>
          <Link href="/search" onClick={() => setMobileOpen(false)}>Search</Link>
          <Link href="/contact" onClick={() => setMobileOpen(false)}>Contact (Email &amp; WhatsApp)</Link>
        </div>
      )}
    </header>
  );
}
