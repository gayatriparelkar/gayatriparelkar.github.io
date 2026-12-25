import { useEffect, useState } from 'react'
import { profile } from '../data'
import { prefersReducedMotion } from '../hooks'
import BoardingPass from './BoardingPass'
import { PlaneShape } from './Plane'

function RotatingWord({ words }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (prefersReducedMotion()) return
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2200)
    return () => clearInterval(id)
  }, [words.length])
  return (
    <span className="rotator" aria-live="polite">
      <span key={i} className="rotator-word">
        {words[i]}
      </span>
    </span>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <svg className="hero-sky" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path id="route" className="hero-route" d="M-80 700 C 200 640, 260 330, 520 360 S 860 620, 1000 380 S 1180 80, 1300 60" />
        <g className="hero-plane">
          <PlaneShape />
          <animateMotion dur="16s" repeatCount="indefinite" rotate="auto">
            <mpath href="#route" />
          </animateMotion>
        </g>
      </svg>

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="dot" /> Open to internships &amp; jobs · Flight GAGA-2026
          </p>
          <h1 className="hero-title">
            <span className="line">
              <span>{profile.first}</span>
            </span>
            <span className="line">
              <em>{profile.last}</em>
            </span>
          </h1>
          <p className="hero-build">
            I build <RotatingWord words={profile.rotating} />
          </p>
          <p className="hero-lede">{profile.lede}</p>
          <div className="hero-ctas">
            <a href="#departures" className="btn btn-primary">
              See departures <span aria-hidden="true">→</span>
            </a>
            <a href="#contact" className="btn btn-ghost">
              Say hello
            </a>
          </div>
        </div>
        <BoardingPass />
      </div>

      <a href="#about" className="scroll-cue">
        <span>Scroll to taxi</span>
        <span className="scroll-line" />
      </a>
    </section>
  )
}
