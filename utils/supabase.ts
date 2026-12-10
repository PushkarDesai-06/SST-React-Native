import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabasePublishableKey = process.env.EXPO_PUBLIC_SUPABASE_KEY;

export const supabaseConfigError =
  supabaseUrl && supabasePublishableKey
    ? null
    : 'Supabase is not configured. Copy .env.example to .env, add your project URL and publishable key, then restart Expo with "npx expo start -c".';

// CampusStore has no login, so the client never stores or refreshes a session.
export const supabase =
  supabaseUrl && supabasePublishableKey
    ? createClient(supabaseUrl, supabasePublishableKey, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      })
    : null;

export function describeRequestError(message: string) {
  return /fetch|network/i.test(message)
    ? `Can't reach CampusStore right now. Check your internet connection and try again. (${message})`
    : message;
}
