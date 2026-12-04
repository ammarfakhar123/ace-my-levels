import { requireAuthenticatedUser } from '@/lib/auth/session';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { buildPageMetadata } from '@/lib/seo/metadata';
import LogoutButton from '@/components/common/LogoutButton';
import StudentDashboardClient from '@/components/student/StudentDashboardClient';

export const metadata = buildPageMetadata({
  title: 'Student Dashboard',
  description: 'Your AceMyLevels learning progress, bookmarks, personal notes, and quiz results.',
  path: '/dashboard',
  noIndex: true,
});

export default async function StudentDashboardPage() {
  const { user, profile, role, mode } = await requireAuthenticatedUser('/login');
  const supabase = mode === 'supabase' ? await createServerSupabaseClient() : null;

  let bookmarks = [];
  let completedCount = 0;
  let attempts = [];
  let personalNotes = [];

  if (supabase && user) {
    const [bmRes, progRes, attRes, pnRes] = await Promise.all([
      supabase.from('bookmarks').select('*, topics(title, slug, chapters(subjects(slug)))').eq('user_id', user.id).order('created_at', { ascending: false }),
      supabase.from('student_progress').select('is_completed').eq('user_id', user.id),
      supabase.from('quiz_attempts').select('*, quizzes(title, slug)').eq('user_id', user.id).order('completed_at', { ascending: false }).limit(10),
      supabase.from('personal_notes').select('*, topics(title, slug, chapters(subjects(slug)))').eq('user_id', user.id).order('updated_at', { ascending: false }),
    ]);
    bookmarks = bmRes.data || [];
    completedCount = (progRes.data || []).filter((p) => p.is_completed).length;
    attempts = attRes.data || [];
    personalNotes = pnRes.data || [];
  }

  return (
    <div className="container" style={{ padding: '2.5rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <span className="badge">{role}</span>
          <h1 style={{ margin: '0.4rem 0 0.25rem', fontSize: '1.85rem' }}>
            Welcome back, {profile?.full_name || user?.email}
          </h1>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            Track your O Level &amp; IGCSE revision progress.
          </p>
        </div>
        <LogoutButton />
      </div>

      <StudentDashboardClient
        dbBookmarks={bookmarks}
        dbCompletedCount={completedCount}
        dbAttempts={attempts}
        dbPersonalNotes={personalNotes}
        isLightweight={!supabase}
      />
    </div>
  );
}
