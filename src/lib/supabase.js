import { createClient as createSupabaseJsClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let hasWarnedMissingConfig = false;

export function isSupabaseConfigured() {
  if (!supabaseUrl || !supabaseAnonKey) {
    return false;
  }

  const isPlaceholderUrl = supabaseUrl.includes("your-project-id.supabase.co");
  const isPlaceholderKey = supabaseAnonKey === "your-supabase-anon-key";
  const hasValidProtocol =
    supabaseUrl.startsWith("https://") || supabaseUrl.startsWith("http://");

  return hasValidProtocol && !isPlaceholderUrl && !isPlaceholderKey;
}

export function createSupabaseClient() {
  if (!isSupabaseConfigured()) {
    if (!hasWarnedMissingConfig && process.env.NODE_ENV !== "production") {
      hasWarnedMissingConfig = true;
      console.warn(
        "[Lentera] Supabase credentials are not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local."
      );
    }
    return null;
  }

  return createSupabaseJsClient(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
}

export const supabase = createSupabaseClient();
