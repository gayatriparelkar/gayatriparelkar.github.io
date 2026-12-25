import { useEffect, useRef } from 'react'
import { log } from '../data'
import Reveal from './Reveal'
import { PlaneIcon } from './Plane'

export default function FlightLog() {
  const trackRef = useRef(null)

  useEffect(() => {
    const el = trackRef.current
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.55 - r.top) / r.height))
      el.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="section flightlog" id="log">
      <div className="container">
        <Reveal className="section-label">
          <span>03</span> Flight log
        </Reveal>
        <Reveal as="h2" className="section-title">
          The <em>journey</em> so far
        </Reveal>

        <div className="log" ref={trackRef}>
          <div className="log-line" aria-hidden="true">
            <div className="log-fill" />
            <div className="log-plane">
              <PlaneIcon size={26} />
            </div>
          </div>

          {log.map((e, i) => (
            <Reveal key={e.when + e.title} className={`log-entry ${i % 2 ? 'right' : 'left'}`}>
              <span className="log-dot" aria-hidden="true" />
              <div className="log-card">
                <div className="log-meta">
                  <span className="log-when">{e.when}</span>
                  <span className="log-tag">{e.tag}</span>
                </div>
                <h3>{e.title}</h3>
                <p className="log-where">{e.where}</p>
                <p>{e.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
