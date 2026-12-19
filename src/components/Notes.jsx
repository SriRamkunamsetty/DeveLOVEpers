import { useCallback, useEffect, useState } from 'react'
import { useAuth } from '../lib/auth.jsx'
import { recordActivity } from '../lib/data.js'
import { supabase, explain } from '../lib/supabase.js'

const readDraft = (key) => { try { return localStorage.getItem(key) || '' } catch { return '' } }
const writeDraft = (key, val) => { try { val ? localStorage.setItem(key, val) : localStorage.removeItem(key) } catch { /* storage blocked */ } }

// Private notes on one lesson; synced to Supabase (only the owner can read them).
// Guests keep drafts in this browser and merge into their account on login.
export default function Notes({ courseId, lesson, go }) {
  const { uid } = useAuth()
  const key = `dl-note-${courseId}-${lesson}`
  const [body, setBody] = useState('')
  const [saved, setSaved] = useState(null) // null until loaded
  const [note, setNote] = useState('')

  const load = useCallback(async () => {
    if (!uid) {
      const local = readDraft(key)
      setBody(local); setSaved(local); setNote(local ? 'Saved in this browser' : '')
      return
    }
    const { data, error } = await supabase.from('notes').select('body').eq('user_id', uid).eq('course_id', courseId).eq('lesson', lesson).maybeSingle()
    if (error) return setNote(explain(error))
    let text = data?.body || ''
    const local = readDraft(key).trim()
    if (!text && local) {
      const up = await supabase.from('notes').upsert({ user_id: uid, course_id: courseId, lesson, body: local.slice(0, 2000) })
      if (!up.error) { text = local.slice(0, 2000); writeDraft(key, ''); await recordActivity(uid) }
    }
    setBody(text); setSaved(text); setNote(text ? 'Synced to cloud' : '')
  }, [uid, courseId, lesson, key])

  useEffect(() => {
    setBody(''); setSaved(null); setNote('')
    load()
    if (!uid) return
    const channel = supabase.channel(`notes-${uid}-${courseId}-${lesson}-${Math.random().toString(36).slice(2)}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'notes', filter: `user_id=eq.${uid}` }, (payload) => {
        const row = payload.new?.course_id ? payload.new : payload.old
        if (row?.course_id === courseId && row?.lesson === lesson) load()
      })
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [uid, courseId, lesson, load])

  const save = async () => {
    const text = body.trim()
    if (!uid) {
      writeDraft(key, text)
      setSaved(text); setBody(text); setNote(text ? 'Saved in this browser.' : 'Cleared.')
      return
    }
    const query = text
      ? supabase.from('notes').upsert({ user_id: uid, course_id: courseId, lesson, body: text })
      : supabase.from('notes').delete().eq('user_id', uid).eq('course_id', courseId).eq('lesson', lesson)
    const { error } = await query
    if (error) return setNote(explain(error))
    if (text) await recordActivity(uid)
    setSaved(text); setBody(text); setNote(text ? 'Synced to cloud.' : 'Deleted.')
  }

  return (
    <section className="my-notes stack">
      <h2>My notes</h2>
      <textarea aria-label="My notes for this lesson" rows="3" maxLength="2000" placeholder="Write it in your own words. Only you can see this."
        value={body} disabled={saved === null} onChange={(e) => { setBody(e.target.value); setNote('') }} />
      <div className="row">
        <button className="btn ghost" onClick={save} disabled={saved === null || body.trim() === saved}>Save note</button>
        <span aria-live="polite">{note}</span>
        {!uid && <small className="hint"><button className="link" onClick={() => go('login')}>Log in</button> to sync notes across devices.</small>}
      </div>
    </section>
  )
}
