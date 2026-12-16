import { useLayoutEffect, useRef, useState } from 'react'
import { CATEGORIES, LEVELS } from '../data/courses.js'
import CourseCard from '../components/CourseCard.jsx'
import { ROLES } from '../data/roles.js'
import { calm } from '../store.js'

export default function Courses({ courses, progress, open, go, filter, setFilter }) {
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('All levels')
  const grid = useRef(null)
  const spots = useRef(new Map())
  const q = query.trim().toLowerCase()
  const list = courses.filter((c) =>
    (filter === 'All' || c.category === filter) &&
    (level === 'All levels' || c.level === level) &&
    `${c.title} ${c.summary} ${c.lessons.join(' ')}`.toLowerCase().includes(q))

  // FLIP: cards glide from their old spot to the new one when filters change
  useLayoutEffect(() => {
    const next = new Map()
    for (const el of grid.current.children) {
      const id = el.dataset.flip
      if (!id) continue
      const at = [el.offsetLeft, el.offsetTop]
      next.set(id, at)
      const old = spots.current.get(id)
      if (old && !calm() && (old[0] !== at[0] || old[1] !== at[1]))
        el.animate([{ translate: `${old[0] - at[0]}px ${old[1] - at[1]}px` }, { translate: '0 0' }],
          { duration: 520, easing: 'cubic-bezier(.2,.9,.25,1.1)' })
    }
    spots.current = next
  })

  return (
    <section className="wrap block page">
      <h1>All courses</h1>
      <div className="filters">
        <input id="search" type="search" placeholder="Search courses or lessons" aria-label="Search courses"
          value={query} onChange={(e) => setQuery(e.target.value)} />
        <select id="level" value={level} onChange={(e) => setLevel(e.target.value)} aria-label="Level">
          {['All levels', ...LEVELS].map((x) => <option key={x}>{x}</option>)}
        </select>
        <select id="role" value="" onChange={(e) => e.target.value && go(`job-${e.target.value}`)} aria-label="Job role">
          <option value="">Courses by job role…</option>
          {ROLES.map((r) => <option key={r.id} value={r.id}>{r.title}</option>)}
        </select>
        <div className="chips">
          {['All', ...CATEGORIES].map((x) => (
            <button key={x} className={filter === x ? 'on' : ''} aria-pressed={filter === x} onClick={() => setFilter(x)}>{x}</button>
          ))}
        </div>
      </div>
      <p className="sub" aria-live="polite">{list.length} of {courses.length} courses</p>
      <div className="grid" ref={grid}>
        {list.map((c, i) => (
          <CourseCard key={c.id} course={c} i={i} open={open}
            progress={(progress[c.id]?.done.length || 0) / c.lessons.length} />
        ))}
      </div>
      {!list.length && (
        <div className="empty">
          <p>No course matches those filters.</p>
          <button className="btn" onClick={() => { setQuery(''); setFilter('All'); setLevel('All levels') }}>Clear filters</button>
        </div>
      )}
    </section>
  )
}
