import { useState } from 'react'
import RoleGrid from '../components/RoleGrid.jsx'
import { ROLE_GROUPS } from '../data/roles.js'

export default function Jobs({ courses, progress, go }) {
  const [group, setGroup] = useState('All')
  return (
    <section className="wrap block page">
      <h1>Pick your job</h1>
      <p className="sub">Tap a job title. You will see the courses in the order to study them.</p>
      <div className="chips">
        {['All', ...ROLE_GROUPS].map((x) => <button key={x} className={group === x ? 'on' : ''} aria-pressed={group === x} onClick={() => setGroup(x)}>{x}</button>)}
      </div>
      <RoleGrid courses={courses} progress={progress} go={go} group={group} />
    </section>
  )
}
