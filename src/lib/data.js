import { useCallback, useEffect, useRef, useState } from 'react'
import { supabase, explain } from './supabase.js'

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
const readGuest = () => { try { return JSON.parse(localStorage.getItem(GUEST)) || {} } catch { return {} } }
const writeGuest = (v) => { try { v ? localStorage.setItem(GUEST, JSON.stringify(v)) : localStorage.removeItem(GUEST) } catch { /* storage blocked */ } }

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
        const mark = await supabase.from('activity').upsert({ user_id: uid }, { onConflict: 'user_id,day', ignoreDuplicates: true })
        if (!mark.error) {
          const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
          setDays((d) => (d.includes(today) ? d : [today, ...d]))
        }
      }
      pending.current--
      if (error) { report.current(explain(error)); load() }
    }).catch((e) => { pending.current--; report.current(explain(e)) })
  }

  return { progress: !uid ? guest : cloud.uid === uid ? cloud.map : {}, setProgress, ready, days }
}
