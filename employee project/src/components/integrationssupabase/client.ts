import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://nffjvjulrnqxwnibyfhe.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5mZmp2anVscm5xeHduaWJ5ZmhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ1NDUxODQsImV4cCI6MjA4MDEyMTE4NH0.6pdy1oKFIL8VU60B-nrR50f5hA1NN8WUQ4z9FIbLRE';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
