import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://vwyxemxaruofugdbmeca.supabase.co';
const supabaseAnonKey = 'sb_publishable_xl25-E6ER6_KtBHolwJPGA_yjDebepl';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
export default supabase;
