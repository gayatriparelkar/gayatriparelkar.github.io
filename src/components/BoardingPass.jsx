import { useRef } from 'react'
import { profile } from '../data'
import { prefersReducedMotion } from '../hooks'
import { PlaneIcon } from './Plane'

// deterministic "barcode"
const bars = Array.from({ length: 20 }, (_, i) => ((i * 7919) % 3) + 1)

export default function BoardingPass() {
  const ref = useRef(null)

  const onMove = (e) => {
    if (prefersReducedMotion()) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    ref.current.style.setProperty('--rx', `${-py * 14}deg`)
    ref.current.style.setProperty('--ry', `${px * 18}deg`)
    ref.current.style.setProperty('--gx', `${(px + 0.5) * 100}%`)
    ref.current.style.setProperty('--gy', `${(py + 0.5) * 100}%`)
  }
  const onLeave = () => {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }

  return (
    <div className="pass-wrap">
      <div className="pass" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}>
        <div className="pass-shine" />
        <div className="pass-main">
          <div className="pass-head">
            <span className="pass-airline">
              <PlaneIcon size={16} /> GaGa Airways
            </span>
            <span className="pass-class">Engineering Class</span>
          </div>

          <div className="pass-route">
            <div>
              <div className="pass-code">{profile.code}</div>
              <div className="pass-city">{profile.city}</div>
            </div>
            <div className="pass-arc" aria-hidden="true">
              <svg viewBox="0 0 120 40">
                <path d="M4 34 Q60 -10 116 34" />
              </svg>
              <PlaneIcon size={18} className="pass-arc-plane" />
            </div>
            <div className="right">
              <div className="pass-code">ANY</div>
              <div className="pass-city">Anywhere</div>
            </div>
          </div>

          <div className="pass-grid">
            <Field k="Passenger" v={`${profile.last} / ${profile.first}`} wide />
            <Field k="Flight" v="GAGA 2026" />
            <Field k="Gate" v="CE" />
            <Field k="CGPA" v="9.77" />
            <Field k="Boarding" v="Now" accent />
          </div>
        </div>

        <div className="pass-stub">
          <div className="pass-stub-top">
            <Field k="Seat" v="1A" />
            <Field k="Zone" v="Dev × Data" />
          </div>
          <div className="barcode" aria-hidden="true">
            {bars.map((w, i) => (
              <span key={i} style={{ width: w }} />
            ))}
          </div>
        </div>
      </div>
      <p className="pass-hint">↖ tilt me</p>
    </div>
  )
}

function Field({ k, v, wide, accent }) {
  return (
    <div className={`field ${wide ? 'wide' : ''}`}>
      <span className="field-k">{k}</span>
      <span className={`field-v ${accent ? 'accent' : ''}`}>{v}</span>
    </div>
  )
}
