import { createClient } from '@supabase/supabase-js'

// const supabaseUrl = process.env.SUPABASE_URL
// const supabaseKey = process.env.SUPABASE_KEY

const supabaseUrl = "https://ojucakyzqgosmbdioxzz.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9qdWNha3l6cWdvc21iZGlveHp6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1Njc5NzMsImV4cCI6MjA5MjE0Mzk3M30.V5JnYajdgmNRW5M_KZd7ALKuaro1maaW5xhOV4ILyGU"

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables')
}

const supabase = createClient(supabaseUrl, supabaseKey)

export default supabase