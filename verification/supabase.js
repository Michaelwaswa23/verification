// supabase.js
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

/**
 * Replace these values with your Supabase project values.
 * Keep this file local and do not share your anon key publicly.
 */
const SUPABASE_URL = 'https://stmzffjvxaxehyngfyea.supabase.co'   // <-- replace
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN0bXpmZmp2eGF4ZWh5bmdmeWVhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzA3OTk5ODgsImV4cCI6MjA4NjM3NTk4OH0.-bGe-SS5Vsdj_7ZYDXx2UaP8wj7U-G_L_2gGdqWYsDU'                // <-- replace

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)