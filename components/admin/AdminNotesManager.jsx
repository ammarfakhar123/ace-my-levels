'use client';

import { useState } from 'react';
import TiptapEditor from './TiptapEditor';
import { Save, CheckCircle2 } from 'lucide-react';

export default function AdminNotesManager({ topics = [], initialNotes = [], canPublish = false }) {
  const [notes, setNotes] = useState(initialNotes);
  const [selectedId, setSelectedId] = useState('');
  const [topicId, setTopicId] = useState(topics[0]?.id || '');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [richHtml, setRichHtml] = useState('');
  const [status, setStatus] = useState('draft');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  const loadNote = (n) => {
    setSelectedId(n.id);
    setTopicId(n.topic_id);
    setTitle(n.title);
    setSummary(n.summary || '');
    setRichHtml(n.rich_html || `<p>${n.plain_text_body || ''}</p>`);
    setStatus(n.status);
    setFeedback('');
  };

  const resetNew = () => {
    setSelectedId('');
    setTitle('');
    setSummary('');
    setRichHtml('<p></p>');
    setStatus('draft');
    setFeedback('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback('');
    try {
      const res = await fetch('/api/admin/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selectedId || undefined,
          topicId,
          title,
          summary,
          richHtml,
          status,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');

      setFeedback(`Saved "${data.note.title}" (${data.note.status}).`);
      setNotes((prev) => {
        const exists = prev.some((x) => x.id === data.note.id);
        return exists ? prev.map((x) => (x.id === data.note.id ? data.note : x)) : [data.note, ...prev];
      });
      setSelectedId(data.note.id);
    } catch (err) {
      setFeedback(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid-2" style={{ alignItems: 'start' }}>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Existing Notes ({notes.length})</h2>
          <button type="button" onClick={resetNew} className="btn btn-outline" style={{ padding: '0.35rem 0.75rem', fontSize: '0.85rem' }}>
            + New Note
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '520px', overflowY: 'auto' }}>
          {notes.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => loadNote(n)}
              style={{
                textAlign: 'left',
                padding: '0.75rem',
                borderRadius: 'var(--radius-sm)',
                border: selectedId === n.id ? '2px solid var(--color-secondary)' : '1px solid var(--border-color)',
                backgroundColor: 'var(--bg-surface-muted)',
                color: 'var(--text-primary)',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                <strong>{n.title}</strong>
                <span className="badge">{n.status}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSave} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.25rem' }}>{selectedId ? 'Edit Note' : 'Create Note'}</h2>

        <div>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.88rem' }}>Topic</label>
          <select className="select" value={topicId} onChange={(e) => setTopicId(e.target.value)} required>
            {topics.map((t) => (
              <option key={t.id} value={t.id}>{t.topic_number ? `${t.topic_number}: ` : ''}{t.title}</option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.88rem' }}>Note Title</label>
          <input type="text" className="input" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.88rem' }}>Summary</label>
          <input type="text" className="input" value={summary} onChange={(e) => setSummary(e.target.value)} />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.88rem' }}>Rich Content (Tiptap)</label>
          <TiptapEditor key={selectedId || 'new'} value={richHtml} onChange={setRichHtml} />
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.88rem' }}>Publishing Status</label>
          <select className="select" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="draft">Draft</option>
            <option value="in_review">Submit for Review</option>
            {canPublish && <option value="published">Published</option>}
            <option value="archived">Archived</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary" disabled={saving}>
          <Save size={16} /> {saving ? 'Saving...' : 'Save Note'}
        </button>

        {feedback && (
          <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-secondary)', fontWeight: 600 }}>
            <CheckCircle2 size={16} /> {feedback}
          </p>
        )}
      </form>
    </div>
  );
}
