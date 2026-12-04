'use client';

import { useState } from 'react';
import { CheckCircle2, XCircle, Award } from 'lucide-react';

export default function TopicQuiz({ quiz, questions = [], isAuthenticated = false }) {
  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  if (!questions.length) return null;

  const totalMarks = questions.reduce((acc, q) => acc + (q.marks || 1), 0);
  const score = questions.reduce((acc, q) => {
    const chosenId = selected[q.id];
    const correctOpt = (q.question_options || []).find((o) => o.is_correct);
    return acc + (chosenId && correctOpt && chosenId === correctOpt.id ? (q.marks || 1) : 0);
  }, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (isAuthenticated && quiz?.id) {
      setSaving(true);
      try {
        const res = await fetch('/api/quizzes/attempt', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            quizId: quiz.id,
            answers: selected,
          }),
        });
        if (res.ok) {
          setSavedMsg('Quiz result saved to your Student Dashboard.');
        }
      } catch {
        // Non-blocking feedback
      } finally {
        setSaving(false);
      }
    }
  };

  const resetQuiz = () => {
    setSelected({});
    setSubmitted(false);
    setSavedMsg('');
  };

  return (
    <form onSubmit={handleSubmit} className="card" id="practice" style={{ marginTop: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '1.25rem' }}>{quiz?.title || 'Topic Practice Quiz'}</h3>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            Test your understanding ({questions.length} questions).
          </p>
        </div>
        {submitted && (
          <span className="badge badge-accent" style={{ fontSize: '0.9rem' }}>
            <Award size={15} /> Score: {score} / {totalMarks} ({Math.round((score / totalMarks) * 100)}%)
          </span>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {questions.map((q, idx) => {
          const chosenId = selected[q.id];
          return (
            <fieldset key={q.id} style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem' }}>
              <legend style={{ fontWeight: 600, padding: '0 0.4rem' }}>
                Q{idx + 1}. {q.prompt}
              </legend>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
                {(q.question_options || []).map((opt) => {
                  const isChosen = chosenId === opt.id;
                  let borderColor = 'var(--border-color)';
                  let bg = 'var(--bg-surface)';
                  if (submitted) {
                    if (opt.is_correct) {
                      borderColor = 'var(--tip-border)';
                      bg = 'var(--tip-bg)';
                    } else if (isChosen && !opt.is_correct) {
                      borderColor = 'var(--warning-border)';
                      bg = 'var(--warning-bg)';
                    }
                  }
                  return (
                    <label
                      key={opt.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        padding: '0.6rem 0.85rem',
                        borderRadius: 'var(--radius-sm)',
                        border: `1px solid ${borderColor}`,
                        backgroundColor: bg,
                        cursor: submitted ? 'default' : 'pointer',
                      }}
                    >
                      <input
                        type="radio"
                        name={`q-${q.id}`}
                        value={opt.id}
                        checked={isChosen}
                        disabled={submitted}
                        onChange={() => setSelected((prev) => ({ ...prev, [q.id]: opt.id }))}
                      />
                      <span><strong>{opt.option_label}.</strong> {opt.option_text}</span>
                      {submitted && opt.is_correct && <CheckCircle2 size={16} color="#16A34A" style={{ marginLeft: 'auto' }} />}
                      {submitted && isChosen && !opt.is_correct && <XCircle size={16} color="#DC2626" style={{ marginLeft: 'auto' }} />}
                    </label>
                  );
                })}
              </div>
              {submitted && q.explanation && (
                <p style={{ margin: '0.75rem 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  <strong>Explanation:</strong> {q.explanation}
                </p>
              )}
            </fieldset>
          );
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
        {!submitted ? (
          <button type="submit" className="btn btn-primary" disabled={saving}>
            Check Answers
          </button>
        ) : (
          <button type="button" className="btn btn-outline" onClick={resetQuiz}>
            Retake Quiz
          </button>
        )}
        {savedMsg && <span style={{ fontSize: '0.875rem', color: 'var(--tip-border)', fontWeight: 600 }}>{savedMsg}</span>}
        {!isAuthenticated && submitted && (
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Sign in to save quiz scores to your Student Dashboard.
          </span>
        )}
      </div>
    </form>
  );
}
