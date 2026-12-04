'use client';

import { useState } from 'react';
import { CheckCircle2, XCircle, Award } from 'lucide-react';

export default function TopicQuiz({ quiz, questions = [] }) {
  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!questions.length) return null;

  const totalMarks = questions.reduce((acc, q) => acc + (q.marks || 1), 0);
  const score = questions.reduce((acc, q) => {
    const chosenId = selected[q.id];
    const correctOpt = (q.question_options || []).find((o) => o.is_correct);
    return acc + (chosenId && correctOpt && chosenId === correctOpt.id ? (q.marks || 1) : 0);
  }, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetQuiz = () => {
    setSelected({});
    setSubmitted(false);
  };

  return (
    <form onSubmit={handleSubmit} className="card" id="practice" style={{ marginTop: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{quiz?.title || 'Topic Practice Quiz'}</h3>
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

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {questions.map((q, idx) => {
          const chosenId = selected[q.id];
          return (
            <fieldset key={q.id} style={{ border: '1px solid var(--border-light)', borderRadius: 'var(--radius-sm)', padding: '0.9rem' }}>
              <legend style={{ fontWeight: 600, padding: '0 0.4rem' }}>
                Q{idx + 1}. {q.prompt}
              </legend>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginTop: '0.45rem' }}>
                {(q.question_options || []).map((opt) => {
                  const isChosen = chosenId === opt.id;
                  let borderColor = 'var(--border-light)';
                  let bg = '#FFFFFF';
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
                        padding: '0.55rem 0.8rem',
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
                      {submitted && opt.is_correct && <CheckCircle2 size={16} color="#15803D" style={{ marginLeft: 'auto' }} />}
                      {submitted && isChosen && !opt.is_correct && <XCircle size={16} color="#B91C1C" style={{ marginLeft: 'auto' }} />}
                    </label>
                  );
                })}
              </div>
              {submitted && q.explanation && (
                <p style={{ margin: '0.65rem 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  <strong>Explanation:</strong> {q.explanation}
                </p>
              )}
            </fieldset>
          );
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '1rem' }}>
        {!submitted ? (
          <button type="submit" className="btn btn-primary">
            Check Answers
          </button>
        ) : (
          <button type="button" className="btn btn-outline" onClick={resetQuiz}>
            Retake Quiz
          </button>
        )}
      </div>
    </form>
  );
}
