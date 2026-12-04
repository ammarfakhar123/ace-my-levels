'use client';

import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/session', { method: 'DELETE' });
      if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        const { createClient } = await import('@/lib/supabase/client');
        const supabase = createClient();
        await supabase.auth.signOut();
      }
    } catch {
      // Ignore client signout error
    }
    router.push('/');
    router.refresh();
  };

  return (
    <button type="button" onClick={handleLogout} className="btn btn-outline">
      <LogOut size={16} /> Sign Out
    </button>
  );
}
