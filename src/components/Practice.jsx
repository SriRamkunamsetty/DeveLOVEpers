import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../lib/auth.jsx'
import { useQuizSync } from '../lib/data.js'

const SET = 10

// Question practice in small sets. Synced to Supabase when logged in, localStorage for guests.
export default function Practice({ id, list, onPerfect, onError }) {
  const { uid } = useAuth()
  const { answers: picks, saveAnswers: setPicks, status, ready } = useQuizSync(uid, id, 'practice', list, onError)
  const [at, setAt] = useState(0)
  const positioned = useRef('')

  useEffect(() => {
    const key = `${uid || 'guest'}:${id}`
    if (!ready || positioned.current === key) return
    positioned.current = key
    const open = list.findIndex((_, i) => picks[i] === undefined)
    setAt(Math.max(0, open))
  }, [ready, uid, id, list, picks])

  const [question, options, answer, why] = list[at]
  const pick = picks[at]
  const set = Math.floor(at / SET)
  const sets = Math.ceil(list.length / SET)
  const tried = Object.keys(picks).filter((i) => list[i])
  const right = tried.filter((i) => picks[i] === list[i][2]).length
  const inSet = list.slice(set * SET, (set + 1) * SET)

  const choose = (i) => {
    const next = { ...picks, [at]: i }
    setPicks(next)
    if (inSet.every((q, k) => next[set * SET + k] === q[2])) onPerfect?.()
  }
  const clearSet = () => {
    const next = { ...picks }
    inSet.forEach((_, k) => delete next[set * SET + k])
    setPicks(next)
    setAt(set * SET)
  }

  return (
    <section className="quiz practice">
      <h2>Practice questions</h2>
      <p className="score">{list.length} questions · {tried.length} tried · {right} right{status ? ` · ${status}` : ''}</p>
      <div className="score-bar" aria-hidden="true"><i style={{ width: `${(right / list.length) * 100}%` }} /></div>
      {sets > 1 && (
        <label className="set-pick">Set
          <select value={set} onChange={(e) => setAt(Number(e.target.value) * SET)}>
            {Array.from({ length: sets }, (_, s) => <option key={s} value={s}>{s + 1}: questions {s * SET + 1} to {Math.min((s + 1) * SET, list.length)}</option>)}
          </select>
        </label>
      )}
      <div className="set-dots">
        {inSet.map((q, k) => {
          const i = set * SET + k
          const state = picks[i] === undefined ? '' : picks[i] === q[2] ? 'right' : 'wrong'
          return <button key={i} className={`${state} ${i === at ? 'here' : ''}`} onClick={() => setAt(i)} aria-label={`Question ${i + 1}`}>{i + 1}</button>
        })}
      </div>
      <p className="question" key={at}>{question}</p>
      {options.map((o, i) => (
        <button key={`${at}-${i}`} className={`choice ${pick === undefined ? '' : i === answer ? 'right' : i === pick ? 'wrong' : ''}`}
          disabled={pick !== undefined} onClick={() => choose(i)}>{o}</button>
      ))}
      {pick !== undefined && <p className="verdict" aria-live="polite"><b>{pick === answer ? 'Correct.' : 'Not quite.'}</b> {why}</p>}
      <div className="row between">
        <button className="btn ghost" disabled={at === 0} onClick={() => setAt(at - 1)}>← Back</button>
        <button className="btn" disabled={at === list.length - 1} onClick={() => setAt(at + 1)}>Next →</button>
      </div>
      <p><button className="link" onClick={clearSet}>Clear this set and try again</button></p>
    </section>
  )
}
