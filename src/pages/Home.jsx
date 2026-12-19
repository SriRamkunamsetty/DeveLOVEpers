import { useState } from 'react'
import { CATEGORIES } from '../data/courses.js'
import ParticleWords from '../components/ParticleWords.jsx'
import Landscape from '../components/Landscape.jsx'
import ChakraWheel from '../components/ChakraWheel.jsx'
import RoleGrid from '../components/RoleGrid.jsx'
import { ROLES } from '../data/roles.js'
import { PANEL_ART } from '../data/artwork.js'

const PITCH = {
  Web: 'Pages, apps and APIs', Security: 'Defend apps, AI and networks', AI: 'Models, RAG and agents', Data: 'Queries, charts and insight',
  Programming: 'Logic, languages and DSA', Cloud: 'Ship, scale and secure', Career: 'Design, hackathons, hiring',
}

const POPULAR = ['full-stack-developer', 'data-analyst', 'data-engineer', 'ai-engineer', 'cybersecurity-engineer', 'data-scientist', 'frontend-developer', 'software-engineer']

export default function Home({ courses, progress, open, go, setFilter, logo }) {
  const [word, setWord] = useState('Developers')
  const [panel, setPanel] = useState(0)
  const band = (list, cls) => (
    <div className={`marquee ${cls}`}>
      <div>{[0, 1].map((n) => <span key={n} aria-hidden={n === 1}>{list.map((x) => <b key={x.id}>{x.title}</b>)}</span>)}</div>
    </div>
  )
  return (
    <>
      <section className="hero">
        <div className="sun" />
        <div className="wrap">
          <img className="seal" src={logo} alt="DeveLOVEpers logo" />
          <h1>Learn with <span className="love">love</span>.<br />Build with code.</h1>
          <ParticleWords onWord={setWord} />
          <p className="for">For <b key={word}>{word}</b></p>
          <p className="lead">{courses.length} courses, from zero to advanced. Simple English, real-life examples, pictures that move and code you can run.</p>
          <div className="row center">
            <button className="btn" onClick={() => go('jobs')}>Pick a job path</button>
            <button className="btn ghost" onClick={() => go('courses')}>Explore courses</button>
            <button className="btn ghost" onClick={() => go('learning')}>My learning</button>
          </div>
        </div>
        <Landscape />
      </section>

      <section className="ribbons" aria-label="Course names">
        {band(courses.slice(0, 12), 'a')}
        {band(courses.slice(12), 'b')}
      </section>

      <section className="wrap block">
        <h2>Which job do you want?</h2>
        <p className="sub">Tap a job title to see its courses in order.</p>
        <RoleGrid courses={courses} progress={progress} go={go} only={POPULAR} />
        <div className="row center more"><button className="btn" onClick={() => go('jobs')}>See all {ROLES.length} job roles</button></div>
      </section>

      <section className="wrap block">
        <h2>Spin the chakra</h2>
        <p className="sub">Each spoke is a course.</p>
        <ChakraWheel courses={courses} open={open} />
      </section>

      <section className="wrap block">
        <h2>Choose your direction</h2>
        <div className="panels">
          {CATEGORIES.map((name, i) => {
            const count = courses.filter((x) => x.category === name).length
            return (
              <button key={name} className={`panel tone-${i % 3} ${panel === i ? 'on' : ''}`}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setPanel(i)}
                onFocus={() => setPanel(i)}
                onClick={() => { if (panel === i) { setFilter(name); go('courses') } else setPanel(i) }}>
                {PANEL_ART[name] && <img className="panel-art" src={PANEL_ART[name]} alt="" aria-hidden="true" />}
                <strong>{name}</strong>
                <span>{PITCH[name]}<br />{count} courses →</span>
              </button>
            )
          })}
        </div>
      </section>
    </>
  )
}
