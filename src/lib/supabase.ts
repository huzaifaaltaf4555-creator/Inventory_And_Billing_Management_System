import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://nqokvdjfgiyumsnyhjxe.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5xb2t2ZGpmZ2l5dW1zbnloanhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM5ODU5MTMsImV4cCI6MjA3OTU2MTkxM30.NGkasWKBdaBEiwR5QuKwAJt8Fu5Aq_Tt_jCrOZuJDbE';

export const supabase = createClient(supabaseUrl, supabaseKey);