import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://kjlqnsrzywtyhkctyiuy.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_2Khl3P1X57u9_sXrMg6DrA_JQjmnBGF';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
