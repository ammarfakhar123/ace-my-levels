import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL || 'admin@acemylevels.com';
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || 'ChangeMeStrongPassword123!';
const ADMIN_NAME = process.env.SEED_ADMIN_NAME || 'Super Admin';

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function main() {
  const { data: role } = await supabase
    .from('roles')
    .select('id')
    .eq('name', 'super_admin')
    .single();

  if (!role) {
    throw new Error('Roles table not seeded. Run supabase/seed.sql first.');
  }

  const { data: existingList } = await supabase.auth.admin.listUsers();
  const existingUser = existingList?.users?.find(
    (u) => u.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );

  let userId;
  if (existingUser) {
    userId = existingUser.id;
    console.log(`Found existing user ${ADMIN_EMAIL} (${userId}). Promoting to super_admin...`);
  } else {
    const { data: created, error } = await supabase.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      email_confirm: true,
      user_metadata: { full_name: ADMIN_NAME },
    });
    if (error) throw error;
    userId = created.user.id;
    console.log(`Created admin user ${ADMIN_EMAIL} (${userId}).`);
  }

  const { error: profileErr } = await supabase.from('profiles').upsert({
    id: userId,
    role_id: role.id,
    full_name: ADMIN_NAME,
    email: ADMIN_EMAIL,
    is_active: true,
  });

  if (profileErr) throw profileErr;
  console.log('✓ Super Admin profile configured successfully.');
}

main().catch((err) => {
  console.error('Admin creation failed:', err);
  process.exit(1);
});
