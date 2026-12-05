import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

let supabase = null;

if (!supabaseUrl || !supabaseAnonKey || supabaseUrl.includes('your_supabase')) {
  console.warn('Supabase credentials missing or placeholder. Running with local fallback mode.');
} else {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

export { supabase };