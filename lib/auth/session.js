import { createServerSupabaseClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export const STAFF_ROLES = ['super_admin', 'admin', 'content_editor'];
export const ADMIN_ROLES = ['super_admin', 'admin'];

export async function getCurrentUserWithProfile() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return { user: null, profile: null, role: 'guest' };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { user: null, profile: null, role: 'guest' };
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*, roles(id, name, display_name)')
    .eq('id', user.id)
    .single();

  return {
    user,
    profile,
    role: profile?.roles?.name || 'student',
  };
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
