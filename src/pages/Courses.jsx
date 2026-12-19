import { useLayoutEffect, useRef, useState } from 'react'
import { CATEGORIES, LEVELS } from '../data/courses.js'
import CourseCard from '../components/CourseCard.jsx'
import FilterDropdown, { FilterIcon } from '../components/FilterDropdown.jsx'
import { ROLES } from '../data/roles.js'
import { calm } from '../store.js'

const levelOptions = [
  { value: 'All levels', label: 'All levels', description: 'Browse every skill level' },
  { value: 'Beginner', label: 'Beginner', description: 'Start with the basics' },
  { value: 'Intermediate', label: 'Intermediate', description: 'Build on what you know' },
  { value: 'Advanced', label: 'Advanced', description: 'Explore more complex topics' },
].filter(option => option.value === 'All levels' || LEVELS.includes(option.value))
const roleOptions = ROLES.map(role => ({ value: role.id, label: role.title, group: role.group }))

export default function Courses({ courses, progress, open, go, filter, setFilter }) {
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('All levels')
  const grid = useRef(null)
  const spots = useRef(new Map())
  const q = query.trim().toLowerCase()
  const hasFilters = Boolean(q || filter !== 'All' || level !== 'All levels')
  const clearFilters = () => { setQuery(''); setFilter('All'); setLevel('All levels') }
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
      <header className="catalog-heading">
        <h1>All courses</h1>
        <p>Find a course, explore a skill level, or follow a job path.</p>
      </header>
      <div className="course-filters">
        <div className="course-filter-row">
          <label className="course-search" htmlFor="search">
            <span className="filter-label">Search courses</span>
            <span className="course-search-input">
              <FilterIcon name="search" />
              <input id="search" type="search" placeholder="Search courses or lessons"
                value={query} onChange={(e) => setQuery(e.target.value)} />
            </span>
          </label>
          <FilterDropdown label="Skill level" icon="level" value={level} options={levelOptions} onSelect={setLevel} />
          <FilterDropdown label="Job paths" icon="role" value="" placeholder="Explore by role" options={roleOptions}
            searchable align="end" onSelect={id => go(`job-${id}`)} />
        </div>
        <div className="course-category-filter">
          <span className="filter-label">Categories</span>
          <div className="chips" aria-label="Course categories">
          {['All', ...CATEGORIES].map((x) => (
            <button key={x} className={filter === x ? 'on' : ''} aria-pressed={filter === x} onClick={() => setFilter(x)}>{x}</button>
          ))}
          </div>
        </div>
      </div>
      <div className="course-results-heading">
        <p className="sub" aria-live="polite">{list.length} of {courses.length} courses</p>
        {hasFilters && <button className="link" type="button" onClick={clearFilters}>Clear filters</button>}
      </div>
      <div className="grid" ref={grid}>
        {list.map((c, i) => (
          <CourseCard key={c.id} course={c} i={i} open={open}
            progress={(progress[c.id]?.done.length || 0) / c.lessons.length} />
        ))}
      </div>
      {!list.length && (
        <div className="empty">
          <p>No course matches those filters.</p>
          <button className="btn" onClick={clearFilters}>Clear filters</button>
        </div>
      )}
    </section>
  )
}
