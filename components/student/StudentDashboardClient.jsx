'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bookmark, CheckCircle2, Award, StickyNote } from 'lucide-react';

export default function StudentDashboardClient({
  dbBookmarks = [],
  dbCompletedCount = 0,
  dbAttempts = [],
  dbPersonalNotes = [],
  isLightweight = false,
}) {
  const [localBookmarks, setLocalBookmarks] = useState([]);
  const [localCompleted, setLocalCompleted] = useState([]);
  const [localAttempts, setLocalAttempts] = useState([]);
  const [localNotes, setLocalNotes] = useState([]);

  useEffect(() => {
    if (!isLightweight || typeof window === 'undefined') return;
    try {
      setLocalBookmarks(JSON.parse(window.localStorage.getItem('aml_bookmarks') || '[]'));
      setLocalCompleted(JSON.parse(window.localStorage.getItem('aml_completed') || '[]'));
      setLocalAttempts(JSON.parse(window.localStorage.getItem('aml_quiz_attempts') || '[]'));
      const notesObj = JSON.parse(window.localStorage.getItem('aml_personal_notes') || '{}');
      setLocalNotes(Object.entries(notesObj).map(([slug, val]) => ({ slug, ...val })));
    } catch {
      // Ignore storage errors
    }
  }, [isLightweight]);

  const completedCount = isLightweight ? localCompleted.length : dbCompletedCount;
  const bookmarks = isLightweight ? localBookmarks : dbBookmarks;
  const attempts = isLightweight ? localAttempts : dbAttempts;
  const personalNotes = isLightweight ? localNotes : dbPersonalNotes;

  return (
    <>
      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <CheckCircle2 size={22} color="#16A34A" />
          <h2 style={{ margin: '0.5rem 0 0.2rem', fontSize: '1.75rem' }}>{completedCount}</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Topics Completed</p>
        </div>
        <div className="card">
          <Bookmark size={22} color="#0B1E47" />
          <h2 style={{ margin: '0.5rem 0 0.2rem', fontSize: '1.75rem' }}>{bookmarks.length}</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Bookmarked Topics</p>
        </div>
        <div className="card">
          <Award size={22} color="#F2A900" />
          <h2 style={{ margin: '0.5rem 0 0.2rem', fontSize: '1.75rem' }}>{attempts.length}</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Quizzes Completed</p>
        </div>
      </div>

      <div className="grid-2">
        <section className="card">
          <h2 style={{ marginTop: 0, fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Bookmark size={18} color="#0B1E47" /> Bookmarked Topics
          </h2>
          {!bookmarks.length ? (
            <p style={{ color: 'var(--text-secondary)' }}>
              No bookmarks yet. Open any <Link href="/o-level/physics" style={{ color: '#D99500', fontWeight: 600 }}>Physics topic</Link> to bookmark it.
            </p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {bookmarks.map((b, i) => (
                <li key={b.id || b.slug || i}>
                  <Link
                    href={isLightweight ? `/o-level/physics/${b.slug}` : `/o-level/${b.topics?.chapters?.subjects?.slug || 'physics'}/${b.topics?.slug}`}
                    style={{ color: '#0B1E47', fontWeight: 600 }}
                  >
                    {isLightweight ? b.title : b.topics?.title} →
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <h2 style={{ marginTop: 0, fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Award size={18} color="#F2A900" /> Recent Quiz Results
          </h2>
          {!attempts.length ? (
            <p style={{ color: 'var(--text-secondary)' }}>Take a topic quiz to see your scores here.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {attempts.map((a, i) => (
                <li key={a.id || i} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.4rem' }}>
                  <span>{isLightweight ? a.title : a.quizzes?.title || 'Topic Quiz'}</span>
                  <strong>{a.score}/{a.total_marks} ({a.percentage}%)</strong>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {personalNotes.length > 0 && (
        <section className="card" style={{ marginTop: '1.5rem' }}>
          <h2 style={{ marginTop: 0, fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <StickyNote size={18} color="#0284C7" /> Personal Revision Notes
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {personalNotes.map((pn, i) => (
              <div key={pn.id || pn.slug || i} style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-surface-muted)' }}>
                <Link
                  href={isLightweight ? `/o-level/physics/${pn.slug}` : `/o-level/${pn.topics?.chapters?.subjects?.slug || 'physics'}/${pn.topics?.slug}`}
                  style={{ fontWeight: 700, color: '#0B1E47' }}
                >
                  {isLightweight ? pn.title : pn.topics?.title}
                </Link>
                <p style={{ margin: '0.35rem 0 0', whiteSpace: 'pre-line', fontSize: '0.92rem' }}>{pn.content}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
