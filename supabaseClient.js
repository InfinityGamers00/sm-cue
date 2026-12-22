import { createClient } from '@supabase/supabase-js'

// If using Next.js, use process.env.NEXT_PUBLIC_...
// If using Vite/React, use import.meta.env.VITE_...
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
