import Link from 'next/link';
import { Bookmark, CheckCircle2, Award, StickyNote } from 'lucide-react';
import { requireAuthenticatedUser } from '@/lib/auth/session';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { buildPageMetadata } from '@/lib/seo/metadata';
import LogoutButton from '@/components/common/LogoutButton';

export const metadata = buildPageMetadata({
  title: 'Student Dashboard',
  description: 'Your AceMyLevels learning progress, bookmarks, personal notes, and quiz results.',
  path: '/dashboard',
  noIndex: true,
});

export default async function StudentDashboardPage() {
  const { user, profile, role } = await requireAuthenticatedUser('/login');
  const supabase = await createServerSupabaseClient();

  const [
    { data: bookmarks },
    { data: progress },
    { data: attempts },
    { data: personalNotes },
  ] = await Promise.all([
    supabase.from('bookmarks').select('*, topics(title, slug, chapters(subjects(slug)))').eq('user_id', user.id).order('created_at', { ascending: false }),
    supabase.from('student_progress').select('*, topics(title, slug, chapters(subjects(slug)))').eq('user_id', user.id).order('last_visited_at', { ascending: false }),
    supabase.from('quiz_attempts').select('*, quizzes(title, slug)').eq('user_id', user.id).order('completed_at', { ascending: false }).limit(10),
    supabase.from('personal_notes').select('*, topics(title, slug, chapters(subjects(slug)))').eq('user_id', user.id).order('updated_at', { ascending: false }),
  ]);

  const completedCount = (progress || []).filter((p) => p.is_completed).length;

  return (
    <div className="container" style={{ padding: '2.5rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <span className="badge">{role}</span>
          <h1 style={{ margin: '0.4rem 0 0.25rem', fontSize: '1.85rem' }}>
            Welcome back, {profile?.full_name || user.email}
          </h1>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            Track your O Level &amp; IGCSE revision progress in real time.
          </p>
        </div>
        <LogoutButton />
      </div>

      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <CheckCircle2 size={22} color="#16A34A" />
          <h2 style={{ margin: '0.5rem 0 0.2rem', fontSize: '1.75rem' }}>{completedCount}</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Topics Completed</p>
        </div>
        <div className="card">
          <Bookmark size={22} color="#6D28D9" />
          <h2 style={{ margin: '0.5rem 0 0.2rem', fontSize: '1.75rem' }}>{(bookmarks || []).length}</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Bookmarked Topics</p>
        </div>
        <div className="card">
          <Award size={22} color="#F59E0B" />
          <h2 style={{ margin: '0.5rem 0 0.2rem', fontSize: '1.75rem' }}>{(attempts || []).length}</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Quizzes Completed</p>
        </div>
      </div>

      <div className="grid-2">
        <section className="card">
          <h2 style={{ marginTop: 0, fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Bookmark size={18} color="#6D28D9" /> Bookmarked Topics
          </h2>
          {!bookmarks?.length ? (
            <p style={{ color: 'var(--text-secondary)' }}>No bookmarks yet. Open any Physics topic to bookmark it.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {bookmarks.map((b) => (
                <li key={b.id}>
                  <Link href={`/o-level/${b.topics?.chapters?.subjects?.slug || 'physics'}/${b.topics?.slug}`} style={{ color: 'var(--color-secondary)', fontWeight: 600 }}>
                    {b.topics?.title} →
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <h2 style={{ marginTop: 0, fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Award size={18} color="#F59E0B" /> Recent Quiz Results
          </h2>
          {!attempts?.length ? (
            <p style={{ color: 'var(--text-secondary)' }}>Take a topic quiz to see your scores here.</p>
          ) : (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {attempts.map((a) => (
                <li key={a.id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.4rem' }}>
                  <span>{a.quizzes?.title || 'Topic Quiz'}</span>
                  <strong>{a.score}/{a.total_marks} ({a.percentage}%)</strong>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {personalNotes?.length > 0 && (
        <section className="card" style={{ marginTop: '1.5rem' }}>
          <h2 style={{ marginTop: 0, fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <StickyNote size={18} color="#0EA5E9" /> Personal Revision Notes
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {personalNotes.map((pn) => (
              <div key={pn.id} style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-surface-muted)' }}>
                <Link href={`/o-level/${pn.topics?.chapters?.subjects?.slug || 'physics'}/${pn.topics?.slug}`} style={{ fontWeight: 700, color: 'var(--color-primary)' }}>
                  {pn.topics?.title}
                </Link>
                <p style={{ margin: '0.35rem 0 0', whiteSpace: 'pre-line', fontSize: '0.92rem' }}>{pn.content}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
