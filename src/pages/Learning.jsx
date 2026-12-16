import { useState } from 'react'
import CourseCard from '../components/CourseCard.jsx'
import Chakra from '../components/Chakra.jsx'
import Certificate from '../components/Certificate.jsx'
import { roleProgress } from '../components/RoleGrid.jsx'
import { ROLES } from '../data/roles.js'
import { useAuth } from '../lib/auth.jsx'
import { useLive } from '../lib/data.js'
import { supabase, explain } from '../lib/supabase.js'

const dayKey = (date) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(date)
const daysAgo = (n) => dayKey(new Date(Date.now() - n * 864e5))
export const when = (iso) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

// days in a row, counting back from today (or yesterday, so the streak is not lost before you study today)
function streak(days) {
  const set = new Set(days)
  let i = set.has(daysAgo(0)) ? 0 : 1, n = 0
  while (set.has(daysAgo(i))) { n++; i++ }
  return n
}

export default function Learning({ courses, progress, days, open, go }) {
  const { session, profile, profileError, loadProfile } = useAuth()
  const doneIn = (c) => (progress[c.id]?.done || []).filter((i) => i < c.lessons.length).length
  const mine = courses.filter((c) => progress[c.id])
  const finished = mine.filter((c) => doneIn(c) >= c.lessons.length)
  const lessons = mine.reduce((n, c) => n + doneIn(c), 0)
  const ordered = [...mine].sort((a, b) => (doneIn(a) >= a.lessons.length) - (doneIn(b) >= b.lessons.length))

  return (
    <section className="wrap block page">
      <h1>{session ? `Hi, ${profile?.full_name?.split(' ')[0] || 'learner'}` : 'My learning'}</h1>

      {!session && (
        <div className="invite">
          <p><b>Log in to keep your progress.</b> Without an account it stays only in this browser.</p>
          <button className="btn" onClick={() => go('login')}>Log in or register</button>
        </div>
      )}
      {profileError && <p className="problem">Your profile did not load. <button className="link" onClick={loadProfile}>Try again</button></p>}
      {profile?.blocked && <p className="problem">Your account is paused by the admin. You can read lessons, but nothing new is saved.</p>}

      <div className="tiles">
        <div className="tile"><strong>{lessons}</strong><span>{lessons === 1 ? 'lesson done' : 'lessons done'}</span></div>
        <div className="tile"><strong>{mine.length}</strong><span>{mine.length === 1 ? 'course started' : 'courses started'}</span></div>
        <div className="tile"><strong>{finished.length}</strong><span>{finished.length === 1 ? 'course finished' : 'courses finished'}</span></div>
        {session && <div className="tile"><strong>{streak(days)}</strong><span>day streak</span></div>}
      </div>

      {profile && (
        <div className="cols">
          <Goal courses={courses} progress={progress} go={go} />
          <div className="panel-card">
            <h2>Your last 4 weeks</h2>
            <p className="sub">A coloured box is a day you finished a lesson.</p>
            <div className="heat">
              {Array.from({ length: 28 }, (_, i) => {
                const key = daysAgo(27 - i)
                return <i key={key} className={days.includes(key) ? 'on' : ''} title={key} />
              })}
            </div>
          </div>
        </div>
      )}

      {ordered.length > 0 ? (
        <>
          <h2>Continue learning</h2>
          <div className="grid">
            {ordered.map((c, i) => <CourseCard key={c.id} course={c} i={i} open={open} progress={doneIn(c) / c.lessons.length} />)}
          </div>
        </>
      ) : (
        <>
          <p className="sub">You have not started a course yet. These three are good places to start.</p>
          <div className="grid">
            {['html-css', 'python', 'git'].map((id, i) => {
              const c = courses.find((x) => x.id === id)
              return c && <CourseCard key={id} course={c} i={i} open={open} progress={0} />
            })}
          </div>
          <div className="empty"><button className="btn" onClick={() => go('courses')}>Browse all courses</button></div>
        </>
      )}

      {session && (
        <>
          <div className="cols">
            <News />
            <Ask />
          </div>
          <div className="cols">
            {profile && <Certificates list={finished} name={profile.full_name} />}
            {profile && <Profile />}
          </div>
        </>
      )}
    </section>
  )
}

function Goal({ courses, progress, go }) {
  const { profile, saveProfile } = useAuth()
  const [error, setError] = useState('')
  const role = ROLES.find((r) => r.id === profile.goal_role)
  const ratio = role ? roleProgress(role, courses, progress) : 0
  return (
    <div className="panel-card stack">
      <h2>My job goal</h2>
      <label htmlFor="goal">I want to become
        <select id="goal" value={profile.goal_role || ''} onChange={async (e) => {
          const { error: e1 } = await saveProfile({ goal_role: e.target.value || null })
          setError(e1 ? explain(e1) : '')
        }}>
          <option value="">Choose a job…</option>
          {ROLES.map((r) => <option key={r.id} value={r.id}>{r.title}</option>)}
        </select>
      </label>
      {role && (
        <>
          <div className="meter"><span>{Math.round(ratio * 100)}% of the path</span><i style={{ width: `${ratio * 100}%` }} /><span /></div>
          <button className="btn" onClick={() => go(`job-${role.id}`)}>Open my path</button>
        </>
      )}
      {error && <p className="auth-error">{error}</p>}
    </div>
  )
}

function News() {
  const news = useLive('announcements', () => supabase.from('announcements').select('*').order('created_at', { ascending: false }).limit(5))
  return (
    <div className="panel-card">
      <h2>Announcements</h2>
      {news.error && <p className="auth-error">{news.error}</p>}
      {news.loading ? <p className="sub">Loading…</p> : !news.data?.length ? <p className="sub">No announcements yet.</p> : (
        <ul className="list">
          {news.data.map((a) => <li key={a.id}><strong>{a.title}</strong>{a.body && <p>{a.body}</p>}<small className="date">{when(a.created_at)}</small></li>)}
        </ul>
      )}
    </div>
  )
}

function Ask() {
  const { uid, profile } = useAuth()
  const mine = useLive('requests', () => supabase.from('requests').select('*').eq('user_id', uid).order('created_at', { ascending: false }).limit(20), [uid])
  const [kind, setKind] = useState('doubt')
  const [message, setMessage] = useState('')
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)

  const send = async (e) => {
    e.preventDefault()
    if (message.trim().length < 3) return setNote('Write your question first.')
    setBusy(true)
    const { error } = await supabase.from('requests').insert({ kind, message: message.trim() })
    setBusy(false)
    if (error) return setNote(explain(error))
    setMessage(''); setNote('Sent. The reply will appear here.'); mine.refresh()
  }
  const remove = async (id) => {
    const { error } = await supabase.from('requests').delete().eq('id', id)
    if (error) setNote(explain(error)); else mine.refresh()
  }

  return (
    <div className="panel-card">
      <h2>Ask the admin</h2>
      <form className="stack" onSubmit={send}>
        <label htmlFor="kind">About<select id="kind" value={kind} onChange={(e) => setKind(e.target.value)}>
          <option value="doubt">A doubt in a lesson</option>
          <option value="course">A new course I want</option>
        </select></label>
        <label htmlFor="message">Message<textarea id="message" rows="3" maxLength="1000" value={message} onChange={(e) => setMessage(e.target.value)} /></label>
        <button className="btn" disabled={busy || profile?.blocked}>Send</button>
        <p className="verdict" aria-live="polite">{note}</p>
      </form>
      {mine.error && <p className="auth-error">{mine.error}</p>}
      {mine.data?.length > 0 && (
        <ul className="list">
          {mine.data.map((r) => (
            <li key={r.id}>
              <small>{r.kind === 'doubt' ? 'Doubt' : 'Course request'} · {when(r.created_at)} · {r.status === 'open' ? 'waiting' : 'answered'}</small>
              <p>{r.message}</p>
              {r.reply && <div className="reply"><b>Admin:</b> {r.reply}</div>}
              <button className="link danger" onClick={() => remove(r.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Certificates({ list, name }) {
  const [show, setShow] = useState(null)
  const course = list.find((c) => c.id === show)
  return (
    <div className="panel-card">
      <h2>My certificates</h2>
      {!list.length ? <p className="sub">Finish every lesson of a course to get its certificate.</p>
        : !name ? <p className="sub">Add your name in “My details” to make certificates.</p> : (
          <ul className="list">
            {list.map((c) => (
              <li key={c.id}>
                <Chakra size={20} /> <strong>{c.title}</strong>{' '}
                <button className="link" onClick={() => setShow(show === c.id ? null : c.id)}>{show === c.id ? 'Close' : 'View'}</button>
              </li>
            ))}
          </ul>
        )}
      {course && name && <Certificate key={course.id} name={name} course={course.title} />}
    </div>
  )
}

function Profile() {
  const { profile, saveProfile, session } = useAuth()
  const [form, setForm] = useState({ full_name: profile.full_name, college: profile.college, branch: profile.branch, study_year: profile.study_year })
  const [note, setNote] = useState('')
  const field = (name, max) => ({ id: name, maxLength: max, value: form[name], onChange: (e) => setForm({ ...form, [name]: e.target.value }) })
  const save = async (e) => {
    e.preventDefault()
    const { error } = await saveProfile(Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()])))
    setNote(error ? explain(error) : 'Saved.')
  }
  return (
    <div className="panel-card">
      <h2>My details</h2>
      <form className="stack" onSubmit={save}>
        <label htmlFor="full_name">Name<input {...field('full_name', 80)} /></label>
        <label htmlFor="college">College<input {...field('college', 120)} /></label>
        <label htmlFor="branch">Branch<input {...field('branch', 60)} /></label>
        <label htmlFor="study_year">Year<input {...field('study_year', 20)} /></label>
        <p className="hint">Signed in as {session.user.email}. The admin can see these details.</p>
        <button className="btn">Save</button>
        <p className="verdict" aria-live="polite">{note}</p>
      </form>
    </div>
  )
}
