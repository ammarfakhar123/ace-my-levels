'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronRight, FileText, Clock, ArrowRight, Search, BookOpen } from 'lucide-react';
import styles from './PhysicsShelf.module.css';

export default function PhysicsShelf({ chapters = [], subjectSlug = 'physics' }) {
  const [openChapters, setOpenChapters] = useState(() => (chapters[0] ? [chapters[0].id] : []));
  const [showMap, setShowMap] = useState(true);
  const [filter, setFilter] = useState('');

  const filteredChapters = useMemo(() => {
    const q = filter.trim().toLowerCase();
    if (!q) return chapters;
    return chapters
      .map((ch) => ({
        ...ch,
        topics: (ch.topics || []).filter((t) =>
          `${t.topic_number} ${t.title} ${t.overview}`.toLowerCase().includes(q)
        ),
      }))
      .filter((ch) => ch.topics.length > 0 || ch.title.toLowerCase().includes(q));
  }, [chapters, filter]);

  const totalTopics = chapters.reduce((a, c) => a + (c.topics?.length || 0), 0);

  const toggleChapter = (id) => {
    setOpenChapters((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const allExpanded = openChapters.length === chapters.length;

  return (
    <div className={styles.wrap}>
      {/* MegaLecture Search & Expand All Control Row */}
      <div className={styles.searchBarRow}>
        <div className={styles.filterBox}>
          <Search size={16} className={styles.filterIcon} />
          <input
            type="search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Find a topic on this page..."
            className={styles.filterInput}
            aria-label="Find a topic on this page"
          />
        </div>
        <button
          type="button"
          onClick={() => setOpenChapters(allExpanded ? [] : chapters.map((c) => c.id))}
          className={styles.expandBtn}
        >
          {allExpanded ? 'Collapse all' : 'Expand all'}
        </button>
      </div>

      {/* Collapsible Topic Map (#F3F6F8 mist card) */}
      <div className={styles.topicMapCard}>
        <button
          type="button"
          onClick={() => setShowMap(!showMap)}
          className={styles.topicMapBtn}
          aria-expanded={showMap}
        >
          <span>
            <strong>Topic map</strong> &middot; {chapters.length} chapters &middot; {totalTopics} lecture packs
          </span>
          {showMap ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
        </button>

        {showMap && (
          <div className={styles.mapGrid}>
            {chapters.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.slug}`}
                onClick={() => {
                  if (!openChapters.includes(ch.id)) {
                    setOpenChapters((p) => [...p, ch.id]);
                  }
                }}
                className={styles.mapPill}
              >
                <span className={styles.mapIconCircle}>
                  <BookOpen size={14} />
                </span>
                <span className={styles.mapText}>
                  <strong>Ch {ch.chapter_number}: {ch.title}</strong>
                  <small>{ch.topics?.length || 0} topics</small>
                </span>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Expandable Chapter Accordions */}
      <div className={styles.chapterList}>
        {filteredChapters.map((ch) => {
          const isOpen = filter.trim() ? true : openChapters.includes(ch.id);
          return (
            <div
              key={ch.id}
              id={ch.slug}
              className={`${styles.chapterBox} ${isOpen ? styles.chapterOpen : ''}`}
            >
              <button
                type="button"
                onClick={() => toggleChapter(ch.id)}
                className={styles.chapterBtn}
                aria-expanded={isOpen}
              >
                <span className={styles.chapterLeft}>
                  <span className={styles.chapterNum}>Ch {ch.chapter_number}</span>
                  <strong>{ch.title}</strong>
                </span>
                <span className={styles.chapterRight}>
                  <span className={styles.topicCount}>{ch.topics?.length || 0} files</span>
                  {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                </span>
              </button>

              {isOpen && (
                <div className={styles.topicRows}>
                  {ch.summary && <div className={styles.chapterSub}>{ch.summary}</div>}
                  {(ch.topics || []).map((t) => (
                    <div key={t.id} className={styles.topicRow}>
                      <Link href={`/o-level/${subjectSlug}/${t.slug}`} className={styles.topicInfo}>
                        <FileText size={16} className={styles.topicIcon} />
                        <div>
                          <div className={styles.topicName}>
                            <span className={styles.topicNum}>{t.topic_number}:</span> {t.title}
                          </div>
                          <div className={styles.topicOverview}>{t.overview}</div>
                        </div>
                      </Link>
                      <div className={styles.topicRight}>
                        <span className={styles.readTime}>
                          <Clock size={13} /> {t.estimated_read_minutes}m
                        </span>
                        <Link href={`/o-level/${subjectSlug}/${t.slug}#practice`} className={styles.quizLink}>
                          Quiz
                        </Link>
                        <Link href={`/o-level/${subjectSlug}/${t.slug}`} className={styles.openLink}>
                          Read online <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
