import { useState } from 'react'
import { CATEGORIES, LEVELS } from '../data/courses.js'
import CourseCard from '../components/CourseCard.jsx'
import { supabase, explain } from '../lib/supabase.js'

const LESSON = { title: '', what: '', like: '', steps: '', code: '', run: '', try: '' }
const RUNNERS = [['', 'Show only'], ['html', 'Run as web page'], ['js', 'Run JavaScript'], ['python', 'Run Python'], ['sql', 'Run SQL']]
const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 60).replace(/^-+|-+$/g, '') || 'course'

// Admin only. The database refuses everyone else, whatever the page shows.
export default function Studio({ allCourses, editing, go, courseRows }) {
  const row = editing?.raw
  const [form, setForm] = useState(() => row
    ? { title: row.title, category: row.category, level: row.level, hours: row.hours, summary: row.summary, published: row.published }
    : { title: '', category: 'Web', level: 'Beginner', hours: 8, summary: '', published: true })
  const [lessons, setLessons] = useState(() => (row ? row.lessons.map((l, i) => ({ ...LESSON, ...l, run: l.run || '', key: i })) : [{ ...LESSON, key: 0 }]))
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const field = (name) => ({ id: name, value: form[name], onChange: (e) => setForm({ ...form, [name]: e.target.value }) })
  const change = (key, name, value) => setLessons((list) => list.map((l) => (l.key === key ? { ...l, [name]: value } : l)))

  const draft = {
    id: 'preview', custom: true, title: form.title.trim() || 'Your course title', category: form.category, level: form.level,
    hours: Number(form.hours) || 1, summary: form.summary.trim() || 'A one-line summary of the course.', lessons,
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!form.title.trim()) return setNote('Give the course a title.')
    const clean = lessons.map(({ key, ...l }) => ({ ...l, title: l.title.trim(), what: l.what.trim() })).filter((l) => l.title || l.what)
    if (!clean.length || clean.some((l) => !l.title || !l.what)) return setNote('Every lesson needs a title and an explanation.')
    let id = row?.id
    if (!id) {
      id = `x-${slug(form.title)}`
      for (let n = 2; allCourses.some((c) => c.id === id); n++) id = `x-${slug(form.title)}-${n}`
    }
    const values = {
      title: form.title.trim(), category: form.category, level: form.level, summary: form.summary.trim(), published: form.published,
      hours: Math.min(500, Math.max(1, Math.round(Number(form.hours)) || 1)), lessons: clean,
    }
    setBusy(true)
    const { error } = row
      ? await supabase.from('courses').update(values).eq('id', id).select().single()
      : await supabase.from('courses').insert({ id, ...values })
    setBusy(false)
    if (error) return setNote(explain(error))
    await courseRows.refresh()
    go(`course-${id}`)
  }

  return (
    <section className="wrap block page">
      <button className="link" onClick={() => go('admin')}>← Admin dashboard</button>
      <h1>{row ? 'Edit course' : 'Add a course'}</h1>
      <p className="sub">Saved to your database. Students see it as soon as you publish it.</p>
      <div className="studio">
        <form onSubmit={submit} noValidate>
          <label htmlFor="title">Title<input {...field('title')} maxLength="80" /></label>
          <div className="row three">
            <label htmlFor="category">Category<select {...field('category')}>{CATEGORIES.map((x) => <option key={x}>{x}</option>)}</select></label>
            <label htmlFor="level">Level<select {...field('level')}>{LEVELS.map((x) => <option key={x}>{x}</option>)}</select></label>
            <label htmlFor="hours">Hours<input {...field('hours')} type="number" min="1" max="500" /></label>
          </div>
          <label htmlFor="summary">Summary<input {...field('summary')} maxLength="160" /></label>

          {lessons.map((l, i) => {
            const input = (name) => ({ id: `${name}-${l.key}`, value: l[name], onChange: (e) => change(l.key, name, e.target.value) })
            return (
              <fieldset className="lesson-edit" key={l.key}>
                <legend>Lesson {i + 1}</legend>
                <label htmlFor={`title-${l.key}`}>Lesson title<input {...input('title')} maxLength="100" /></label>
                <label htmlFor={`what-${l.key}`}>Explain it in simple words<textarea {...input('what')} rows="3" maxLength="1500" /></label>
                <label htmlFor={`like-${l.key}`}>Real-life example (optional)<input {...input('like')} maxLength="300" /></label>
                <label htmlFor={`steps-${l.key}`}>Picture: one step per line (optional)<textarea {...input('steps')} rows="3" maxLength="600" /></label>
                <label htmlFor={`code-${l.key}`}>Code example (optional)<textarea {...input('code')} rows="4" maxLength="4000" spellCheck="false" /></label>
                <div className="row three">
                  <label htmlFor={`run-${l.key}`}>Code button<select {...input('run')}>{RUNNERS.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></label>
                  <label htmlFor={`try-${l.key}`}>Task for the student<input {...input('try')} maxLength="300" /></label>
                </div>
                {lessons.length > 1 && <button type="button" className="link danger" onClick={() => setLessons((list) => list.filter((x) => x.key !== l.key))}>Remove lesson {i + 1}</button>}
              </fieldset>
            )
          })}
          {row && <p className="hint">Removing a lesson from the middle moves students' ticks by one.</p>}
          <button type="button" className="btn ghost" disabled={lessons.length >= 60} onClick={() => setLessons((list) => [...list, { ...LESSON, key: Math.max(...list.map((x) => x.key)) + 1 }])}>+ Add another lesson</button>
          <label className="row" htmlFor="published" style={{ flexDirection: 'row' }}>
            <input id="published" type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} style={{ width: 'auto' }} />
            Show this course to students
          </label>
          <button className="btn" disabled={busy}>{busy ? 'Saving…' : row ? 'Save changes' : 'Add course'}</button>
          <p className="verdict" role="alert">{note}</p>
        </form>
        <div className="preview">
          <p className="sub">Live preview</p>
          <CourseCard course={draft} progress={0} open={() => {}} />
        </div>
      </div>
    </section>
  )
}
