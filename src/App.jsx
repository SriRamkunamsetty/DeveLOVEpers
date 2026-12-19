import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { COURSES } from './data/courses.js'
import { calm } from './store.js'
import logo from './assets/logo.webp'
import Chakra from './components/Chakra.jsx'
import AccountMenu from './components/AccountMenu.jsx'
import Home from './pages/Home.jsx'
import Courses from './pages/Courses.jsx'
import CourseDetail from './pages/CourseDetail.jsx'
import Learning from './pages/Learning.jsx'
import Studio from './pages/Studio.jsx'
import Admin from './pages/Admin.jsx'
import Login from './pages/Login.jsx'
import Lesson from './pages/Lesson.jsx'
import Jobs from './pages/Jobs.jsx'
import JobDetail from './pages/JobDetail.jsx'
import { ROLES } from './data/roles.js'
import { useAuth } from './lib/auth.jsx'
import { useLive, useProgress, toCourse } from './lib/data.js'
import { supabase } from './lib/supabase.js'

// id, label on wide screens, label on phones
const PUBLIC_NAV = [['home', 'Home', 'Home'], ['jobs', 'Jobs', 'Jobs'], ['courses', 'Courses', 'Courses']]
const STUDENT_NAV = [...PUBLIC_NAV, ['learning', 'My learning', 'Learning']]
const ADMIN_NAV = [...PUBLIC_NAV, ['studio', 'Add course', 'Add'], ['admin', 'Dashboard', 'Admin']]
const readHash = () => window.location.hash.slice(1) || 'home'
const linkProblem = () => new URLSearchParams(window.location.search).get('error_description')

export const Word = () => <>Deve<span className="love">LOVE</span>pers</>
const Spinner = () => <div className="spinner" role="status" aria-label="Loading"><Chakra size={72} className="spin" /></div>

export default function App() {
  const auth = useAuth()
  const [toast, setToast] = useState(() => linkProblem() || '')
  const [route, setRoute] = useState(readHash)
  const [sweep, setSweep] = useState(0)
  const [filter, setFilter] = useState('All')
  const { progress, setProgress, ready, days } = useProgress(auth.uid, setToast)
  const courseRows = useLive('courses', () => supabase.from('courses').select('*').order('created_at'), [auth.uid, auth.isAdmin])
  const [intro, setIntro] = useState(() => {
    try { return !calm() && !sessionStorage.getItem('dl-intro') } catch { return false }
  })
  const current = useRef(route)
  const timers = useRef([])
  const cameFrom = useRef('')
  const savedRoute = useRef('')
  const added = (courseRows.data || []).map(toCourse)
  const courses = [...COURSES, ...added.filter((c) => c.published)]
  const allCourses = [...COURSES, ...added]
  const nav = auth.isAdmin ? ADMIN_NAV : STUDENT_NAV

  const show = (next) => { current.current = next; setRoute(next); window.scrollTo({ top: 0, behavior: 'instant' }) }
  const writeHash = (next) => { try { window.location.hash = next } catch { /* sandboxed preview */ } }

  const go = (next, from) => {
    if (next === current.current) return
    if (next === 'login') cameFrom.current = current.current
    timers.current.forEach(clearTimeout)
    if (from && document.startViewTransition && !calm()) {
      // the clicked card grows into the course header
      from.style.viewTransitionName = 'course'
      current.current = next
      document.startViewTransition(() => { from.style.viewTransitionName = ''; flushSync(() => show(next)) })
      writeHash(next)
    } else if (calm()) { show(next); writeHash(next) }
    else {
      current.current = next
      setSweep((s) => s + 1)
      timers.current = [
        setTimeout(() => { show(next); writeHash(next) }, 430),
        setTimeout(() => setSweep(0), 1000),
      ]
    }
  }
  const open = (id, from) => go(`course-${id}`, from)

  useEffect(() => {
    const onHash = () => { if (readHash() !== current.current) show(readHash()) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (!intro) return
    try { sessionStorage.setItem('dl-intro', '1') } catch { /* storage blocked */ }
    const t = setTimeout(() => setIntro(false), 2100)
    return () => clearTimeout(t)
  }, [intro])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 6000)
    return () => clearTimeout(t)
  }, [toast])

  useEffect(() => {
    try {
      const saved = localStorage.getItem('dl-theme')
      if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved
    } catch { /* storage blocked */ }
  }, [])

  // Apply the user's cloud-saved theme preference on login or remote change.
  useEffect(() => {
    const t = auth.profile?.theme
    if (t === 'light' || t === 'dark') {
      document.documentElement.dataset.theme = t
      try { localStorage.setItem('dl-theme', t) } catch { /* storage blocked */ }
    }
  }, [auth.profile?.theme])

  // Persist the learner's last visited course, lesson, or job path to Supabase.
  useEffect(() => {
    if (!auth.uid || !auth.profile) { savedRoute.current = ''; return }
    if (!/^(course-|learn-|job-)/.test(route)) return
    if (auth.profile.last_route === route || savedRoute.current === route) return
    const t = setTimeout(() => {
      savedRoute.current = route
      auth.saveProfile({ last_route: route })
    }, 1200)
    return () => clearTimeout(t)
  }, [auth.uid, auth.profile, route])

  const toggleTheme = () => {
    const root = document.documentElement
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
    const next = dark ? 'light' : 'dark'
    root.dataset.theme = next
    try { localStorage.setItem('dl-theme', next) } catch { /* storage blocked */ }
    if (auth.uid && auth.profile) auth.saveProfile({ theme: next })
  }

  const course = route.startsWith('course-') ? allCourses.find((x) => `course-${x.id}` === route) : null
  const [learnId, learnNo] = route.startsWith('learn-') ? route.slice(6).split('--') : []
  const learning = allCourses.find((x) => x.id === learnId && x.lessons[Number(learnNo)])
  const role = route.startsWith('job-') ? ROLES.find((x) => `job-${x.id}` === route) : null
  const editing = route.startsWith('studio-') ? added.find((x) => `studio-${x.id}` === route) : null
  const adminOnly = route === 'admin' || route === 'studio' || route.startsWith('studio-')
  const page = auth.recovery || route === 'login' ? 'login'
    : adminOnly ? (route === 'admin' ? 'admin' : 'studio')
    : role ? 'jobs' : course || learning ? 'courses'
    : [...STUDENT_NAV].some(([id]) => id === route) ? route : 'home'
  // wait for the account before showing anything that depends on it
  const waiting = page !== 'login' && (
    (adminOnly && auth.loading) ||
    ((course || learning || role || page === 'learning') && (auth.loading || !ready)) ||
    (courseRows.loading && /^(course-|learn-|studio-)x-/.test(route)))
  const shared = { courses, progress, open, go }

  const view = () => {
    if (page === 'login') return <Login go={go} onDone={(to) => go(to === 'learning' && /^(course-|learn-|job-)/.test(cameFrom.current) ? cameFrom.current : to)} />
    if (waiting) return <Spinner />
    if (adminOnly) {
      if (!auth.isAdmin) {
        return (
          <section className="wrap block page">
            <h1>Admin only</h1>
            <p className="sub">Only the admin can open this page.</p>
            <button className="btn" onClick={() => go(auth.session ? 'home' : 'login')}>{auth.session ? 'Go home' : 'Log in'}</button>
          </section>
        )
      }
      return page === 'admin'
        ? <Admin courses={courses} allCourses={allCourses} go={go} open={(id) => open(id)} courseRows={courseRows} />
        : <Studio key={editing?.id || 'new'} allCourses={allCourses} editing={editing} go={go} courseRows={courseRows} />
    }
    if (learning) return <Lesson course={learning} index={Number(learnNo)} progress={progress} setProgress={setProgress} go={go} onError={setToast} />
    if (course) return <CourseDetail key={course.id} course={course} courses={courses} progress={progress} setProgress={setProgress} go={go} open={(id) => open(id)} onError={setToast} />
    if (role) return <JobDetail key={role.id} role={role} courses={courses} progress={progress} go={go} open={(id) => open(id)} />
    if (page === 'jobs') return <Jobs {...shared} />
    if (page === 'courses') return <Courses {...shared} filter={filter} setFilter={setFilter} />
    if (page === 'learning') return <Learning {...shared} days={days} />
    return <Home {...shared} setFilter={setFilter} logo={logo} />
  }

  return (
    <>
      {intro && (
        <div className="intro" onClick={() => setIntro(false)}>
          <div className="half top" /><div className="half bottom" />
          <div className="mark"><Chakra size={130} className="draw" /><p><Word /></p></div>
        </div>
      )}
      {sweep > 0 && (
        <div className="sweep" key={sweep} aria-hidden="true"><i /><i><Chakra size={74} className="spin" /></i><i /></div>
      )}

      <header className="nav">
        <button className="brand" onClick={() => go('home')}><img src={logo} alt="" /><span><Word /></span></button>
        <nav style={{ '--at': nav.findIndex(([id]) => id === page), '--n': nav.length }}>
          {nav.some(([id]) => id === page) && <span className="pill" />}
          {nav.map(([id, label, short]) => (
            <button key={id} className={page === id ? 'on' : ''} aria-current={page === id ? 'page' : undefined}
              onClick={() => go(id)}><span className="long">{label}</span><span className="short">{short}</span></button>
          ))}
        </nav>
        <button className="icon-btn theme" onClick={toggleTheme} aria-label="Switch light or dark theme">◐</button>
        <AccountMenu go={go} page={page} />
      </header>

      <main key={auth.recovery ? 'recovery' : route}>
        {view()}
      </main>

      {toast && <p className="toast" role="alert">{toast}</p>}

      <footer>
        <Chakra size={34} className="spin slow" />
        <p><Word /></p>
        <small>People · Ideas · Code · Opportunities</small>
      </footer>
    </>
  )
}
