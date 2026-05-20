import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let _anonClient: SupabaseClient | null = null;

function requireEnv(name: string): string {
  const val = process.env[name];
  if (!val) throw new Error(`Missing ${name} env var — check .env or .dev.vars`);
  return val;
}

export function getSupabaseClient(): SupabaseClient {
  if (!_anonClient) {
    _anonClient = createClient(requireEnv("SUPABASE_URL"), requireEnv("SUPABASE_ANON_KEY"), {
      auth: { persistSession: false },
    });
  }
  return _anonClient;
}

export function getServiceClient() {
  return createClient(requireEnv("SUPABASE_URL"), requireEnv("SUPABASE_SERVICE_ROLE_KEY"), {
    auth: { persistSession: false },
  });
}
