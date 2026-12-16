import { useEffect, useState } from 'react'
import { calm } from '../store.js'

// Turns a short lesson code like "f:A>B>C" into an animated, step-by-step picture.
const clean = (s) => s.replace(/(?<=\w)_(?=\w)/g, ' ')

const parseTree = (text) => {
  let i = 0, order = 0
  const node = () => {
    let label = ''
    while (i < text.length && !'(),'.includes(text[i])) label += text[i++]
    const item = { label: clean(label.trim()), n: order++, kids: [] }
    if (text[i] === '(') {
      do { i++; item.kids.push(node()) } while (text[i] === ',')
      i++
    }
    return item
  }
  const root = node()
  return [root, order]
}

export function parseVisual(spec) {
  const kind = spec[0], body = spec.slice(2)
  if (kind === 'f' || kind === 'o') { const items = body.split('>'); return { kind, items, steps: items.length } }
  if (kind === 'b') { const items = body.split('|').map((x) => { const at = x.indexOf('='); return [x.slice(0, at), x.slice(at + 1)] }); return { kind, items, steps: items.length } }
  if (kind === 'l') { const items = body.split('|'); return { kind, items, steps: items.length } }
  if (kind === 'g') { const items = body.split(',').map((x) => { const [a, b] = x.split('='); return [a, Number(b)] }); return { kind, items, steps: items.length } }
  if (kind === 'v') {
    const cols = body.split('|').map((x) => { const at = x.indexOf('='); return [x.slice(0, at), x.slice(at + 1).split(',')] })
    return { kind, cols, steps: Math.max(...cols.map((c) => c[1].length)) }
  }
  if (kind === 'c' || kind === 't') {
    const [head, ...rest] = body.split(';')
    const marks = rest.map((s) => { const at = s.indexOf(':'); return { on: s.slice(0, at).split(',').map(Number), note: s.slice(at + 1) } })
    if (marks.length === 1) marks.unshift({ on: [], note: 'First, look at all the data' })
    if (kind === 'c') return { kind, items: head.split(' ').map(clean), marks, steps: marks.length }
    const [cols, ...rows] = head.split('/').map((r) => r.split(','))
    return { kind, cols, rows, marks, steps: marks.length }
  }
  if (kind === 'x') {
    const trace = body.split('|').map((s) => { const [line, vars, note] = s.split('~'); return { line: Number(line), vars, note } })
    return { kind, trace, steps: trace.length }
  }
  const [root, steps] = parseTree(body)
  return { kind: 'r', root, steps }
}

function Tree({ node, step }) {
  return (
    <li>
      <span className={node.n <= step ? 'lit' : ''}>{node.label}</span>
      {node.kids.length > 0 && <ul>{node.kids.map((k) => <Tree key={k.n} node={k} step={step} />)}</ul>}
    </li>
  )
}

export default function Visual({ spec, code }) {
  const v = parseVisual(spec)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(() => !calm())

  useEffect(() => {
    if (!playing) return
    const t = setTimeout(() => setStep((s) => (s + 1) % v.steps), step === v.steps - 1 ? 3200 : 1700)
    return () => clearTimeout(t)
  }, [playing, step, v.steps])

  const go = (d) => { setPlaying(false); setStep((s) => (s + d + v.steps) % v.steps) }
  const seen = (i) => (i <= step ? 'lit' : '')
  const now = (i) => (i === step ? 'now' : '')

  let art
  if (v.kind === 'f' || v.kind === 'o') art = (
    <ol className="v-flow">
      {v.items.map((x, i) => <li key={i} className={`${seen(i)} ${now(i)}`}><b>{i + 1}</b>{x}</li>)}
      {v.kind === 'o' && <li className="again">↻ and again from 1</li>}
    </ol>
  )
  else if (v.kind === 'b') art = (
    <div className="v-boxes">{v.items.map(([k, val], i) => <div key={i} className={`${seen(i)} ${now(i)}`}><span>{val}</span><small>{k}</small></div>)}</div>
  )
  else if (v.kind === 'l') art = v.items.reduceRight((inner, x, i) => <div className={`v-layer ${seen(i)} ${now(i)}`}><em>{x}</em>{inner}</div>, null)
  else if (v.kind === 'g') {
    const max = Math.max(...v.items.map((x) => x[1]))
    art = <div className="v-bars">{v.items.map(([k, n], i) => <div key={i} className={seen(i)}><span>{k}</span><i style={{ width: i <= step ? `${(n / max) * 100}%` : '0%' }} /><b>{n}</b></div>)}</div>
  }
  else if (v.kind === 'v') art = (
    <div className="v-versus">{v.cols.map(([title, list], c) => <div key={title} className={`side${c}`}><h4>{title}</h4><ul>{list.map((x, i) => <li key={i} className={seen(i)}>{x}</li>)}</ul></div>)}</div>
  )
  else if (v.kind === 'c') art = (
    <>
      <div className="v-cells">{v.items.map((x, i) => <div key={i} className={v.marks[step].on.includes(i) ? 'now' : ''}><span>{x}</span><small>{i}</small></div>)}</div>
      <p className="v-note">{v.marks[step].note}</p>
    </>
  )
  else if (v.kind === 't') art = (
    <>
      <div className="v-table"><table>
        <thead><tr>{v.cols.map((x) => <th key={x}>{x}</th>)}</tr></thead>
        <tbody>{v.rows.map((r, i) => <tr key={i} className={v.marks[step].on.includes(i + 1) ? 'now' : ''}>{r.map((x, j) => <td key={j}>{x}</td>)}</tr>)}</tbody>
      </table></div>
      <p className="v-note">{v.marks[step].note}</p>
    </>
  )
  else if (v.kind === 'x') {
    const t = v.trace[step]
    art = (
      <div className="v-trace">
        <pre>{code.split('\n').map((line, i) => <div key={i} className={t.line === i + 1 ? 'now' : ''}><i>{i + 1}</i>{line || ' '}</div>)}</pre>
        <div><p className="v-vars">{t.vars}</p><p className="v-note">{t.note}</p></div>
      </div>
    )
  }
  else art = <ul className="v-tree"><Tree node={v.root} step={step} /></ul>

  return (
    <figure className="visual">
      <figcaption>
        <strong>See it</strong>
        <span>Step {step + 1} of {v.steps}</span>
        <button className="icon-btn" onClick={() => go(-1)} aria-label="Previous step">←</button>
        <button className="icon-btn" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause' : 'Play'}>{playing ? '❚❚' : '▶'}</button>
        <button className="icon-btn" onClick={() => go(1)} aria-label="Next step">→</button>
      </figcaption>
      {art}
    </figure>
  )
}
