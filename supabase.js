
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://jkubuixovcyboolqdvei.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_C49h36ud7MPM5G3BZ9PurA_XEk20raU';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
