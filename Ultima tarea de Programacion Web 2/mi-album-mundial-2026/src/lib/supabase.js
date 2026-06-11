import {createClient} from "@supabase/supabase-js";
// credenciales que de obtienen de supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
console.log
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
export const supabase = createClient(supabaseUrl, supabaseAnonKey)