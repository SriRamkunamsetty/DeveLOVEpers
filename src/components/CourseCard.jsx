import kotlinArt from '../assets/kotlin-android.svg'
import flutterArt from '../assets/flutter.svg'
import awsArt from '../assets/cloud-aws-cover.svg'
import gcpArt from '../assets/cloud-gcp-cover.svg'
import azureArt from '../assets/cloud-azure-cover.svg'

const GLYPH = { Web: '</>', AI: '✦', Security: '⛨', Data: '▥', Programming: '{ }', Cloud: '☁', Career: '↗' }
const ART = { 'kotlin-android': kotlinArt, flutter: flutterArt, 'aws-cloud': awsArt, 'gcp-cloud': gcpArt, 'azure-cloud': azureArt }

export default function CourseCard({ course, progress, open, i = 0 }) {
  const tilt = (e) => {
    const el = e.currentTarget
    const b = el.getBoundingClientRect()
    const x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height
    el.style.setProperty('--rx', `${(0.5 - y) * 9}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 9}deg`)
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
  }
  const reset = (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg') }
  return (
    <button className={`card tone-${i % 3}`} data-flip={course.id} style={{ '--i': Math.min(i, 12) }}
      onClick={(e) => open(course.id, e.currentTarget)} onPointerMove={tilt} onPointerLeave={reset}>
      <span className="face">
        <span className="cover">{ART[course.id]
          ? <img className="course-illustration" src={ART[course.id]} alt="" />
          : <><em>{GLYPH[course.category] || '★'}</em><i /></>}</span>
        <span className="tag">{course.category} · {course.notes && !course.custom ? 'Zero to advanced' : course.level}</span>
        <strong>{course.title}</strong>
        <span className="sum">{course.summary}</span>
        <span className="meta"><span>{course.lessons.length} lessons</span><span>{course.hours} h</span></span>
        <span className="bar"><i style={{ width: `${progress * 100}%` }} /></span>
      </span>
    </button>
  )
}
