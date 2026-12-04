'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronRight, FileText, Clock, ArrowRight, Search } from 'lucide-react';
import styles from './PhysicsShelf.module.css';

export default function PhysicsShelf({ chapters = [], subjectSlug = 'physics' }) {
  const [openChapters, setOpenChapters] = useState(() => chapters.map((c) => c.id));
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

  return (
    <div className={styles.shelf}>
      {/* MegaLecture Shelf Top Bar */}
      <div className={styles.shelfHeader}>
        <div>
          <h2 className={styles.shelfTitle}>O Level &amp; IGCSE Physics Resource Shelf</h2>
          <p className={styles.shelfMeta}>
            {chapters.length} Chapters &bull; {totalTopics} Lecture Notes &bull; Formulas &amp; Practice Quizzes
          </p>
        </div>

        <div className={styles.shelfControls}>
          <div className={styles.filterBox}>
            <Search size={14} className={styles.filterIcon} />
            <input
              type="search"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Instant filter topics..."
              className={styles.filterInput}
              aria-label="Filter topics on shelf"
            />
          </div>
          <button type="button" onClick={() => setOpenChapters(chapters.map((c) => c.id))} className="btn btn-outline" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>
            Expand All
          </button>
          <button type="button" onClick={() => setOpenChapters([])} className="btn btn-outline" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>
            Collapse All
          </button>
        </div>
      </div>

      {/* MegaLecture Coverage Bar */}
      <div className={styles.progressBarWrap}>
        <div className={styles.progressMeta}>
          <span>Syllabus Ready: <strong>100% (Topics 1–19)</strong></span>
          <span>Free Online Document Reader • No Account Needed</span>
        </div>
        <div className={styles.progressTrack}>
          <div className={styles.progressFill} />
        </div>
      </div>

      <div className={styles.chapterList}>
        {filteredChapters.map((ch) => {
          const isOpen = filter.trim() ? true : openChapters.includes(ch.id);
          return (
            <div key={ch.id} id={ch.slug} className={styles.chapterBox}>
              <button
                type="button"
                onClick={() => toggleChapter(ch.id)}
                className={styles.chapterBtn}
                aria-expanded={isOpen}
              >
                <span className={styles.chapterLeft}>
                  {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  <span className={styles.chapterNum}>Chapter {ch.chapter_number}</span>
                  <strong>{ch.title}</strong>
                </span>
                <span className={styles.topicCount}>{ch.topics?.length || 0} files</span>
              </button>

              {isOpen && (
                <div className={styles.topicRows}>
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
                          Open Notes <ArrowRight size={13} />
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
