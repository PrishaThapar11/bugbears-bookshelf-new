import { redirect } from 'next/navigation';
import { createClient } from './supabase-server';

// Set ADMIN_EMAIL in .env.local and in Vercel (server-side only: no NEXT_PUBLIC_ prefix).
// The Supabase database policies check an email too, so keep the two the same.
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL ?? '').trim().toLowerCase();

// Call this at the top of anything admin-only
export async function requireAdmin() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const email = (user?.email ?? '').toLowerCase();
  if (!user || !ADMIN_EMAIL || email !== ADMIN_EMAIL) redirect('/login');
  return { supabase, user };
}
