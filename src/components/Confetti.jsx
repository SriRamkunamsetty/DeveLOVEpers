export default function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {Array.from({ length: 70 }, (_, i) => (
        <i key={i} className={`k${i % 3}`} style={{
          left: `${(i * 37) % 100}%`, animationDelay: `${(i % 14) * 0.07}s`,
          '--dx': `${((i * 53) % 120) - 60}px`, '--spin': `${360 + ((i * 97) % 540)}deg`,
        }} />
      ))}
    </div>
  )
}
