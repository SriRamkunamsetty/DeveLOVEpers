import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../lib/auth.jsx'
import { useCodeDraft } from '../lib/data.js'

// Runs lesson code inside the visitor's browser. Nothing is sent to a server.
const SKULPT = 'https://cdn.jsdelivr.net/npm/skulpt@1.2.0/dist/'
const SQLJS = 'https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/sql-asm.js'

const loading = {}
const load = (src) => (loading[src] ||= new Promise((ok, fail) => {
  const s = document.createElement('script')
  s.src = src
  s.onload = ok
  s.onerror = () => { delete loading[src]; s.remove(); fail(new Error('Could not download the code runner. Check your internet and press Run again.')) }
  document.head.append(s)
}))

export const SEED = `
CREATE TABLE students (id INTEGER, name TEXT, branch TEXT, city TEXT, marks INTEGER);
INSERT INTO students VALUES (1,'Asha','CSE','Ongole',81),(2,'Ravi','ECE','Guntur',67),(3,'Meena','CSDS','Ongole',92),(4,'Kiran','CSE','Vijayawada',55),(5,'Divya','CSDS','Guntur',74);
CREATE TABLE fees (student_id INTEGER, amount INTEGER, paid TEXT);
INSERT INTO fees VALUES (1,45000,'yes'),(2,45000,'no'),(3,50000,'yes'),(5,50000,'no');
`

const WORKER = `
const show = (v) => typeof v === 'object' && v !== null ? JSON.stringify(v) : String(v)
console.log = (...a) => postMessage({ line: a.map(show).join(' ') })
onmessage = (e) => {
  try { new Function(e.data)() } catch (err) { postMessage({ line: err.name + ': ' + err.message }) }
  postMessage({ ran: true })
}
`

const PAGE = '<base href="about:srcdoc"><style>body{font-family:system-ui,sans-serif;color:#111;margin:14px}</style>'

async function python(code) {
  await load(SKULPT + 'skulpt.min.js')
  await load(SKULPT + 'skulpt-stdlib.js')
  const { Sk } = window
  let out = ''
  Sk.configure({
    __future__: Sk.python3,
    output: (t) => { out += t },
    read: (f) => { if (!Sk.builtinFiles?.files[f]) throw new Error(`Module not found: ${f}`); return Sk.builtinFiles.files[f] },
  })
  Sk.execLimit = 4000
  try { await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, code, true)) }
  catch (e) { out += String(e) }
  return out
}

async function sql(code) {
  await load(SQLJS)
  const SQL = await window.initSqlJs()
  const db = new SQL.Database()
  try { db.run(SEED); return db.exec(code) } finally { db.close() }
}

export default function Runner({ lang, start, courseId, lesson, onError }) {
  const { uid } = useAuth()
  const { code, updateCode, saveNow, resetCode, status } = useCodeDraft(uid, courseId, lesson, lang, start, onError)
  const [out, setOut] = useState(null)
  const [busy, setBusy] = useState(false)
  const worker = useRef(null)
  const timer = useRef(0)
  const stop = () => { clearTimeout(timer.current); worker.current?.terminate(); worker.current = null }
  useEffect(() => stop, [])

  const run = async () => {
    stop()
    saveNow(code)
    if (lang === 'html') return setOut({ page: PAGE + code, n: Date.now() })
    if (lang === 'js') {
      let lines = [], ran = false
      try {
        const url = URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' }))
        const w = (worker.current = new Worker(url))
        URL.revokeObjectURL(url)
        setOut({ text: '' })
        w.onmessage = (e) => {
          if (e.data.ran) ran = true
          else if (lines.length < 200) { lines = [...lines, e.data.line]; setOut({ text: lines.join('\n') }) }
        }
        w.postMessage(code)
        timer.current = setTimeout(() => { stop(); if (!ran) setOut({ text: [...lines, 'Stopped: the code ran too long. Is there a loop that never ends?'].join('\n') }) }, 5000)
      } catch (e) { setOut({ text: e.message }) }
      return
    }
    setBusy(true)
    try { setOut(lang === 'sql' ? { tables: await sql(code) } : { text: await python(code) }) }
    catch (e) { setOut({ text: String(e.message || e) }) }
    setBusy(false)
  }

  const keys = (e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') run() }
  return (
    <div className="runner">
      <textarea id="code" aria-label="Code you can edit" spellCheck="false" value={code} rows={Math.min(18, code.split('\n').length + 1)}
        onChange={(e) => updateCode(e.target.value)} onKeyDown={keys} />
      <div className="row">
        <button className="btn" onClick={run} disabled={busy}>{busy ? 'Running…' : '▶ Run code'}</button>
        <button className="link" onClick={() => { stop(); resetCode(); setOut(null) }}>Reset</button>
        {status && <small className="sync-status" aria-live="polite">{status}</small>}
      </div>
      {lang === 'sql' && <p className="hint">Practice tables: students (id, name, branch, city, marks) and fees (student_id, amount, paid).</p>}
      {out && (
        <div className="output" aria-live="polite">
          <small>Result</small>
          {out.page !== undefined ? <iframe key={out.n} title="Your page" sandbox="allow-scripts" srcDoc={out.page} />
            : out.tables ? (out.tables.length ? out.tables.map((t, i) => (
              <div className="v-table" key={i}><table>
                <thead><tr>{t.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
                <tbody>{t.values.map((r, j) => <tr key={j}>{r.map((x, k) => <td key={k}>{String(x ?? 'NULL')}</td>)}</tr>)}</tbody>
              </table></div>)) : <pre>Done. No rows to show.</pre>)
            : <pre>{out.text || 'The code ran and printed nothing.'}</pre>}
        </div>
      )}
    </div>
  )
}
