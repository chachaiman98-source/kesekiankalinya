
import { createClient } from '@supabase/supabase-js';

// Kredensial Supabase
const supabaseUrl = 'https://gcwixyghtfvedhtjovyw.supabase.co';
const supabaseAnonKey = 'sb_publishable_tLwEeNU9Qawm91YxPA3VIg_q2OxaKpL';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
