import { createClient } from '@supabase/supabase-js';
export const supabaseUrl = 'https://oiiovlhvuoeatbrcfpey.supabase.co';
const supabaseKey =
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9paW92bGh2dW9lYXRicmNmcGV5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMxNzAxOTQsImV4cCI6MjA2ODc0NjE5NH0.SrU1PmbImuAFyNE7LPAoDEtsWNq_qVQBFzi1V4MI1qM';
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
