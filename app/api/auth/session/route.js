import { NextResponse } from 'next/server';
import { isSupabaseConfigured, createServerSupabaseClient } from '@/lib/supabase/server';
import { signSessionToken, verifySessionToken, SESSION_COOKIE_NAME, getAdminCredentials } from '@/lib/auth/lightweight';
import { cookies } from 'next/headers';

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const lightweightUser = verifySessionToken(token);
  if (lightweightUser) {
    return NextResponse.json({ user: lightweightUser });
  }
  return NextResponse.json({ user: null });
}

export async function POST(request) {
  const { action = 'login', email = '', password = '', fullName = '', portal = 'student' } = await request.json();
  const cleanEmail = String(email).trim().toLowerCase();

  if (!cleanEmail || !password) {
    return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
  }

  // If Supabase is explicitly configured and working, use it
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createServerSupabaseClient();
      if (action === 'register') {
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: { data: { full_name: fullName || cleanEmail.split('@')[0] } },
        });
        if (!error && data?.user) {
          return NextResponse.json({ ok: true, mode: 'supabase', message: 'Account created! Check email or sign in.' });
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
        if (!error && data?.user) {
          return NextResponse.json({ ok: true, mode: 'supabase', user: data.user });
        }
      }
    } catch {
      // Fall through to lightweight Vercel-ready auth
    }
  }

  // Lightweight Out-of-the-Box Vercel Auth
  const adminCreds = getAdminCredentials();
  let role = 'student';
  let name = fullName || cleanEmail.split('@')[0];

  if (portal === 'admin') {
    if (cleanEmail !== adminCreds.email.toLowerCase() || password !== adminCreds.password) {
      return NextResponse.json(
        { error: `Invalid admin credentials. Default: ${adminCreds.email} / ${adminCreds.password}` },
        { status: 401 }
      );
    }
    role = 'super_admin';
    name = adminCreds.name;
  } else if (cleanEmail === adminCreds.email.toLowerCase() && password === adminCreds.password) {
    role = 'super_admin';
    name = adminCreds.name;
  }

  const sessionUser = {
    id: `user-${Buffer.from(cleanEmail).toString('hex').slice(0, 16)}`,
    email: cleanEmail,
    full_name: name,
    role,
  };

  const token = signSessionToken(sessionUser);
  const res = NextResponse.json({ ok: true, mode: 'lightweight', user: sessionUser });
  res.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 7 * 24 * 60 * 60,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SESSION_COOKIE_NAME);
  return res;
}
