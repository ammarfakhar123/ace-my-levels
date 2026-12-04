'use client';

import { useState } from 'react';
import { RotateCw, ChevronLeft, ChevronRight } from 'lucide-react';

export default function FlashcardDeck({ flashcards = [] }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (!flashcards.length) return null;

  const card = flashcards[index];

  const prev = () => {
    setFlipped(false);
    setIndex((i) => (i === 0 ? flashcards.length - 1 : i - 1));
  };

  const next = () => {
    setFlipped(false);
    setIndex((i) => (i === flashcards.length - 1 ? 0 : i + 1));
  };

  return (
    <div className="card" style={{ marginTop: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <h3 style={{ margin: 0, fontSize: '1.15rem' }}>Flashcards ({index + 1} / {flashcards.length})</h3>
        <button type="button" className="btn btn-outline" onClick={() => setFlipped(!flipped)} style={{ padding: '0.35rem 0.75rem', fontSize: '0.85rem' }}>
          <RotateCw size={14} /> Flip Card
        </button>
      </div>

      <button
        type="button"
        onClick={() => setFlipped(!flipped)}
        style={{
          width: '100%',
          minHeight: '140px',
          padding: '1.5rem',
          borderRadius: 'var(--radius-md)',
          border: '2px dashed var(--border-strong)',
          backgroundColor: flipped ? 'var(--tip-bg)' : 'var(--info-bg)',
          color: 'var(--text-primary)',
          cursor: 'pointer',
          textAlign: 'center',
          fontSize: '1.05rem',
          fontWeight: 600,
        }}
      >
        <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
          {flipped ? 'Answer' : 'Question (click to reveal)'}
        </div>
        {flipped ? card.back_text : card.front_text}
      </button>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem' }}>
        <button type="button" className="btn btn-outline" onClick={prev}>
          <ChevronLeft size={16} /> Previous
        </button>
        <button type="button" className="btn btn-outline" onClick={next}>
          Next <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
