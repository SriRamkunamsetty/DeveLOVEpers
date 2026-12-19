import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { supabase, isMissingSchema } from './supabase.js'

const Ctx = createContext(null)
export const useAuth = () => useContext(Ctx)

const here = () => window.location.origin + window.location.pathname
const recovering = () => new URLSearchParams(window.location.search).has('reset')

export function AuthProvider({ children }) {
  const [session, setSession] = useState(undefined) // undefined = still checking
  const [profile, setProfile] = useState(null)
  const [profileError, setProfileError] = useState(null)
  const [recovery, setRecovery] = useState(recovering)
  const uid = session?.user.id || null

  useEffect(() => {
    let alive = true
    supabase.auth.getSession().then(({ data }) => alive && setSession(data.session), () => alive && setSession(null))
    const { data } = supabase.auth.onAuthStateChange((event, next) => {
      if (event === 'PASSWORD_RECOVERY') setRecovery(true)
      setSession(next)
    })
    return () => { alive = false; data.subscription.unsubscribe() }
  }, [])

  const loadProfile = useCallback(async () => {
    if (!uid) return
    const { data, error } = await supabase.from('profiles').select('*').eq('id', uid).single()
    if (error) return setProfileError(error)
    setProfileError(null)
    setProfile(data)
  }, [uid])

  // the profile (and so the role) stays live: pausing or promoting someone applies at once
  useEffect(() => {
    setProfile(null)
    setProfileError(null)
    if (!uid) return
    loadProfile()
    const channel = supabase.channel(`me-${uid}-${Math.random().toString(36).slice(2)}`)
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'profiles', filter: `id=eq.${uid}` }, loadProfile)
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [uid, loadProfile])

  const mine = profile && profile.id === uid ? profile : null
  const value = {
    session, uid, profile: mine, profileError, loadProfile, recovery: recovery && !!session,
    loading: session === undefined || (!!uid && !mine && !profileError),
    isAdmin: mine?.role === 'admin' && !mine.blocked,
    signIn: (email, password) => supabase.auth.signInWithPassword({ email, password }),
    signUp: (email, password, name) => supabase.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: here() } }),
    signOut: async () => {
      const res = await supabase.auth.signOut({ scope: 'local' })
      setProfile(null)
      setProfileError(null)
      setSession(null)
      return res
    },
    sendReset: (email) => supabase.auth.resetPasswordForEmail(email, { redirectTo: `${here()}?reset=1` }),
    setPassword: async (password) => {
      const res = await supabase.auth.updateUser({ password })
      if (!res.error) {
        setRecovery(false)
        try { window.history.replaceState(null, '', window.location.pathname + window.location.hash) } catch { /* preview */ }
      }
      return res
    },
    saveProfile: async (fields) => {
      const { data, error } = await supabase.from('profiles').update(fields).eq('id', uid).select().single()
      if (error && isMissingSchema(error) && ('theme' in fields || 'last_route' in fields)) {
        return { error: null }
      }
      if (data) setProfile(data)
      return { error }
    },
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
