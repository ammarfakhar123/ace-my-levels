import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';

const SESSION_COOKIE_NAME = 'aml_session';

async function verifyEdgeSession(token) {
  if (!token || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  try {
    const secret = process.env.AUTH_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || 'acemylevels-lightweight-session-key-2026';
    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );
    const mac = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(data));
    const expected = btoa(String.fromCharCode(...new Uint8Array(mac)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
    if (sig !== expected) return null;

    const padded = data.replace(/-/g, '+').replace(/_/g, '/');
    const parsed = JSON.parse(atob(padded));
    if (parsed.exp && Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function updateSession(request) {
  let supabaseResponse = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const pathname = request.nextUrl.pathname;

  let user = null;
  let roleName = 'guest';

  if (url && key) {
    try {
      const supabase = createServerClient(url, key, {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
            supabaseResponse = NextResponse.next({ request });
            cookiesToSet.forEach(({ name, value, options }) =>
              supabaseResponse.cookies.set(name, value, options)
            );
          },
        },
      });

      const { data } = await supabase.auth.getUser();
      if (data?.user) {
        user = data.user;
        const { data: profile } = await supabase
          .from('profiles')
          .select('roles(name)')
          .eq('id', user.id)
          .maybeSingle();
        roleName = profile?.roles?.name || 'student';
      }
    } catch {
      // Fall back to lightweight cookie below
    }
  }

  if (!user) {
    const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    const lightweight = await verifyEdgeSession(token);
    if (lightweight) {
      user = lightweight;
      roleName = lightweight.role || 'student';
    }
  }

  if (pathname.startsWith('/dashboard') && !user) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/login';
    loginUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    if (!user) {
      const adminLoginUrl = request.nextUrl.clone();
      adminLoginUrl.pathname = '/admin/login';
      adminLoginUrl.searchParams.set('next', pathname);
      return NextResponse.redirect(adminLoginUrl);
    }

    if (!['super_admin', 'admin', 'content_editor'].includes(roleName)) {
      const homeUrl = request.nextUrl.clone();
      homeUrl.pathname = '/dashboard';
      return NextResponse.redirect(homeUrl);
    }
  }

  return supabaseResponse;
}
