import { useState } from 'react'
import { profile } from '../data'
import Reveal from './Reveal'
import { PlaneIcon } from './Plane'

export default function Contact() {
  const [planes, setPlanes] = useState([])

  const launch = () => {
    const id = Date.now() + Math.random()
    setPlanes((p) => [...p, { id, y: 20 + Math.random() * 50, d: 1.6 + Math.random() * 0.8 }])
    setTimeout(() => setPlanes((p) => p.filter((x) => x.id !== id)), 2600)
  }

  return (
    <section className="section contact" id="contact">
      {planes.map((p) => (
        <span
          key={p.id}
          className="flying-plane"
          style={{ top: `${p.y}%`, animationDuration: `${p.d}s` }}
          aria-hidden="true"
        >
          <PlaneIcon size={44} />
        </span>
      ))}

      <div className="container contact-inner">
        <Reveal className="section-label">
          <span>06</span> Arrivals
        </Reveal>
        <Reveal as="h2" className="contact-title">
          Ready for <em>takeoff?</em>
        </Reveal>
        <Reveal as="p" className="contact-sub" delay={100}>
          I'm open to internships and full-time roles. Have an opportunity, a project or an aviation
          fact to share? My inbox is cleared for landing.
        </Reveal>

        <Reveal className="contact-links" delay={180}>
          {profile.email && (
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              Email me →
            </a>
          )}
          <a className={`btn ${profile.email ? 'btn-ghost' : 'btn-primary'}`} href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
          {profile.resume && (
            <a className="btn btn-ghost" href={profile.resume} target="_blank" rel="noreferrer">
              Resume ↓
            </a>
          )}
        </Reveal>

        <Reveal delay={260}>
          <button className="launch" onClick={launch}>
            <PlaneIcon size={20} /> Throw a paper plane
          </button>
        </Reveal>
      </div>

      <footer className="footer container">
        <span>
          © {new Date().getFullYear()} {profile.first} {profile.last}. Built by me with AI assistance (Claude).
        </span>
        <a href="#top">Back to the gate ↑</a>
      </footer>
    </section>
  )
}
