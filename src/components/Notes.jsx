import { useEffect, useState } from 'react'
import { useAuth } from '../lib/auth.jsx'
import { supabase, explain } from '../lib/supabase.js'

// private notes on one lesson; only the student who wrote them can read them
export default function Notes({ courseId, lesson, go }) {
  const { uid } = useAuth()
  const [body, setBody] = useState('')
  const [saved, setSaved] = useState(null) // null until loaded
  const [note, setNote] = useState('')

  useEffect(() => {
    let alive = true
    setBody(''); setSaved(null); setNote('')
    if (!uid) return
    supabase.from('notes').select('body').eq('user_id', uid).eq('course_id', courseId).eq('lesson', lesson).maybeSingle().then(({ data, error }) => {
      if (!alive) return
      if (error) return setNote(explain(error))
      setBody(data?.body || ''); setSaved(data?.body || '')
    })
    return () => { alive = false }
  }, [uid, courseId, lesson])

  if (!uid) return <p className="hint"><button className="link" onClick={() => go('login')}>Log in</button> to write your own notes on this lesson.</p>

  const save = async () => {
    const text = body.trim()
    const query = text
      ? supabase.from('notes').upsert({ user_id: uid, course_id: courseId, lesson, body: text })
      : supabase.from('notes').delete().eq('user_id', uid).eq('course_id', courseId).eq('lesson', lesson)
    const { error } = await query
    if (error) return setNote(explain(error))
    setSaved(text); setBody(text); setNote('Saved.')
  }

  return (
    <section className="my-notes stack">
      <h2>My notes</h2>
      <textarea aria-label="My notes for this lesson" rows="3" maxLength="2000" placeholder="Write it in your own words. Only you can see this."
        value={body} disabled={saved === null} onChange={(e) => { setBody(e.target.value); setNote('') }} />
      <div className="row">
        <button className="btn ghost" onClick={save} disabled={saved === null || body.trim() === saved}>Save note</button>
        <span aria-live="polite">{note}</span>
      </div>
    </section>
  )
}
