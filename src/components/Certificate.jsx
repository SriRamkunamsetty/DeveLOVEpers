import { useEffect, useRef, useState } from 'react'

// Draws the certificate on a canvas so it can be saved as a picture
export default function Certificate({ name, course, certificateCode, issuedAt }) {
  const canvas = useRef(null)
  const [url, setUrl] = useState('')

  useEffect(() => {
    const el = canvas.current, g = el.getContext('2d')
    const W = 1600, H = 1130
    const date = issuedAt ? new Date(issuedAt) : new Date()
    const text = (t, y, font, colour = '#0b0f0e') => {
      g.font = font; g.fillStyle = colour; g.textAlign = 'center'
      let size = Number(font.match(/(\d+)px/)[1])
      while (g.measureText(t).width > W - 220 && size > 20) { size -= 4; g.font = font.replace(/\d+px/, `${size}px`) }
      g.fillText(t, W / 2, y)
    }
    g.fillStyle = '#fff7ec'; g.fillRect(0, 0, W, H)
    g.fillStyle = '#e8730f'; g.fillRect(0, 0, W, 36)
    g.fillStyle = '#1d5b32'; g.fillRect(0, H - 36, W, 36)
    g.strokeStyle = '#eadcc6'; g.lineWidth = 6; g.strokeRect(60, 90, W - 120, H - 180)
    g.strokeStyle = '#0b2a7a'; g.lineWidth = 6
    g.beginPath(); g.arc(W / 2, 220, 70, 0, Math.PI * 2); g.stroke()
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12
      g.lineWidth = 3; g.beginPath(); g.moveTo(W / 2, 220); g.lineTo(W / 2 + 66 * Math.cos(a), 220 + 66 * Math.sin(a)); g.stroke()
    }
    text('DeveLOVEpers', 370, '800 44px Outfit, sans-serif', '#1d5b32')
    text('Certificate of completion', 470, '800 74px Outfit, sans-serif')
    text('This is to say that', 560, '400 34px sans-serif', '#5d625c')
    text(name, 670, '800 92px Outfit, sans-serif', '#c25a05')
    text('finished every lesson of the course', 760, '400 34px sans-serif', '#5d625c')
    text(course, 850, '700 56px Outfit, sans-serif')
    text(`Issued on ${date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}`, 955, '400 30px sans-serif', '#5d625c')
    if (certificateCode) text(`Certificate ID: ${certificateCode}`, 1010, '500 24px monospace', '#0b2a7a')
    setUrl(el.toDataURL('image/png'))
  }, [name, course, certificateCode, issuedAt])

  return (
    <div className="stack">
      <canvas ref={canvas} className="cert" width="1600" height="1130" role="img" aria-label={`Certificate for ${name}: ${course}`} />
      {url && <a className="btn" href={url} download={`DeveLOVEpers ${course.replace(/[^\w ]+/g, '')}.png`}>Save as picture</a>}
    </div>
  )
}
