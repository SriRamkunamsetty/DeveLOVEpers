import { useState, useMemo } from 'react'
import Chakra from '../components/Chakra.jsx'
import Confetti from '../components/Confetti.jsx'
import Practice from '../components/Practice.jsx'
import CourseCard from '../components/CourseCard.jsx'
import { PRACTICE, WORDS, RELATED } from '../data/extras.js'
import { levelOf } from '../store.js'
import { useAuth } from '../lib/auth.jsx'
import { useQuizSync } from '../lib/data.js'

const ROW = 84
const X = (i) => [30, 62, 86, 62, 30, 14][i % 6]

export default function CourseDetail({ course, courses, progress, setProgress, go, open, onError }) {
  const [party, setParty] = useState(0)
  const { session, uid } = useAuth()
  const quickList = useMemo(() => (course.quiz ? [course.quiz] : []), [course.quiz])
  const quickQuiz = useQuizSync(uid, course.id, 'quick', quickList, onError)
  const pick = quickQuiz.answers[0] ?? null
  const state = progress[course.id]
  const done = state?.done || []
  const total = course.lessons.length
  const count = done.filter((i) => i < total).length
  const ratio = count / total
  const next = course.lessons.findIndex((_, i) => !done.includes(i))

  const save = (list) => setProgress((p) => ({ ...p, [course.id]: { done: list } }))
  const toggle = (i) => {
    const list = done.includes(i) ? done.filter((x) => x !== i) : [...done, i]
    save(list)
    if (list.length === total) setParty((n) => n + 1)
  }

  // a winding road through the lesson markers
  const road = course.lessons.map((_, i) => {
    const y = i * ROW + ROW / 2
    return i === 0 ? `M${X(0)} ${y}` : `C${X(i - 1)} ${y - ROW / 2} ${X(i)} ${y - ROW / 2} ${X(i)} ${y}`
  }).join(' ')
  // how far along the road the last unbroken lesson sits
  const reached = next === -1 ? 1 : Math.max(0, next - 1) / Math.max(1, total - 1)
  const practice = PRACTICE[course.id]
  const words = WORDS[course.id]
  const related = (RELATED[course.id] || []).map((id) => courses.find((c) => c.id === id)).filter(Boolean)

  return (
    <article className="wrap page">
      {party > 0 && <Confetti key={party} />}
      <button className="link" onClick={() => go('courses')}>← All courses</button>
      <header className="detail-head">
        <div>
          <p className="tag">{course.category} · {course.custom ? course.level : 'Zero to advanced'} · {course.hours} hours</p>
          <h1>{course.title}</h1>
          <p>{course.summary}</p>
          <div className="row">
            <button className="btn light" onClick={() => go(`learn-${course.id}--${Math.max(0, next)}`)}>
              {count === 0 ? 'Start learning' : next > -1 ? 'Continue learning' : 'Read again'}
            </button>
            {!state && <button className="btn outline" onClick={() => save([])}>Add to my learning</button>}
          </div>
        </div>
        <div className="ring" style={{ '--p': ratio }}>
          <Chakra size={84} className={ratio === 1 ? 'spin' : ''} />
          <strong>{Math.round(ratio * 100)}%</strong>
        </div>
      </header>

      {!session && (
        <div className="invite">
          <p><b>Save your progress.</b> Log in to keep it on every device.</p>
          <button className="btn" onClick={() => go('login')}>Log in</button>
        </div>
      )}

      <div className="detail-body">
        <section>
          <h2>Your path</h2>
          <p className="sub">Tap a lesson name to open it. Tap a circle to mark it done.</p>
          <div className="trail">
            <svg width="100" height={total * ROW} aria-hidden="true">
              <path className="road" d={road} pathLength="1" />
              <path className="walked" d={road} pathLength="1" style={{ strokeDashoffset: 1 - reached, opacity: count ? 1 : 0 }} />
            </svg>
            <ol>
              {course.lessons.map((name, i) => (
                <li key={i} style={{ height: ROW }}>
                  <button className={`node ${done.includes(i) ? 'done' : ''} ${i === next ? 'next' : ''}`}
                    style={{ left: X(i) - 20 }} aria-pressed={done.includes(i)} aria-label={`${name}: mark done`}
                    onClick={() => toggle(i)}>{done.includes(i) ? '✓' : i + 1}</button>
                  <button className="open" onClick={() => go(`learn-${course.id}--${i}`)}><strong>{name}</strong><small>{course.custom ? course.level : levelOf(i, total)} · {done.includes(i) ? 'Done' : i === next ? 'Up next' : `Lesson ${i + 1}`}</small></button>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {practice && <Practice key={course.id} id={course.id} list={practice} onPerfect={() => setParty((n) => n + 1)} onError={onError} />}

        {!practice && course.quiz && (
          <section className="quiz">
            <h2>Quick check</h2>
            <p>{course.quiz.q}</p>
            {course.quiz.options.map((o, i) => (
              <button key={o} disabled={pick !== null}
                className={pick === null ? '' : i === course.quiz.answer ? 'right' : i === pick ? 'wrong' : ''}
                onClick={() => { quickQuiz.saveAnswers({ 0: i }); if (i === course.quiz.answer) setParty((n) => n + 1) }}>{o}</button>
            ))}
            {pick !== null && (
              <p className="verdict" aria-live="polite">
                {pick === course.quiz.answer ? 'Correct.' : 'Not quite. The right answer is highlighted.'}{' '}
                <button className="link" onClick={() => quickQuiz.saveAnswers({})}>Try again</button>
              </p>
            )}
            {quickQuiz.status && <p className="hint sync-status" aria-live="polite">{quickQuiz.status}</p>}
          </section>
        )}
      </div>

      {words && (
        <section className="words">
          <h2>Hard words, made easy</h2>
          <dl>{words.map(([term, meaning]) => <div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>)}</dl>
        </section>
      )}

      {related.length > 0 && (
        <section className="related">
          <h2>Learn these too</h2>
          <p className="sub">Related courses that make this one easier.</p>
          <div className="grid">
            {related.map((c, i) => <CourseCard key={c.id} course={c} i={i} open={open} progress={(progress[c.id]?.done.length || 0) / c.lessons.length} />)}
          </div>
        </section>
      )}
    </article>
  )
}
