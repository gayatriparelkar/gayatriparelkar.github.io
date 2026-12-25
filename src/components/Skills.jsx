import { useEffect, useRef, useState } from 'react'
import { skills } from '../data'
import Reveal from './Reveal'

const CAT_NAME = { LANG: 'Languages', LIB: 'Libraries', TOOL: 'Tools', DOM: 'Domains' }

/** Random-ish grid placement (in % of the belt) so tags start without overlapping. */
function scatter(narrow) {
  const cols = narrow ? 2 : 4
  const rows = Math.ceil(skills.length / cols)
  const colW = 100 / cols
  const rowH = 92 / rows
  return skills.map((_, i) => ({
    x: (i % cols) * colW + 2 + Math.random() * (colW * 0.25),
    y: Math.floor(i / cols) * rowH + 3 + Math.random() * (rowH * 0.3),
    r: Math.random() * 16 - 8,
  }))
}

const isNarrow = () => typeof window !== 'undefined' && window.innerWidth < 640

export default function Skills() {
  const [pos, setPos] = useState(() => scatter(isNarrow()))
  const [active, setActive] = useState(-1)
  const [z, setZ] = useState(() => skills.map((_, i) => i + 1))
  const beltRef = useRef(null)
  const tagRefs = useRef([])
  const drag = useRef(null)
  const topZ = useRef(skills.length + 1)
  const posRef = useRef(pos)
  posRef.current = pos

  // Global listeners: the tag keeps following the pointer even when it moves fast.
  useEffect(() => {
    const onMove = (e) => {
      const d = drag.current
      if (!d) return
      e.preventDefault()
      const belt = beltRef.current.getBoundingClientRect()
      const el = tagRefs.current[d.i]
      const maxX = 100 - (el.offsetWidth / belt.width) * 100
      const maxY = 100 - (el.offsetHeight / belt.height) * 100
      const x = Math.min(maxX, Math.max(0, ((e.clientX - belt.left - d.offX) / belt.width) * 100))
      const y = Math.min(maxY, Math.max(0, ((e.clientY - belt.top - d.offY) / belt.height) * 100))
      d.x = x
      d.y = y
      el.style.left = `${x}%`
      el.style.top = `${y}%`
    }
    const onUp = () => {
      const d = drag.current
      if (!d) return
      drag.current = null
      setPos((ps) => ps.map((p, j) => (j === d.i ? { ...p, x: d.x, y: d.y } : p)))
      setActive(-1)
    }
    window.addEventListener('pointermove', onMove, { passive: false })
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [])

  const onDown = (i) => (e) => {
    if (e.button !== undefined && e.button !== 0) return
    e.preventDefault()
    const r = e.currentTarget.getBoundingClientRect()
    const p = posRef.current[i]
    drag.current = { i, offX: e.clientX - r.left, offY: e.clientY - r.top, x: p.x, y: p.y }
    topZ.current += 1
    setZ((zs) => zs.map((v, j) => (j === i ? topZ.current : v)))
    setActive(i)
  }

  return (
    <section className="section skills" id="skills">
      <div className="container">
        <Reveal className="section-label">
          <span>04</span> Baggage claim
        </Reveal>
        <div className="skills-head">
          <Reveal as="h2" className="section-title">
            What I <em>carry</em>
          </Reveal>
          <button className="btn btn-ghost small" onClick={() => setPos(scatter(isNarrow()))}>
            ↻ Shuffle the belt
          </button>
        </div>
        <Reveal as="p" className="section-sub">
          Grab a tag and drag it anywhere on the belt. Go on, nobody's watching.
        </Reveal>

        <div className="legend">
          {Object.entries(CAT_NAME).map(([k, v]) => (
            <span key={k} className={`legend-item cat-${k}`}>
              <i /> {v}
            </span>
          ))}
        </div>

        <div className="belt" ref={beltRef}>
          <div className="belt-stripes" aria-hidden="true" />
          {skills.map((s, i) => (
            <div
              key={s.name}
              ref={(el) => (tagRefs.current[i] = el)}
              className={`luggage cat-${s.cat} ${active === i ? 'is-dragging' : ''}`}
              style={{
                left: `${pos[i].x}%`,
                top: `${pos[i].y}%`,
                zIndex: z[i],
                '--r': `${pos[i].r}deg`,
              }}
              onPointerDown={onDown(i)}
            >
              <span className="luggage-hole" aria-hidden="true" />
              <span className="luggage-cat">{s.cat}</span>
              <span className="luggage-name">{s.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
