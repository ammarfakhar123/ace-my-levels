'use client';

import { useEffect, useState } from 'react';
import { Bookmark, CheckCircle2, StickyNote, Save } from 'lucide-react';

export default function TopicStudyTools({
  topicId,
  topicSlug = '',
  topicTitle = '',
  noteId = null,
}) {
  const [bookmarked, setBookmarked] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [personalNote, setPersonalNote] = useState('');
  const [showNoteBox, setShowNoteBox] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined' || !topicSlug) return;
    try {
      const bms = JSON.parse(window.localStorage.getItem('aml_bookmarks') || '[]');
      setBookmarked(bms.some((b) => b.slug === topicSlug));

      const comp = JSON.parse(window.localStorage.getItem('aml_completed') || '[]');
      setCompleted(comp.includes(topicSlug));

      const notes = JSON.parse(window.localStorage.getItem('aml_personal_notes') || '{}');
      if (notes[topicSlug]?.content) setPersonalNote(notes[topicSlug].content);
    } catch {
      // Ignore storage errors
    }
  }, [topicSlug]);

  const toggleBookmark = async () => {
    try {
      const res = await fetch('/api/student/bookmark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicId, noteId }),
      });
      if (res.ok) {
        const data = await res.json();
        setBookmarked(data.bookmarked);
        setStatusMsg(data.bookmarked ? 'Bookmarked!' : 'Bookmark removed.');
        return;
      }
    } catch {
      // Fall back to browser storage
    }

    const bms = JSON.parse(window.localStorage.getItem('aml_bookmarks') || '[]');
    const exists = bms.some((b) => b.slug === topicSlug);
    const updated = exists ? bms.filter((b) => b.slug !== topicSlug) : [{ slug: topicSlug, title: topicTitle }, ...bms];
    window.localStorage.setItem('aml_bookmarks', JSON.stringify(updated));
    setBookmarked(!exists);
    setStatusMsg(!exists ? 'Bookmarked!' : 'Bookmark removed.');
  };

  const toggleComplete = async () => {
    const next = !completed;
    try {
      const res = await fetch('/api/student/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicId, isCompleted: next }),
      });
      if (res.ok) {
        setCompleted(next);
        setStatusMsg(next ? 'Topic marked complete!' : 'Marked in progress.');
        return;
      }
    } catch {
      // Fall back to browser storage
    }

    const comp = JSON.parse(window.localStorage.getItem('aml_completed') || '[]');
    const updated = next ? Array.from(new Set([...comp, topicSlug])) : comp.filter((s) => s !== topicSlug);
    window.localStorage.setItem('aml_completed', JSON.stringify(updated));
    setCompleted(next);
    setStatusMsg(next ? 'Topic marked complete!' : 'Marked in progress.');
  };

  const savePersonalNote = async () => {
    try {
      const res = await fetch('/api/student/personal-note', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topicId, content: personalNote }),
      });
      if (res.ok) {
        setStatusMsg('Personal note saved.');
        return;
      }
    } catch {
      // Fall back to browser storage
    }

    const notes = JSON.parse(window.localStorage.getItem('aml_personal_notes') || '{}');
    notes[topicSlug] = { title: topicTitle, content: personalNote };
    window.localStorage.setItem('aml_personal_notes', JSON.stringify(notes));
    setStatusMsg('Personal note saved.');
  };

  return (
    <div className="card" style={{ padding: '0.85rem 1.15rem', marginBottom: '1.25rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
        <button type="button" onClick={toggleBookmark} className={`btn ${bookmarked ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '0.4rem 0.85rem', fontSize: '0.84rem' }}>
          <Bookmark size={15} /> {bookmarked ? 'Bookmarked' : 'Bookmark'}
        </button>

        <button type="button" onClick={toggleComplete} className={`btn ${completed ? 'btn-navy' : 'btn-outline'}`} style={{ padding: '0.4rem 0.85rem', fontSize: '0.84rem' }}>
          <CheckCircle2 size={15} /> {completed ? 'Completed' : 'Mark Completed'}
        </button>

        <button type="button" onClick={() => setShowNoteBox(!showNoteBox)} className="btn btn-outline" style={{ padding: '0.4rem 0.85rem', fontSize: '0.84rem' }}>
          <StickyNote size={15} /> Personal Notes
        </button>

        {statusMsg && <span style={{ fontSize: '0.84rem', color: '#15803D', fontWeight: 600, marginLeft: 'auto' }}>{statusMsg}</span>}
      </div>

      {showNoteBox && (
        <div style={{ marginTop: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <textarea
            rows={3}
            className="textarea"
            value={personalNote}
            onChange={(e) => setPersonalNote(e.target.value)}
            placeholder="Write your personal revision reminders for this topic..."
          />
          <div>
            <button type="button" onClick={savePersonalNote} className="btn btn-primary" style={{ padding: '0.4rem 0.85rem', fontSize: '0.84rem' }}>
              <Save size={15} /> Save Note
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
