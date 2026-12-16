import { useEffect, useRef, useState } from 'react'

const SPOKES = 24
const STEP = 360 / SPOKES

// The signature control: every spoke of the Ashoka Chakra is a course.
export default function ChakraWheel({ courses, open }) {
  const [turn, setTurn] = useState(0) // unbounded step count, so it spins the short way
  const [dragging, setDragging] = useState(false)
  const [drag, setDrag] = useState(0)
  const ref = useRef(null)
  const start = useRef(null)
  const n = courses.length
  const spokes = Math.min(n, SPOKES)
  const step = n >= SPOKES ? STEP : 360 / n
  const index = ((turn % n) + n) % n
  const course = courses[index]
  const rotation = -turn * step + drag

  const angle = (e) => {
    const b = ref.current.getBoundingClientRect()
    return (Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 180) / Math.PI
  }
  const down = (e) => { start.current = { last: angle(e), total: 0 }; setDragging(true) }
  const move = (e) => {
    const s = start.current
    if (!s) return
    const a = angle(e)
    let delta = a - s.last
    if (delta > 180) delta -= 360
    if (delta < -180) delta += 360
    s.last = a; s.total += delta
    if (Math.abs(s.total) > 3) ref.current.setPointerCapture(e.pointerId)
    setDrag(s.total)
  }
  const up = () => {
    if (!start.current) return
    const moved = Math.round(start.current.total / step)
    start.current = null; setDragging(false); setDrag(0); setTurn((t) => t - moved)
  }
  const pick = (i) => {
    // shortest way round from the current course to course i
    let d = i - index
    if (d > n / 2) d -= n
    if (d < -n / 2) d += n
    setTurn((t) => t + d)
  }

  useEffect(() => {
    const el = ref.current
    const key = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); setTurn((t) => t + 1) }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); setTurn((t) => t - 1) }
    }
    el.addEventListener('keydown', key)
    return () => el.removeEventListener('keydown', key)
  }, [])

  return (
    <div className="wheel-wrap">
      <div className="wheel" ref={ref} tabIndex="0" aria-label="Course wheel. Use arrow keys to turn."
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <span className="needle" />
        <div className={`disc ${dragging ? 'live' : ''}`} style={{ transform: `rotate(${rotation}deg)` }}>
          {Array.from({ length: spokes }, (_, k) => {
            // past 24 courses, each spoke takes whichever course is nearest the needle
            const rel = ((((k - turn) % SPOKES) + SPOKES + SPOKES / 2) % SPOKES) - SPOKES / 2
            const i = n > SPOKES ? (((index + rel) % n) + n) % n : k
            const item = courses[i]
            return (
              <button key={k} className={`spoke ${i === index ? 'on' : ''}`} style={{ '--a': `${k * step}deg` }}
                onClick={() => pick(i)} aria-label={item.title}>
                <b>{item.title}</b>
              </button>
            )
          })}
          <span className="rim" />
        </div>
        <span className="hub"><strong>{index + 1}</strong><small>of {n}</small></span>
      </div>

      <article className="wheel-card" key={course.id}>
        <p className="tag">{course.category} · {course.notes ? 'Zero to advanced' : course.level} · {course.hours} h</p>
        <h3>{course.title}</h3>
        <p>{course.summary}</p>
        <div className="row">
          <button className="btn" onClick={() => open(course.id)}>View course</button>
          <button className="icon-btn" onClick={() => setTurn((t) => t - 1)} aria-label="Previous course">←</button>
          <button className="icon-btn" onClick={() => setTurn((t) => t + 1)} aria-label="Next course">→</button>
        </div>
        <p className="hint">Drag the chakra, or tap a spoke.</p>
      </article>
    </div>
  )
}
