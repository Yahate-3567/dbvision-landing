// lib/supabase.ts
// Client Supabase côté browser (anon key) et côté serveur (service role)

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

/** Client public (browser) */
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/** Client admin côté serveur uniquement */
export const getServiceClient = () =>
  createClient(supabaseUrl, process.env.SUPABASE_SERVICE_ROLE_KEY!);
