'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleReset = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        setSent(true);
        return;
      }
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      const { error: resetErr } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
      });
      if (resetErr) throw resetErr;
      setSent(true);
    } catch (err) {
      setError(err.message || 'Could not send reset email.');
    }
  };

  return (
    <div className="container" style={{ padding: '4rem 1rem', maxWidth: '440px' }}>
      <div className="card">
        <h1 style={{ margin: '0 0 0.35rem', fontSize: '1.65rem' }}>Reset Password</h1>
        <p style={{ margin: '0 0 1.25rem', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          Enter your registered email to receive a password reset link.
        </p>
        {error && <p style={{ color: 'var(--warning-border)' }}>{error}</p>}
        {sent ? (
          <p style={{ color: '#15803D', fontWeight: 600 }}>
            If an account exists for {email}, password reset instructions have been processed.
          </p>
        ) : (
          <form onSubmit={handleReset} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <input type="email" required className="input" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button type="submit" className="btn btn-primary">Send Reset Link</button>
          </form>
        )}
        <p style={{ marginTop: '1rem', fontSize: '0.88rem' }}>
          <Link href="/login" style={{ color: '#0B1E47', fontWeight: 600 }}>← Back to Sign In</Link>
        </p>
      </div>
    </div>
  );
}
