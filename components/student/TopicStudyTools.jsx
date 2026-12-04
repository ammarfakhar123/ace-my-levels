'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bookmark, CheckCircle2, StickyNote, Save } from 'lucide-react';

export default function TopicStudyTools({
  topicId,
  noteId = null,
  isAuthenticated = false,
  initialBookmarked = false,
  initialCompleted = false,
  initialPersonalNote = '',
}) {
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [completed, setCompleted] = useState(initialCompleted);
  const [personalNote, setPersonalNote] = useState(initialPersonalNote);
  const [showNoteBox, setShowNoteBox] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  if (!isAuthenticated) {
    return (
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Sign in to bookmark this topic, track completion, and save personal revision notes.
        </span>
        <Link href="/login" className="btn btn-outline" style={{ padding: '0.4rem 0.9rem', fontSize: '0.85rem' }}>
          Student Sign In
        </Link>
      </div>
    );
  }

  const toggleBookmark = async () => {
    const res = await fetch('/api/student/bookmark', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topicId, noteId }),
    });
    if (res.ok) {
      const data = await res.json();
      setBookmarked(data.bookmarked);
      setStatusMsg(data.bookmarked ? 'Bookmarked!' : 'Bookmark removed.');
    }
  };

  const toggleComplete = async () => {
    const next = !completed;
    const res = await fetch('/api/student/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topicId, isCompleted: next }),
    });
    if (res.ok) {
      setCompleted(next);
      setStatusMsg(next ? 'Topic marked complete!' : 'Marked in progress.');
    }
  };

  const savePersonalNote = async () => {
    const res = await fetch('/api/student/personal-note', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topicId, content: personalNote }),
    });
    if (res.ok) {
      setStatusMsg('Personal note saved.');
    }
  };

  return (
    <div className="card" style={{ padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
        <button type="button" onClick={toggleBookmark} className={`btn ${bookmarked ? 'btn-primary' : 'btn-outline'}`} style={{ padding: '0.45rem 0.9rem', fontSize: '0.85rem' }}>
          <Bookmark size={15} /> {bookmarked ? 'Bookmarked' : 'Bookmark'}
        </button>

        <button type="button" onClick={toggleComplete} className={`btn ${completed ? 'btn-navy' : 'btn-outline'}`} style={{ padding: '0.45rem 0.9rem', fontSize: '0.85rem' }}>
          <CheckCircle2 size={15} /> {completed ? 'Completed' : 'Mark Completed'}
        </button>

        <button type="button" onClick={() => setShowNoteBox(!showNoteBox)} className="btn btn-outline" style={{ padding: '0.45rem 0.9rem', fontSize: '0.85rem' }}>
          <StickyNote size={15} /> Personal Notes
        </button>

        {statusMsg && <span style={{ fontSize: '0.85rem', color: 'var(--color-secondary)', marginLeft: 'auto' }}>{statusMsg}</span>}
      </div>

      {showNoteBox && (
        <div style={{ marginTop: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <textarea
            rows={4}
            className="textarea"
            value={personalNote}
            onChange={(e) => setPersonalNote(e.target.value)}
            placeholder="Write your personal revision reminders for this topic..."
          />
          <div>
            <button type="button" onClick={savePersonalNote} className="btn btn-primary" style={{ padding: '0.45rem 0.9rem', fontSize: '0.85rem' }}>
              <Save size={15} /> Save Note
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
