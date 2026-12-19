import { createClient } from '@supabase/supabase-js'

// The publishable key is meant to be in the browser. What it may do is decided by the
// Row Level Security rules in supabase/schema.sql. Never put a secret or service_role key here.
const env = import.meta.env
const URL_ = env.VITE_SUPABASE_URL || 'https://qtcvkzukzfnjkuiiplxu.supabase.co'
const KEY = env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_ue-HcwnMH9uNBH-iULzwgg_WgYN4sAQ'

// TODO(security): Supabase JS stores PKCE session tokens in localStorage for static SPA hosting.
// Move auth behind a BFF with HttpOnly/Secure/SameSite cookies if deploying with a dedicated backend.
export const supabase = createClient(URL_, KEY, {
  auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
})

// Detects missing table/column errors when migration 002 has not yet been applied in Supabase.
export function isMissingSchema(error) {
  if (!error) return false
  const code = error.code || ''
  const msg = error.message || String(error)
  return code === 'PGRST205' || code === 'PGRST204' || code === '42P01' || code === '42703' ||
    /schema cache|does not exist|could not find the (table|column)/i.test(msg)
}

// Plain English for the errors a person can actually meet
export function explain(error) {
  if (!error) return ''
  const code = error.code || ''
  const msg = error.message || String(error)
  if (code === 'invalid_credentials' || /invalid login/i.test(msg)) return 'Email or password is wrong.'
  if (code === 'email_not_confirmed') return 'Please open the link we sent to your email first.'
  if (code === 'user_already_exists' || /already registered/i.test(msg)) return 'This email already has an account. Try logging in.'
  if (code === 'email_address_not_authorized' || /not authorized/i.test(msg)) return 'The site cannot send email to this address yet. Ask the admin to finish the email settings.'
  if (code.startsWith('over_') || /rate limit/i.test(msg)) return 'Too many tries. Wait a few minutes and try again.'
  if (code === 'weak_password') return 'Choose a stronger password: at least 8 characters.'
  if (code === 'signup_disabled') return 'New sign ups are turned off.'
  if (code === '42501' || /row-level security|permission denied/i.test(msg)) return 'Your account is not allowed to do that.'
  if (isMissingSchema(error)) return 'Database needs the latest Supabase migration (supabase/migrations/002_full_sync.sql).'
  if (/fetch|network|load failed/i.test(msg)) return 'Cannot reach the server. Check your internet and try again.'
  return msg
}
