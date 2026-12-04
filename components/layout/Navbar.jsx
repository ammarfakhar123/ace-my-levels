'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Menu, X, User, ShieldCheck, ArrowRight } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [userRole, setUserRole] = useState('guest');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let active = true;
    async function loadUser() {
      try {
        const res = await fetch('/api/auth/session');
        if (res.ok) {
          const data = await res.json();
          if (active && data?.user) {
            setIsLoggedIn(true);
            setUserRole(data.user.role || 'student');
            return;
          }
        }
      } catch {
        // Fallback to guest
      }
    }
    loadUser();
    return () => { active = false; };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    router.push(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
    setMobileOpen(false);
  };

  const isStaff = ['super_admin', 'admin', 'content_editor'].includes(userRole);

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
          {isStaff && (
            <Link href="/admin" className="btn btn-outline" style={{ padding: '0.42rem 0.8rem', fontSize: '0.84rem' }}>
              <ShieldCheck size={15} /> Admin
            </Link>
          )}

          {isLoggedIn ? (
            <Link href="/dashboard" className="btn btn-navy" style={{ padding: '0.45rem 0.95rem', fontSize: '0.84rem' }}>
              <User size={15} /> Dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="btn btn-outline" style={{ padding: '0.42rem 0.85rem', fontSize: '0.84rem' }}>
                Login
              </Link>
              <Link href="/o-level/physics" className="btn btn-primary" style={{ padding: '0.44rem 0.95rem', fontSize: '0.84rem' }}>
                Start Notes <ArrowRight size={14} />
              </Link>
            </>
          )}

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
          {isStaff && <Link href="/admin" onClick={() => setMobileOpen(false)}>Admin Dashboard</Link>}
          <Link href={isLoggedIn ? '/dashboard' : '/login'} onClick={() => setMobileOpen(false)}>
            {isLoggedIn ? 'Student Dashboard' : 'Student Login'}
          </Link>
        </div>
      )}
    </header>
  );
}
