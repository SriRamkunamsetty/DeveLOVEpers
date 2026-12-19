import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase, explain, isMissingSchema } from './supabase.js'

const todayKey = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
const readJson = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } }
const writeJson = (key, value) => {
  try { value === null ? localStorage.removeItem(key) : localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage blocked */ }
}

// Marks today (India time) as active in public.activity so streaks stay accurate across all study actions.
export async function recordActivity(uid, onDay) {
  if (!uid) return
  const { error } = await supabase.from('activity').upsert({ user_id: uid }, { onConflict: 'user_id,day', ignoreDuplicates: true })
  if (!error) onDay?.(todayKey())
}

// Generates a readable verification ID such as DLP-A7K2-9M4Q using OS cryptographic randomness.
function makeCertificateCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const bytes = new Uint8Array(8)
  crypto.getRandomValues(bytes)
  const part = (offset) => Array.from(bytes.slice(offset, offset + 4), (b) => chars[b % chars.length]).join('')
  return `DLP-${part(0)}-${part(4)}`
}

// Loads rows and loads them again whenever one of the tables changes, on any device.
// tables is one name or a comma separated list.
export function useLive(tables, load, deps = [], enabled = true) {
  const [state, setState] = useState({ data: null, error: null })
  const loader = useRef(load)
  loader.current = load
  const turn = useRef(0)

  const refresh = useCallback(async () => {
    const mine = ++turn.current
    const { data, error } = await loader.current()
    if (mine !== turn.current) return
    setState((s) => (error ? { data: s.data, error: explain(error) } : { data, error: null }))
  }, [])

  useEffect(() => {
    turn.current++
    setState({ data: null, error: null })
    if (!enabled) return
    refresh()
    let timer = 0
    const soon = () => { clearTimeout(timer); timer = setTimeout(refresh, 250) }
    let channel = supabase.channel(`live-${tables}-${Math.random().toString(36).slice(2)}`)
    for (const table of tables.split(',')) channel = channel.on('postgres_changes', { event: '*', schema: 'public', table }, soon)
    channel.subscribe()
    window.addEventListener('focus', soon)
    return () => { clearTimeout(timer); window.removeEventListener('focus', soon); supabase.removeChannel(channel) }
  }, [tables, enabled, refresh, ...deps])

  return { ...state, loading: enabled && state.data === null && !state.error, refresh }
}

// A course written by the admin, in the same shape as the built-in ones
export function toCourse(row) {
  const lessons = Array.isArray(row.lessons) ? row.lessons : []
  return {
    id: row.id, title: row.title, category: row.category, level: row.level, hours: row.hours, summary: row.summary,
    published: row.published, custom: true, quiz: null, raw: row,
    lessons: lessons.map((l) => l.title),
    notes: lessons.map((l) => {
      const steps = (l.steps || '').split('\n').map((x) => x.trim().replaceAll('>', '→')).filter(Boolean)
      return { title: l.title, what: l.what || '', like: l.like || '', code: l.code || '', try: l.try || '', run: l.run || false, visual: steps.length ? `f:${steps.join('>')}` : '' }
    }),
  }
}

const GUEST = 'dl-progress'
const readGuest = () => readJson(GUEST, {})
const writeGuest = (v) => writeJson(GUEST, v)

// { courseId: { done: [lesson numbers] } }
// Logged out it stays in this browser. Logged in it lives in the database.
export function useProgress(uid, onError) {
  const [guest, setGuest] = useState(readGuest)
  const [cloud, setCloud] = useState({ uid: null, map: {}, failed: false })
  const [days, setDays] = useState([])
  const latest = useRef({})
  const queue = useRef(Promise.resolve())
  const pending = useRef(0)
  const report = useRef(onError)
  report.current = onError
  const ready = !uid || cloud.uid === uid

  const put = (map, failed = false) => { latest.current = map; setCloud({ uid, map, failed }) }

  const load = useCallback(async () => {
    if (!uid || pending.current) return
    const [p, a] = await Promise.all([
      supabase.from('progress').select('course_id, done').eq('user_id', uid),
      supabase.from('activity').select('day').eq('user_id', uid).order('day', { ascending: false }).limit(400),
    ])
    if (pending.current) return
    if (p.error) { report.current(explain(p.error)); return put(latest.current, true) }
    const map = Object.fromEntries(p.data.map((r) => [r.course_id, { done: r.done }]))

    // work done before logging in moves into the account once
    const before = readGuest()
    const rows = Object.entries(before).map(([id, v]) => {
      const done = [...new Set([...(map[id]?.done || []), ...(v.done || [])])].filter(Number.isInteger)
      return { user_id: uid, course_id: id, done }
    })
    if (rows.length) {
      const { error } = await supabase.from('progress').upsert(rows)
      if (!error) { rows.forEach((r) => { map[r.course_id] = { done: r.done } }); writeGuest(null); setGuest({}) }
    }
    put(map)
    if (!a.error) setDays(a.data.map((r) => r.day))
  }, [uid])

  useEffect(() => {
    latest.current = {}
    pending.current = 0
    setDays([])
    setCloud({ uid: null, map: {}, failed: false })
    if (!uid) return
    load()
    let timer = 0
    const soon = () => { clearTimeout(timer); timer = setTimeout(load, 400) }
    const channel = supabase.channel(`progress-${uid}-${Math.random().toString(36).slice(2)}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'progress', filter: `user_id=eq.${uid}` }, soon)
      .subscribe()
    window.addEventListener('focus', soon)
    return () => { clearTimeout(timer); window.removeEventListener('focus', soon); supabase.removeChannel(channel) }
  }, [uid, load])

  const setProgress = (change) => {
    if (!uid) {
      setGuest((g) => { const next = typeof change === 'function' ? change(g) : change; writeGuest(next); return next })
      return
    }
    // never write over the account before it has loaded
    if (cloud.uid !== uid || cloud.failed) return report.current('Your progress has not loaded yet. Reload the page and try again.')
    const before = latest.current
    const next = typeof change === 'function' ? change(before) : change
    put(next)
    const rows = Object.keys(next).filter((id) => next[id] !== before[id]).map((id) => ({ user_id: uid, course_id: id, done: next[id].done }))
    if (!rows.length) return
    pending.current++
    queue.current = queue.current.then(async () => {
      const { error } = await supabase.from('progress').upsert(rows)
      if (!error && rows.some((r) => r.done.length)) {
        await recordActivity(uid, (today) => setDays((d) => (d.includes(today) ? d : [today, ...d])))
      }
      pending.current--
      if (error) { report.current(explain(error)); load() }
    }).catch((e) => { pending.current--; report.current(explain(e)) })
  }

  return { progress: !uid ? guest : cloud.uid === uid ? cloud.map : {}, setProgress, ready, days }
}

// Syncs practice set & quick-check quiz answers to public.quiz_attempts.
// Logged-out answers stay in localStorage and merge into Supabase on login.
export function useQuizSync(uid, courseId, quizKind, list, onError) {
  const storageKey = quizKind === 'quick' ? `dl-quick-${courseId}` : `dl-quiz-${courseId}`
  const [guest, setGuest] = useState(() => readJson(storageKey, {}))
  const [cloud, setCloud] = useState({ key: '', answers: {}, fallback: false })
  const [status, setStatus] = useState('')
  const latest = useRef({})
  const queue = useRef(Promise.resolve())
  const pending = useRef(0)
  const report = useRef(onError)
  report.current = onError
  const syncKey = `${uid || 'guest'}:${courseId}:${quizKind}`

  const computeCounts = useCallback((answers) => {
    const entries = Object.entries(answers || {}).filter(([i, v]) => list[i] && Number.isInteger(v))
    const answered = entries.length
    const correct = entries.filter(([i, v]) => v === (Array.isArray(list[i]) ? list[i][2] : list[i].answer)).length
    return { answered_count: answered, correct_count: correct }
  }, [list])

  useEffect(() => {
    if (uid) return
    setGuest(readJson(storageKey, {}))
    setStatus('Saved in this browser')
  }, [uid, storageKey])

  const load = useCallback(async () => {
    if (!uid || pending.current) return
    const { data, error } = await supabase.from('quiz_attempts')
      .select('answers')
      .eq('user_id', uid)
      .eq('course_id', courseId)
      .eq('quiz_kind', quizKind)
      .maybeSingle()
    if (pending.current) return
    if (error) {
      if (isMissingSchema(error)) {
        const local = readJson(storageKey, {})
        latest.current = local
        setCloud({ key: syncKey, answers: local, fallback: true })
        setStatus('Saved locally (run migration 002 for cloud sync)')
        return
      }
      report.current?.(explain(error))
      setCloud({ key: syncKey, answers: latest.current, fallback: false })
      return
    }

    const remote = data?.answers && typeof data.answers === 'object' ? data.answers : {}
    const before = readJson(storageKey, null)
    let merged = remote
    if (before && typeof before === 'object' && Object.keys(before).length) {
      merged = { ...before, ...remote }
      const counts = computeCounts(merged)
      const up = await supabase.from('quiz_attempts').upsert({ user_id: uid, course_id: courseId, quiz_kind: quizKind, answers: merged, ...counts })
      if (!up.error) { writeJson(storageKey, null); setGuest({}) }
    }
    latest.current = merged
    setCloud({ key: syncKey, answers: merged, fallback: false })
    setStatus(Object.keys(merged).length ? 'Synced to cloud' : '')
  }, [uid, courseId, quizKind, storageKey, syncKey, computeCounts])

  useEffect(() => {
    latest.current = {}
    pending.current = 0
    if (!uid) return
    setStatus('Loading…')
    load()
    const channel = supabase.channel(`quiz-${uid}-${courseId}-${quizKind}-${Math.random().toString(36).slice(2)}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'quiz_attempts', filter: `user_id=eq.${uid}` }, (payload) => {
        const row = payload.new?.course_id ? payload.new : payload.old
        if (row?.course_id === courseId && row?.quiz_kind === quizKind) load()
      })
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [uid, courseId, quizKind, load])

  const saveAnswers = (nextRaw) => {
    const next = typeof nextRaw === 'function' ? nextRaw(uid ? latest.current : guest) : nextRaw
    if (!uid || cloud.fallback) {
      writeJson(storageKey, Object.keys(next).length ? next : null)
      setGuest(next)
      if (cloud.fallback) { latest.current = next; setCloud((c) => ({ ...c, answers: next })) }
      setStatus(cloud.fallback ? 'Saved locally (run migration 002 for cloud sync)' : 'Saved in this browser')
      return
    }
    latest.current = next
    setCloud({ key: syncKey, answers: next, fallback: false })
    setStatus('Saving…')
    pending.current++
    queue.current = queue.current.then(async () => {
      const hasAny = Object.keys(next).length > 0
      const res = hasAny
        ? await supabase.from('quiz_attempts').upsert({ user_id: uid, course_id: courseId, quiz_kind: quizKind, answers: next, ...computeCounts(next) })
        : await supabase.from('quiz_attempts').delete().eq('user_id', uid).eq('course_id', courseId).eq('quiz_kind', quizKind)
      if (!res.error && hasAny) await recordActivity(uid)
      pending.current--
      if (res.error) { setStatus(''); report.current?.(explain(res.error)); load() }
      else setStatus(hasAny ? 'Synced to cloud' : 'Cleared')
    }).catch((e) => { pending.current--; report.current?.(explain(e)) })
  }

  return {
    answers: !uid ? guest : cloud.key === syncKey ? cloud.answers : {},
    saveAnswers,
    status,
    ready: !uid || cloud.key === syncKey,
  }
}

// Syncs edited code runner snippets to public.code_drafts (strictly private per user).
export function useCodeDraft(uid, courseId, lesson, lang, defaultCode, onError) {
  const storageKey = `dl-code-${courseId}-${lesson}`
  const [code, setCode] = useState(() => (!uid ? readJson(storageKey, null)?.code ?? defaultCode : defaultCode))
  const [status, setStatus] = useState('')
  const [fallback, setFallback] = useState(false)
  const timer = useRef(0)
  const report = useRef(onError)
  report.current = onError

  useEffect(() => {
    clearTimeout(timer.current)
    setFallback(false)
    if (!uid) {
      const saved = readJson(storageKey, null)
      setCode(typeof saved?.code === 'string' ? saved.code : defaultCode)
      setStatus(saved ? 'Saved in this browser' : '')
      return
    }
    let alive = true
    setStatus('')
    supabase.from('code_drafts')
      .select('code')
      .eq('user_id', uid)
      .eq('course_id', courseId)
      .eq('lesson', lesson)
      .maybeSingle()
      .then(async ({ data, error }) => {
        if (!alive) return
        if (error) {
          if (isMissingSchema(error)) {
            const saved = readJson(storageKey, null)
            setFallback(true)
            setCode(typeof saved?.code === 'string' ? saved.code : defaultCode)
            setStatus(saved ? 'Saved locally' : '')
            return
          }
          report.current?.(explain(error))
          setCode(defaultCode)
          return
        }
        if (typeof data?.code === 'string') {
          setCode(data.code)
          setStatus('Loaded from cloud')
          return
        }
        // Migrate guest draft once if the user edited before logging in.
        const guest = readJson(storageKey, null)
        if (typeof guest?.code === 'string' && guest.code !== defaultCode) {
          setCode(guest.code)
          const up = await supabase.from('code_drafts').upsert({ user_id: uid, course_id: courseId, lesson, lang, code: guest.code })
          if (!alive) return
          if (!up.error) { writeJson(storageKey, null); setStatus('Synced to cloud') }
        } else {
          setCode(defaultCode)
        }
      })
    return () => { alive = false; clearTimeout(timer.current) }
  }, [uid, courseId, lesson, lang, defaultCode, storageKey])

  const persist = useCallback(async (nextCode) => {
    if (nextCode.length > 20000) return setStatus('Too long to save (max 20,000 chars)')
    if (!uid || fallback) {
      if (nextCode === defaultCode) { writeJson(storageKey, null); setStatus('') }
      else { writeJson(storageKey, { code: nextCode, lang }); setStatus(fallback ? 'Saved locally' : 'Saved in this browser') }
      return
    }
    setStatus('Saving…')
    if (nextCode === defaultCode || !nextCode.trim()) {
      const { error } = await supabase.from('code_drafts').delete().eq('user_id', uid).eq('course_id', courseId).eq('lesson', lesson)
      if (error) { setStatus(''); report.current?.(explain(error)) }
      else setStatus('')
      return
    }
    const { error } = await supabase.from('code_drafts').upsert({ user_id: uid, course_id: courseId, lesson, lang, code: nextCode })
    if (error) { setStatus(''); report.current?.(explain(error)) }
    else { setStatus('Saved to cloud'); recordActivity(uid) }
  }, [uid, fallback, defaultCode, storageKey, courseId, lesson, lang])

  const updateCode = (nextCode) => {
    setCode(nextCode)
    setStatus(uid && !fallback ? 'Saving…' : nextCode === defaultCode ? '' : 'Saved in this browser')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => persist(nextCode), 700)
  }

  const saveNow = (nextCode = code) => {
    clearTimeout(timer.current)
    if (nextCode !== defaultCode) persist(nextCode)
  }

  const resetCode = () => {
    clearTimeout(timer.current)
    setCode(defaultCode)
    persist(defaultCode)
  }

  return { code, updateCode, saveNow, resetCode, status }
}

// Loads & issues persistent, verifiable certificate records in public.certificates.
export function useCertificates(uid, enabled = true) {
  const [map, setMap] = useState({})
  const [missing, setMissing] = useState(false)

  const load = useCallback(async () => {
    if (!uid || !enabled) return
    const { data, error } = await supabase.from('certificates').select('*').eq('user_id', uid)
    if (error) {
      if (isMissingSchema(error)) setMissing(true)
      return
    }
    setMissing(false)
    setMap(Object.fromEntries((data || []).map((r) => [r.course_id, r])))
  }, [uid, enabled])

  useEffect(() => {
    setMap({})
    setMissing(false)
    if (!uid || !enabled) return
    load()
    const channel = supabase.channel(`certs-${uid}-${Math.random().toString(36).slice(2)}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'certificates', filter: `user_id=eq.${uid}` }, load)
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [uid, enabled, load])

  const ensureCertificate = async (courseId, courseTitle, recipientName) => {
    if (!uid || missing || !recipientName) return map[courseId] || null
    const existing = map[courseId]
    if (existing) {
      if (existing.recipient_name !== recipientName || existing.course_title !== courseTitle) {
        const { data } = await supabase.from('certificates')
          .update({ recipient_name: recipientName.slice(0, 80), course_title: courseTitle.slice(0, 120) })
          .eq('user_id', uid).eq('course_id', courseId).select().single()
        if (data) { setMap((m) => ({ ...m, [courseId]: data })); return data }
      }
      return existing
    }
    const row = {
      user_id: uid,
      course_id: courseId,
      certificate_code: makeCertificateCode(),
      recipient_name: recipientName.slice(0, 80),
      course_title: courseTitle.slice(0, 120),
    }
    const { data, error } = await supabase.from('certificates').insert(row).select().single()
    if (!error && data) { setMap((m) => ({ ...m, [courseId]: data })); return data }
    return null
  }

  return { certs: map, ensureCertificate, missing }
}
