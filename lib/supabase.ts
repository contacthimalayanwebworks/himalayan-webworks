import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const supabase = (supabaseUrl && supabaseKey)
  ? createClient(supabaseUrl, supabaseKey)
  : null

// Types for our database
export interface Lead {
  id?: number
  name: string
  email: string
  phone: string
  business_type: string
  budget: string
  message: string
  status: 'new' | 'contacted' | 'qualified' | 'closed'
  created_at?: string
}
