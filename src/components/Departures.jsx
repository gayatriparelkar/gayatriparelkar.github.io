import { useEffect, useState } from 'react'
import { projects } from '../data'
import { useInView } from '../hooks'
import SplitFlap from './SplitFlap'
import Reveal from './Reveal'

function useMumbaiClock() {
  const fmt = () =>
    new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' })
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 10000)
    return () => clearInterval(id)
  }, [])
  return t
}

export default function Departures() {
  const [ref, inView] = useInView(0.25)
  const [open, setOpen] = useState(0)
  const clock = useMumbaiClock()

  return (
    <section className="section departures" id="departures">
      <div className="container">
        <Reveal className="section-label">
          <span>02</span> Departures
        </Reveal>
        <Reveal as="h2" className="section-title">
          Selected <em>projects</em>
        </Reveal>
        <Reveal as="p" className="section-sub">
          Every project is a flight. Tap any row to open its details.
        </Reveal>

        <div className="board" ref={ref}>
          <div className="board-top">
            <span className="board-title">✈ Departures</span>
            <span className="board-clock">
              BOM <SplitFlap text={clock} start={inView} />
            </span>
          </div>

          <div className="board-row board-headings" aria-hidden="true">
            <span>Time</span>
            <span>Flight</span>
            <span>Destination</span>
            <span className="col-gate">Gate</span>
            <span>Status</span>
            <span />
          </div>

          {projects.map((p, i) => {
            const isOpen = open === i
            return (
              <div key={p.flight} className={`board-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  className="board-row"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  aria-controls={`proj-${i}`}
                >
                  <SplitFlap text={p.time} length={6} start={inView} delay={i * 180} className="col-time" />
                  <SplitFlap text={p.flight} length={8} start={inView} delay={i * 180 + 60} />
                  <SplitFlap text={p.dest} length={15} start={inView} delay={i * 180 + 120} className="col-dest" />
                  <SplitFlap text={p.gate} length={3} start={inView} delay={i * 180 + 180} className="col-gate" />
                  <span className={`status status-${p.status.toLowerCase()}`}>{p.status}</span>
                  <span className="board-toggle" aria-hidden="true">
                    <span className="board-toggle-text">{isOpen ? 'Close' : 'Details'}</span>
                    <span className="board-toggle-icon" />
                  </span>
                </button>

                <div className="board-detail" id={`proj-${i}`} role="region">
                  <div className="board-detail-inner">
                    <div>
                      <h3>
                        {p.title}
                        {p.badge && <span className="badge">{p.badge}</span>}
                      </h3>
                      <p className="board-blurb">{p.blurb}</p>
                      <div className="tags">
                        {p.tags.map((t) => (
                          <span key={t} className="tag">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ul className="board-points">
                      {p.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
