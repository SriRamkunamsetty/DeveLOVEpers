import { useState } from 'react'
import { useLive } from '../lib/data.js'
import { supabase, explain } from '../lib/supabase.js'
import { ROLES } from '../data/roles.js'
import { when } from './Learning.jsx'

const TABS = [['students', 'Students'], ['requests', 'Doubts and requests'], ['news', 'Announcements'], ['courses', 'My courses']]
const roleName = (id) => ROLES.find((r) => r.id === id)?.title || id

// a button that asks once more before doing something that cannot be undone
function Sure({ label, ask = 'Tap again to confirm', onYes, className = 'link danger' }) {
  const [armed, setArmed] = useState(false)
  return <button className={className} onClick={() => (armed ? (setArmed(false), onYes()) : setArmed(true))} onBlur={() => setArmed(false)}>{armed ? ask : label}</button>
}

export default function Admin({ courses, allCourses, go, open, courseRows }) {
  const [tab, setTab] = useState('students')
  const [problem, setProblem] = useState('')
  const stats = useLive('profiles,progress,activity,requests,quiz_attempts,certificates', () => supabase.rpc('admin_stats'))
  const act = async (query, after) => {
    const { error } = await query
    setProblem(error ? explain(error) : '')
    if (!error) after?.()
    stats.refresh()
  }
  const s = stats.data
  const title = (id) => allCourses.find((c) => c.id === id)?.title || id

  return (
    <section className="wrap block page">
      <h1>Admin dashboard</h1>
      <p className="sub">Live numbers from your database. They change by themselves as students learn.</p>
      {(stats.error || problem) && <p className="problem">{stats.error || problem}</p>}
      <div className="tiles">
        <div className="tile"><strong>{s ? s.students : '…'}</strong><span>{s?.students === 1 ? 'student' : 'students'}</span></div>
        <div className="tile"><strong>{s ? s.active_today : '…'}</strong><span>studied today</span></div>
        <div className="tile"><strong>{s ? s.lessons_done : '…'}</strong><span>lessons completed</span></div>
        <div className="tile"><strong>{s ? s.open_requests : '…'}</strong><span>{s?.open_requests === 1 ? 'doubt waiting' : 'doubts waiting'}</span></div>
        {s && s.quiz_answered !== undefined && (
          <div className="tile"><strong>{s.quiz_answered ? `${Math.round((s.quiz_correct / s.quiz_answered) * 100)}%` : '—'}</strong><span>quiz accuracy ({s.quiz_answered} answers)</span></div>
        )}
        {s && s.certificates_issued !== undefined && (
          <div className="tile"><strong>{s.certificates_issued}</strong><span>{s.certificates_issued === 1 ? 'certificate issued' : 'certificates issued'}</span></div>
        )}
      </div>
      <div className="row"><button className="btn" onClick={() => go('studio')}>+ Add a course</button></div>

      <div className="cols">
        <Meters title="Most started courses" rows={s?.top_courses} label={title} empty="No student has started a course yet." />
        <Meters title="Job goals of students" rows={s?.top_goals} label={roleName} empty="No student has chosen a goal yet." />
      </div>

      <div className="pill-tabs">
        {TABS.map(([id, label]) => <button key={id} aria-pressed={tab === id} onClick={() => { setTab(id); setProblem('') }}>{label}</button>)}
      </div>
      {tab === 'students' && <Students act={act} />}
      {tab === 'requests' && <Requests act={act} />}
      {tab === 'news' && <News act={act} />}
      {tab === 'courses' && <MyCourses act={act} go={go} open={open} courseRows={courseRows} />}
    </section>
  )
}

function Meters({ title, rows, label, empty }) {
  const max = Math.max(1, ...(rows || []).map((r) => r.total))
  return (
    <div className="panel-card">
      <h2>{title}</h2>
      {!rows ? <p className="sub">Loading…</p> : !rows.length ? <p className="sub">{empty}</p>
        : rows.map((r) => <div className="meter" key={r.id}><span>{label(r.id)}</span><div><i style={{ width: `${(r.total / max) * 100}%` }} /></div><b>{r.total}</b></div>)}
    </div>
  )
}

// stops a spreadsheet from running a cell that starts like a formula
const cell = (v) => { const t = String(v ?? ''); return `"${(/^[=+\-@\t\r]/.test(t) ? `'${t}` : t).replaceAll('"', '""')}"` }

function Students({ act }) {
  const list = useLive('profiles,progress,activity,quiz_attempts,certificates', () => supabase.from('student_overview').select('*').order('created_at', { ascending: false }).limit(1000))
  const [q, setQ] = useState('')
  const rows = (list.data || []).filter((p) => `${p.full_name} ${p.email} ${p.college} ${p.branch}`.toLowerCase().includes(q.trim().toLowerCase()))

  const download = () => {
    const cols = ['full_name', 'email', 'college', 'branch', 'study_year', 'goal_role', 'lessons_done', 'courses_started', 'quiz_answered', 'quiz_correct', 'certificates_count', 'last_active', 'created_at', 'role', 'blocked']
    const csv = [cols.join(','), ...rows.map((p) => cols.map((c) => cell(p[c])).join(','))].join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    a.download = 'students.csv'
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <div className="panel-card">
      <div className="filters">
        <input id="find" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, college…" aria-label="Search students" />
        <button className="btn ghost" onClick={download} disabled={!rows.length}>Download CSV</button>
      </div>
      {list.error && <p className="auth-error">{list.error}</p>}
      {list.loading ? <p className="sub">Loading…</p> : !rows.length ? <p className="sub">No accounts found.</p> : (
        <ul className="list">
          {rows.map((p) => (
            <li key={p.id}>
              <strong>{p.full_name || 'No name yet'}</strong> <small>{p.email}</small>{' '}
              {p.role === 'admin' ? <span className="chip-role admin">Admin</span> : p.blocked ? <span className="tag-bad">Paused</span> : null}
              <p><small>{[p.college, p.branch, p.study_year].filter(Boolean).join(' · ') || 'No college details'}{p.goal_role ? ` · Goal: ${roleName(p.goal_role)}` : ''}</small></p>
              <p>
                {p.lessons_done} {p.lessons_done === 1 ? 'lesson' : 'lessons'} in {p.courses_started} {p.courses_started === 1 ? 'course' : 'courses'}
                {p.quiz_answered > 0 ? ` · quiz ${p.quiz_correct}/${p.quiz_answered}` : ''}
                {p.certificates_count > 0 ? ` · ${p.certificates_count} ${p.certificates_count === 1 ? 'cert' : 'certs'}` : ''}
                {' '}· last studied {p.last_active ? when(p.last_active) : 'never'} · joined {when(p.created_at)}
              </p>
              {p.role !== 'admin' && (
                <Sure label={p.blocked ? 'Resume account' : 'Pause account'} className={p.blocked ? 'link' : 'link danger'}
                  onYes={() => act(supabase.from('profiles').update({ blocked: !p.blocked }).eq('id', p.id), list.refresh)} />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Requests({ act }) {
  const list = useLive('requests', () => supabase.from('requests').select('*, profiles(full_name, email)').order('status', { ascending: false }).order('created_at', { ascending: false }).limit(200))
  const [drafts, setDrafts] = useState({})

  const send = (r) => {
    const reply = (drafts[r.id] ?? '').trim()
    if (!reply) return
    act(supabase.from('requests').update({ reply, status: 'answered', replied_at: new Date().toISOString() }).eq('id', r.id), () => {
      setDrafts((d) => ({ ...d, [r.id]: '' })); list.refresh()
    })
  }

  return (
    <div className="panel-card">
      {list.error && <p className="auth-error">{list.error}</p>}
      {list.loading ? <p className="sub">Loading…</p> : !list.data?.length ? <p className="sub">No doubts or requests yet.</p> : (
        <ul className="list">
          {list.data.map((r) => (
            <li key={r.id}>
              <strong>{r.profiles?.full_name || r.profiles?.email}</strong> <small>{r.kind === 'doubt' ? 'Doubt' : 'Course request'} · {when(r.created_at)}</small>{' '}
              <span className={r.status === 'open' ? 'tag-bad' : 'tag-ok'}>{r.status === 'open' ? 'Waiting' : 'Answered'}</span>
              <p>{r.message}</p>
              {r.reply && <div className="reply"><b>Your reply:</b> {r.reply}</div>}
              <div className="stack">
                <textarea rows="2" maxLength="1000" aria-label="Reply" placeholder={r.reply ? 'Change the reply' : 'Write a reply'}
                  value={drafts[r.id] ?? ''} onChange={(e) => setDrafts({ ...drafts, [r.id]: e.target.value })} />
                <div className="row">
                  <button className="btn" onClick={() => send(r)} disabled={!(drafts[r.id] || '').trim()}>Send reply</button>
                  <Sure label="Delete" onYes={() => act(supabase.from('requests').delete().eq('id', r.id), list.refresh)} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function News({ act }) {
  const list = useLive('announcements', () => supabase.from('announcements').select('*').order('created_at', { ascending: false }).limit(50))
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const post = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    act(supabase.from('announcements').insert({ title: title.trim(), body: body.trim() }), () => { setTitle(''); setBody(''); list.refresh() })
  }
  return (
    <div className="panel-card">
      <form className="stack" onSubmit={post}>
        <label htmlFor="news-title">Title<input id="news-title" maxLength="120" value={title} onChange={(e) => setTitle(e.target.value)} /></label>
        <label htmlFor="news-body">Message<textarea id="news-body" rows="3" maxLength="1000" value={body} onChange={(e) => setBody(e.target.value)} /></label>
        <button className="btn" disabled={!title.trim()}>Post to all students</button>
      </form>
      {list.error && <p className="auth-error">{list.error}</p>}
      {list.data?.length > 0 && (
        <ul className="list" style={{ marginTop: 16 }}>
          {list.data.map((a) => (
            <li key={a.id}>
              <strong>{a.title}</strong> <small>{when(a.created_at)}</small>
              {a.body && <p>{a.body}</p>}
              <Sure label="Delete" onYes={() => act(supabase.from('announcements').delete().eq('id', a.id), list.refresh)} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function MyCourses({ act, go, open, courseRows }) {
  const rows = courseRows.data || []
  return (
    <div className="panel-card">
      {courseRows.error && <p className="auth-error">{courseRows.error}</p>}
      {courseRows.loading ? <p className="sub">Loading…</p> : !rows.length ? (
        <p className="sub">You have not added a course yet. The built-in courses are part of the website code.</p>
      ) : (
        <ul className="list">
          {rows.map((c) => (
            <li key={c.id}>
              <strong>{c.title}</strong> <small>{c.category} · {c.lessons.length} lessons</small>{' '}
              <span className={c.published ? 'tag-ok' : 'tag-bad'}>{c.published ? 'Live' : 'Hidden'}</span>
              <div className="row">
                <button className="link" onClick={() => open(c.id)}>Open</button>
                <button className="link" onClick={() => go(`studio-${c.id}`)}>Edit</button>
                <button className="link" onClick={() => act(supabase.from('courses').update({ published: !c.published }).eq('id', c.id), courseRows.refresh)}>{c.published ? 'Hide from students' : 'Publish'}</button>
                <Sure label="Delete" onYes={() => act(supabase.from('courses').delete().eq('id', c.id), courseRows.refresh)} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
