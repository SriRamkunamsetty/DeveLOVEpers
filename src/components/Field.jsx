import { useState } from 'react'

// input whose label floats up when you type; passwords get a show button and a caps lock warning
export default function Field({ label, type = 'text', id, ...props }) {
  const [show, setShow] = useState(false)
  const [caps, setCaps] = useState(false)
  const secret = type === 'password'
  const check = (e) => secret && setCaps(!!e.getModifierState?.('CapsLock'))
  return (
    <div className="field">
      <input {...props} id={id} type={secret && show ? 'text' : type} placeholder=" " onKeyUp={check} onKeyDown={check} onBlur={() => setCaps(false)} />
      <label htmlFor={id}>{label}</label>
      {secret && <button type="button" className="peek" onClick={() => setShow(!show)} aria-pressed={show}>{show ? 'Hide' : 'Show'}</button>}
      {caps && <small className="caps">Caps Lock is on</small>}
    </div>
  )
}
