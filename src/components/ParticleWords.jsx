import { useEffect, useRef } from 'react'
import { calm } from '../store.js'

const WORDS = ['</>', 'PEOPLE', 'IDEAS', 'CODE', 'CHANCES']
const LABELS = ['Developers', 'People', 'Ideas', 'Code', 'Opportunities']

// Thousands of tricolour dots that assemble into each word of the tagline.
export default function ParticleWords({ onWord }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const mouse = { x: -999, y: -999 }
    let w = 0, h = 0, dots = [], word = 0, raf = 0, timer = 0, dead = false

    const targets = (text) => {
      const off = document.createElement('canvas')
      off.width = w; off.height = h
      const o = off.getContext('2d', { willReadFrequently: true })
      let size = h * 0.82
      o.font = `800 ${size}px Outfit, sans-serif`
      size *= Math.min(1, (w * 0.94) / o.measureText(text).width)
      o.font = `800 ${size}px Outfit, sans-serif`
      o.textAlign = 'center'; o.textBaseline = 'middle'
      o.fillText(text, w / 2, h / 2)
      const px = o.getImageData(0, 0, w, h).data
      const gap = w < 500 ? 4 : 5
      const pts = []
      let top = h, bottom = 0
      for (let y = 0; y < h; y += gap)
        for (let x = 0; x < w; x += gap)
          if (px[(y * w + x) * 4 + 3] > 128) { pts.push([x, y]); top = Math.min(top, y); bottom = Math.max(bottom, y) }
      return { pts, top, span: bottom - top || 1, gap }
    }

    const show = () => {
      if (!w || !h) return
      const { pts, top, span, gap } = targets(WORDS[word])
      const css = getComputedStyle(canvas)
      const bands = ['--saffron', '--mid', '--green'].map((v) => css.getPropertyValue(v).trim())
      while (dots.length < pts.length) dots.push({ x: Math.random() * w, y: Math.random() * h, vx: 0, vy: 0 })
      dots.length = pts.length
      pts.sort(() => Math.random() - 0.5).forEach(([tx, ty], i) => {
        const t = (ty - top) / span
        Object.assign(dots[i], { tx, ty, r: gap * 0.42, c: bands[t < 0.36 ? 0 : t < 0.66 ? 1 : 2] })
        if (calm()) Object.assign(dots[i], { x: tx, y: ty })
      })
      onWord?.(LABELS[word])
    }

    const frame = () => {
      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = dx * dx + dy * dy
        if (dist < 4900) {
          const f = (4900 - dist) / 4900
          const m = Math.sqrt(dist) || 1
          d.vx += (dx / m) * f * 3; d.vy += (dy / m) * f * 3
        }
        d.vx = (d.vx + (d.tx - d.x) * 0.025) * 0.84
        d.vy = (d.vy + (d.ty - d.y) * 0.025) * 0.84
        d.x += d.vx; d.y += d.vy
        ctx.fillStyle = d.c
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill()
      }
      raf = requestAnimationFrame(frame)
    }

    const size = () => {
      w = canvas.width = Math.round(canvas.clientWidth)
      h = canvas.height = Math.round(canvas.clientHeight)
      show()
    }
    const next = () => { word = (word + 1) % WORDS.length; show() }
    const move = (e) => {
      const b = canvas.getBoundingClientRect()
      mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top
    }
    const leave = () => { mouse.x = mouse.y = -999 }

    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', leave)
    canvas.addEventListener('pointerup', leave)
    canvas.addEventListener('click', next)
    const ro = new ResizeObserver(size)
    const mo = new MutationObserver(show)
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    mq.addEventListener('change', show)
    document.fonts.ready.then(() => {
      if (dead) return
      size(); ro.observe(canvas); frame()
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
      if (!calm()) timer = setInterval(next, 3600)
    })
    return () => {
      dead = true
      cancelAnimationFrame(raf); clearInterval(timer); ro.disconnect(); mo.disconnect()
      mq.removeEventListener('change', show)
      canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('pointerup', leave); canvas.removeEventListener('click', next)
    }
  }, [])

  return <canvas ref={ref} className="particles" role="img" aria-label="People, ideas, code, opportunities" />
}
