import { useState } from 'react'
import Visual from '../components/Visual.jsx'
import Runner from '../components/Runner.jsx'
import Confetti from '../components/Confetti.jsx'
import Notes from '../components/Notes.jsx'
import { RUNS } from '../data/lessons/index.js'
import { levelOf } from '../store.js'

export default function Lesson({ course, index, progress, setProgress, go, onError }) {
  const [party, setParty] = useState(false)
  const note = course.notes?.[index]
  const total = course.lessons.length
  const done = progress[course.id]?.done || []
  const level = course.custom ? course.level : levelOf(index, total)
  const lang = note && note.run !== false ? (typeof note.run === 'string' ? note.run : RUNS[course.id]) : null
  const open = (i) => go(`learn-${course.id}--${i}`)

  const finish = () => {
    const list = done.includes(index) ? done : [...done, index]
    setProgress((p) => ({ ...p, [course.id]: { done: list } }))
    if (index + 1 < total) open(index + 1)
    else setParty(true)
  }

  return (
    <article className="wrap page lesson">
      {party && <Confetti />}
      <button className="link" onClick={() => go(`course-${course.id}`)}>← {course.title}</button>
      <nav className="dots" aria-label="Lessons">
        {course.lessons.map((name, i) => (
          <button key={i} className={`${done.includes(i) ? 'done' : ''} ${i === index ? 'here' : ''}`} onClick={() => open(i)}
            title={name} aria-label={`Lesson ${i + 1}: ${name}`} aria-current={i === index ? 'step' : undefined} />
        ))}
      </nav>
      <p className={`badge ${level.toLowerCase()}`}>{level}</p>
      <h1>{course.lessons[index]}</h1>

      {note ? (
        <>
          <div className="explain">
            <section><h2>What is it?</h2><p>{note.what}</p></section>
            {note.like && <section className="real"><h2>In real life</h2><p>{note.like}</p></section>}
          </div>
          {note.visual && <Visual key={`${course.id}-${index}`} spec={note.visual} code={note.code} />}
          {note.image && (
            <figure className="lesson-image">
              <img src={note.image} alt={note.imageAlt || ''} />
              <figcaption>Example architecture</figcaption>
            </figure>
          )}
          {!note.code && note.try && <p className="task"><b>Remember:</b> {note.try}</p>}
          {note.code && (
            <section className="example">
              <h2>{lang ? 'Try it yourself' : 'Example'}</h2>
              {note.before && (
                <div className="code-pair" aria-label="Risky and safer code examples">
                  <div className="code-sample risky"><small>Risky pattern · read only</small><pre>{note.before}</pre></div>
                  <div className="code-sample safer"><small>Safer pattern</small><pre>{note.code}</pre></div>
                </div>
              )}
              {lang ? <Runner key={`${course.id}-${index}`} lang={lang} start={note.demo || note.code} courseId={course.id} lesson={index} onError={onError} /> : <pre>{note.code}</pre>}
              {note.out && <div className="output"><small>What you will see</small><pre>{note.out}</pre></div>}
              {note.try && <p className="task"><b>Your turn:</b> {note.try}</p>}
            </section>
          )}
          {note.links?.length > 0 && (
            <section className="lesson-links">
              <h2>Official guides</h2>
              <ul>{note.links.map(([label, url]) => (
                <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label} ↗</a></li>
              ))}</ul>
            </section>
          )}
        </>
      ) : <p className="sub">This lesson has no notes yet. Add them in <code>src/data/lessons</code>.</p>}

      <Notes courseId={course.id} lesson={index} go={go} />

      <div className="row between">
        <button className="btn ghost" disabled={index === 0} onClick={() => open(index - 1)}>← Previous</button>
        <button className="btn" onClick={finish}>{index + 1 < total ? 'I understood. Next →' : 'I understood. Finish'}</button>
      </div>
      {party && <p className="verdict" aria-live="polite">You reached the end of this course. <button className="link" onClick={() => go('courses')}>Pick the next one</button></p>}
    </article>
  )
}
