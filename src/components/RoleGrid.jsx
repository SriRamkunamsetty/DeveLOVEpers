import { ROLES, ROLE_GROUPS } from '../data/roles.js'
import { ROLE_ART } from '../data/artwork.js'

// How far the learner is through every lesson of a role
export function roleProgress(role, courses, progress) {
  let total = 0, done = 0
  for (const [id] of role.steps) {
    const course = courses.find((c) => c.id === id)
    if (!course) continue
    total += course.lessons.length
    done += Math.min(progress[id]?.done.length || 0, course.lessons.length)
  }
  return total ? done / total : 0
}

export default function RoleGrid({ courses, progress, go, group = 'All', only }) {
  const list = only ? only.map((id) => ROLES.find((r) => r.id === id)) : ROLES.filter((r) => group === 'All' || r.group === group)
  return (
    <div className="roles" key={group}>
      {list.map((role, i) => {
        const p = roleProgress(role, courses, progress)
        return (
          <button key={role.id} className={`role tone-${ROLE_GROUPS.indexOf(role.group) % 3}`} style={{ '--i': Math.min(i, 12) }} onClick={() => go(`job-${role.id}`)}>
            {ROLE_ART[role.id] && <img className="role-art" src={ROLE_ART[role.id]} alt="" aria-hidden="true" loading="lazy" decoding="async" />}
            <small>{role.group}</small>
            <strong>{role.title}</strong>
            <span>{role.what}</span>
            <em>{role.steps.length} courses in order →</em>
            <i style={{ width: `${p * 100}%` }} />
          </button>
        )
      })}
    </div>
  )
}
