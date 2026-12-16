import { roleProgress } from '../components/RoleGrid.jsx'
import Chakra from '../components/Chakra.jsx'
import { useAuth } from '../lib/auth.jsx'

export default function JobDetail({ role, courses, progress, go, open }) {
  const { profile, saveProfile } = useAuth()
  const steps = role.steps.map(([id, why]) => ({ course: courses.find((c) => c.id === id), why })).filter((s) => s.course)
  const share = ({ course }) => Math.min(1, (progress[course.id]?.done.length || 0) / course.lessons.length)
  const next = steps.findIndex((s) => share(s) < 1)
  const hours = steps.reduce((n, s) => n + s.course.hours, 0)
  const lessons = steps.reduce((n, s) => n + s.course.lessons.length, 0)
  const ratio = roleProgress(role, courses, progress)

  return (
    <article className="wrap page">
      <button className="link" onClick={() => go('jobs')}>← All job roles</button>
      <header className="detail-head">
        <div>
          <p className="tag">{steps.length} courses · {lessons} lessons · about {hours} hours</p>
          <h1>{role.title}</h1>
          <p>{role.what}</p>
          <div className="row">
            {next > -1 && <button className="btn light" onClick={() => open(steps[next].course.id)}>{ratio === 0 ? 'Start step 1' : `Continue with step ${next + 1}`}</button>}
            {profile && (profile.goal_role === role.id
              ? <span><b>✓ This is your goal</b></span>
              : <button className="btn outline" onClick={() => saveProfile({ goal_role: role.id })}>Make this my goal</button>)}
          </div>
        </div>
        <div className="ring" style={{ '--p': ratio }}>
          <Chakra size={84} className={ratio === 1 ? 'spin' : ''} />
          <strong>{Math.round(ratio * 100)}%</strong>
        </div>
      </header>

      <h2>Study in this order</h2>
      <p className="sub">Finish one step, then move to the next. After each course, build something small of your own.</p>
      <ol className="steps">
        {steps.map((s, i) => {
          const p = share(s)
          return (
            <li key={s.course.id} className={p === 1 ? 'done' : i === next ? 'next' : ''} style={{ '--i': Math.min(i, 12) }}>
              <span className="num">{p === 1 ? '✓' : i + 1}</span>
              <button onClick={() => open(s.course.id)}>
                <small>{s.why}</small>
                <strong>{s.course.title}</strong>
                <span>{s.course.lessons.length} lessons · {s.course.hours} h{p > 0 ? ` · ${Math.round(p * 100)}% done` : ''}</span>
                <span className="bar"><i style={{ width: `${p * 100}%` }} /></span>
              </button>
            </li>
          )
        })}
      </ol>
    </article>
  )
}
