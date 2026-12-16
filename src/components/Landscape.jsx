import { useEffect, useRef } from 'react'
import { calm } from '../store.js'

// The hills, lotus lines and birds from the logo, moving in parallax.
export default function Landscape() {
  const ref = useRef(null)
  useEffect(() => {
    if (calm()) return
    const onScroll = () => ref.current?.style.setProperty('--s', Math.min(window.scrollY, 700))
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const wave = (d, cls) => <path className={cls} d={d} />
  return (
    <div className="landscape" ref={ref} aria-hidden="true">
      <div className="birds">
        {[0, 1, 2].map((i) => (
          <svg key={i} viewBox="0 0 24 10" style={{ '--i': i }}><path d="M1 8Q7 0 12 7Q17 0 23 8" /></svg>
        ))}
      </div>
      <svg viewBox="0 0 1200 260" preserveAspectRatio="none">
        {wave('M0 170C180 60 330 210 560 150S940 40 1200 120V260H0Z', 'hill back')}
        {wave('M0 130C200 90 330 240 610 180S930 190 1200 170V260H0Z', 'hill mid')}
        <g className="lines">
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${168 + i * 12}C220 ${130 + i * 12} 360 ${260 + i * 8} 640 ${205 + i * 9}S1000 ${200 + i * 9} 1200 ${180 + i * 12}`} />)}
        </g>
        {wave('M0 260C160 225 300 205 460 240S700 260 720 260Z', 'hill front')}
      </svg>
      <svg className="lotus" viewBox="-60 -62 120 64">
        {[-62, -40, -20, 0, 20, 40, 62].map((a, i) => (
          <path key={a} style={{ '--i': i }} pathLength="1" d="M0 0C-14 -18 -11 -42 0 -56C11 -42 14 -18 0 0Z" transform={`rotate(${a})`} />
        ))}
      </svg>
    </div>
  )
}
