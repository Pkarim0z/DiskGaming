import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function supabase() {
  if (!url || !anonKey) throw new Error('Configure Supabase environment variables first.');
  return createClient(url, anonKey);
}
