import { createServerSupabaseClient } from '@/lib/supabase/server';
import { verifySessionToken, SESSION_COOKIE_NAME } from '@/lib/auth/lightweight';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export const STAFF_ROLES = ['super_admin', 'admin', 'content_editor'];
export const ADMIN_ROLES = ['super_admin', 'admin'];

export async function getCurrentUserWithProfile() {
  const supabase = await createServerSupabaseClient();
  if (supabase) {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*, roles(id, name, display_name)')
          .eq('id', user.id)
          .single();

        return {
          user,
          profile,
          role: profile?.roles?.name || 'student',
          mode: 'supabase',
        };
      }
    } catch {
      // Fall through to lightweight cookie
    }
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const lightweightUser = verifySessionToken(token);

  if (lightweightUser) {
    return {
      user: lightweightUser,
      profile: {
        id: lightweightUser.id,
        full_name: lightweightUser.full_name,
        email: lightweightUser.email,
      },
      role: lightweightUser.role || 'student',
      mode: 'lightweight',
    };
  }

  return { user: null, profile: null, role: 'guest', mode: 'lightweight' };
}

export async function requireAuthenticatedUser(redirectTo = '/login') {
  const session = await getCurrentUserWithProfile();
  if (!session.user) {
    redirect(redirectTo);
  }
  return session;
}

export async function requireStaffUser() {
  const session = await getCurrentUserWithProfile();
  if (!session.user) {
    redirect('/admin/login');
  }
  if (!STAFF_ROLES.includes(session.role)) {
    redirect('/dashboard');
  }
  return session;
}

export async function requireAdminUser() {
  const session = await requireStaffUser();
  if (!ADMIN_ROLES.includes(session.role)) {
    redirect('/admin');
  }
  return session;
}
