export default function Chakra({ size = 40, className = '' }) {
  return (
    <svg className={`chakra ${className}`} width={size} height={size} viewBox="-50 -50 100 100" aria-hidden="true">
      <circle r="46" fill="none" stroke="currentColor" strokeWidth="5" pathLength="1" />
      <circle r="8" fill="currentColor" />
      {Array.from({ length: 24 }, (_, i) => (
        <line key={i} y1="-8" y2="-43" stroke="currentColor" strokeWidth="2.2" pathLength="1"
          transform={`rotate(${i * 15})`} style={{ '--i': i }} />
      ))}
    </svg>
  )
}
