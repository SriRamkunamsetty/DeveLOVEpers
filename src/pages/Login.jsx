import { useState } from 'react'
import Chakra from '../components/Chakra.jsx'
import Field from '../components/Field.jsx'
import { useAuth } from '../lib/auth.jsx'
import { supabase, explain } from '../lib/supabase.js'
import { COURSES } from '../data/courses.js'
import { ROLES } from '../data/roles.js'
import { calm } from '../store.js'

const ART = {
  student: {
    title: ['Learn.', 'Build.', 'Get hired.'],
    lines: [`${COURSES.length} courses with pictures and code you can run`, `${ROLES.length} job paths, step by step`, 'Your progress, notes and streak on every device'],
    chips: ['React', 'Python', 'SQL', 'AI', 'Cloud', 'Security'],
  },
  admin: {
    title: ['Teach.', 'Guide.', 'Grow.'],
    lines: ['Add and publish your own courses', 'See how students are learning, live', 'Answer doubts and post announcements'],
    chips: ['Courses', 'Students', 'Doubts', 'News', 'Stats', 'Publish'],
  },
}

const strength = (p) => [p.length >= 8, /[a-z]/.test(p) && /[A-Z]/.test(p), /\d/.test(p), /[^A-Za-z0-9]/.test(p)].filter(Boolean).length
const STRENGTH = ['Too short', 'Weak', 'Okay', 'Good', 'Strong']

export default function Login({ go, onDone }) {
  const auth = useAuth()
  const [role, setRole] = useState('student')
  const [mode, setMode] = useState('login') // login | register | forgot | sent
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [welcome, setWelcome] = useState('')
  const [sentText, setSentText] = useState('')
  const [shake, setShake] = useState(0)
  const [wasIn] = useState(() => !!auth.session)

  const art = ART[role]
  const field = (name) => ({ id: `auth-${name}`, value: form[name], onChange: (e) => { setForm({ ...form, [name]: e.target.value }); setError('') } })
  const fail = (text) => { setError(text); setShake((n) => n + 1); setBusy(false) }
  const change = (next) => { setMode(next); setError(''); setForm((f) => ({ ...f, password: '' })) }
  const pickRole = (next) => { setRole(next); change('login') }

  const success = (name, to) => {
    setWelcome(name)
    setTimeout(() => onDone(to), calm() ? 200 : 1300)
  }

  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    const email = form.email.trim()
    const newPassword = auth.recovery
    if (!newPassword && !/^\S+@\S+\.\S+$/.test(email)) return fail('Enter a valid email address.')
    if (newPassword || mode === 'register') {
      if (mode === 'register' && !newPassword && form.name.trim().length < 2) return fail('Enter your name.')
      if (form.password.length < 8) return fail('Use at least 8 characters in the password.')
    } else if (mode === 'login' && !form.password) return fail('Enter your password.')
    setBusy(true)
    setError('')
    try {
      if (newPassword) {
        const { error: e1 } = await auth.setPassword(form.password)
        if (e1) return fail(explain(e1))
        return success('Password changed', 'learning')
      }
      if (mode === 'forgot') {
        const { error: e1 } = await auth.sendReset(email)
        if (e1) return fail(explain(e1))
        setSentText(`If ${email} has an account, a link to set a new password is on its way.`)
        setBusy(false)
        return change('sent')
      }
      if (mode === 'register') {
        const { data, error: e1 } = await auth.signUp(email, form.password, form.name.trim())
        if (e1) return fail(explain(e1))
        if (data.session) return success(`Welcome, ${form.name.trim().split(' ')[0]}!`, 'learning')
        if (data.user && data.user.identities?.length === 0) return fail('This email already has an account. Try logging in.')
        setSentText(`We sent a link to ${email}. Open it to finish creating your account.`)
        setBusy(false)
        return change('sent')
      }
      const { data, error: e1 } = await auth.signIn(email, form.password)
      if (e1) return fail(explain(e1))
      const { data: me, error: e2 } = await supabase.from('profiles').select('full_name, role, blocked').eq('id', data.user.id).single()
      if (role === 'admin' && (e2 || me.role !== 'admin' || me.blocked)) {
        await auth.signOut()
        return fail(e2 ? explain(e2) : 'This account is not an admin. Use the Student tab.')
      }
      const first = me?.full_name?.split(' ')[0]
      success(first ? `Welcome back, ${first}!` : 'Welcome back!', me?.role === 'admin' && role === 'admin' ? 'admin' : 'learning')
    } catch (x) {
      fail(explain(x))
    }
  }

  const heading = auth.recovery ? 'Set a new password'
    : mode === 'forgot' ? 'Forgot your password?'
    : mode === 'sent' ? 'Check your email'
    : role === 'admin' ? 'Admin login'
    : mode === 'register' ? 'Create your account' : 'Welcome back'

  return (
    <section className={`auth is-${role}`}>
      <aside className="auth-art">
        <div className="orbit" aria-hidden="true">
          <Chakra size={320} className="spin slow" />
          {art.chips.map((c, i) => <span key={`${role}-${c}`} style={{ '--i': i }}><b>{c}</b></span>)}
        </div>
        <div className="art-copy" key={role}>
          <h2>{art.title.map((w, i) => <em key={w} style={{ '--i': i }}>{w} </em>)}</h2>
          <ul>{art.lines.map((l, i) => <li key={l} style={{ '--i': i }}>{l}</li>)}</ul>
        </div>
      </aside>

      <div className="auth-side">
        {window.DL_PREVIEW && <p className="auth-preview">This is a preview. Login works on your live website, not here.</p>}
        {wasIn && !auth.recovery && !welcome && auth.session ? (
          <div className="auth-card">
            <h1>You are logged in</h1>
            <p className="sub">{auth.session.user.email}</p>
            <div className="row">
              <button className="btn" onClick={() => go(auth.isAdmin ? 'admin' : 'learning')}>Open my dashboard</button>
              <button className="btn ghost" onClick={auth.signOut}>Log out</button>
            </div>
          </div>
        ) : (
          <div className={`auth-card ${shake ? (shake % 2 ? 'shake-a' : 'shake-b') : ''}`}>
            {!auth.recovery && (
              <div className="seg" role="tablist" aria-label="Who is logging in" style={{ '--at': role === 'admin' ? 1 : 0 }}>
                <span className="seg-pill" />
                {['student', 'admin'].map((r) => (
                  <button key={r} type="button" role="tab" aria-selected={role === r} onClick={() => pickRole(r)}>
                    {r === 'student' ? '🎓 Student' : '⛨ Admin'}
                  </button>
                ))}
              </div>
            )}
            <h1 key={heading}>{heading}</h1>
            {role === 'student' && !auth.recovery && (mode === 'login' || mode === 'register') && (
              <div className="auth-tabs" style={{ '--at': mode === 'register' ? 1 : 0 }}>
                <button type="button" aria-pressed={mode === 'login'} onClick={() => change('login')}>Log in</button>
                <button type="button" aria-pressed={mode === 'register'} onClick={() => change('register')}>Create account</button>
                <i />
              </div>
            )}

            {mode === 'sent' && !auth.recovery ? (
              <div className="auth-sent">
                <div className="envelope" aria-hidden="true">✉</div>
                <p>{sentText}</p>
                <p className="hint">Nothing there? Look in the spam folder.</p>
                <button type="button" className="btn wide" onClick={() => change('login')}>Back to login</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                {!auth.recovery && (
                  <>
                    <div className={`fold ${mode === 'register' ? 'open' : ''}`} inert={mode === 'register' ? undefined : ''}>
                      <div><Field label="Your name" autoComplete="name" maxLength="80" {...field('name')} /></div>
                    </div>
                    <Field label="Email" type="email" autoComplete="email" inputMode="email" {...field('email')} />
                  </>
                )}
                {(mode !== 'forgot' || auth.recovery) && (
                  <Field label={auth.recovery ? 'New password' : 'Password'} type="password"
                    autoComplete={auth.recovery || mode === 'register' ? 'new-password' : 'current-password'} {...field('password')} />
                )}
                {(mode === 'register' || auth.recovery) && (
                  <div className={`strength s${form.password.length < 8 ? 0 : Math.max(1, strength(form.password))}`}>
                    <i /><i /><i /><i />
                    <span>{form.password ? STRENGTH[form.password.length < 8 ? 0 : Math.max(1, strength(form.password))] : 'At least 8 characters'}</span>
                  </div>
                )}
                <p className="auth-error" role="alert">{error}</p>
                <button className="btn wide" disabled={busy}>
                  {busy && <Chakra size={20} className="spin" />}
                  {auth.recovery ? 'Save new password' : mode === 'forgot' ? 'Send me a link' : mode === 'register' ? 'Create account' : role === 'admin' ? 'Enter admin panel' : 'Log in'}
                </button>
                {!auth.recovery && mode === 'login' && <button type="button" className="link" onClick={() => change('forgot')}>Forgot password?</button>}
                {!auth.recovery && mode === 'forgot' && <button type="button" className="link" onClick={() => change('login')}>← Back to login</button>}
              </form>
            )}
          </div>
        )}
        {!auth.recovery && <button className="link auth-skip" onClick={() => go('courses')}>Just look around without logging in →</button>}
      </div>

      {welcome && (
        <div className="welcome" role="status">
          <span /><span /><span />
          <div><b aria-hidden="true">✓</b><p>{welcome}</p></div>
        </div>
      )}
    </section>
  )
}
