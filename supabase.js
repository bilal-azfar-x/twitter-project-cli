import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://kjlqnsrzywtyhkctyiuy.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtqbHFuc3J6eXd0eWhrY3R5aXV5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk0OTY4NDEsImV4cCI6MjA4NTA3Mjg0MX0.LMtHMQKxWyeA9U5M0DX3LhGL65h0D4kU8L8D25xSP1A';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  realtime: {
    enabled: false, // REQUIRED for RN CLI
  },
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});
