import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../lib/auth.jsx'

export default function AccountMenu({ go, page }) {
  const { session, profile, isAdmin, loading, signOut } = useAuth()
  const [openMenu, setOpen] = useState(false)
  const box = useRef(null)

  useEffect(() => {
    if (!openMenu) return
    const away = (e) => { if (!box.current?.contains(e.target)) setOpen(false) }
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc) }
  }, [openMenu])

  if (!session) return <button className={`btn login-btn ${page === 'login' ? 'here' : ''}`} onClick={() => go('login')} disabled={session === undefined && loading}>Log in</button>

  const name = profile?.full_name || session.user.email
  const to = (route) => () => { setOpen(false); go(route) }
  return (
    <div className="account" ref={box}>
      <button className="avatar" onClick={() => setOpen(!openMenu)} aria-expanded={openMenu} aria-label="Your account">{name.trim().charAt(0).toUpperCase()}</button>
      {openMenu && (
        <div className="account-menu">
          <strong>{name}</strong>
          <small>{session.user.email}</small>
          <span className={`chip-role ${isAdmin ? 'admin' : ''}`}>{isAdmin ? 'Admin' : 'Student'}</span>
          <button onClick={to('learning')}>My learning</button>
          {isAdmin && <button onClick={to('admin')}>Admin dashboard</button>}
          {isAdmin && <button onClick={to('studio')}>Add course</button>}
          <button className="danger" onClick={() => { setOpen(false); signOut(); go('home') }}>Log out</button>
        </div>
      )}
    </div>
  )
}
