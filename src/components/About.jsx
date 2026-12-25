import { offDuty, stats } from '../data'
import Reveal from './Reveal'

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <Reveal className="section-label">
          <span>01</span> The pilot
        </Reveal>

        <div>
          <Reveal as="h2" className="about-statement">
            I like turning <em>ideas</em> into working software and <em>raw data</em> into answers:
            code that's useful, systems that hold up, and data that{' '}
            <span className="hl">tells a story.</span>
          </Reveal>

          <Reveal className="about-body" delay={100}>
            <p>
              I'm a Computer Engineering student at RAIT in Navi Mumbai. I've built AR try-on
              experiences with computer vision, data dashboards, and animated 3D worlds in Blender.
              I enjoy building things end to end, from the data underneath to the software people actually use.
            </p>
          </Reveal>

          <div className="stats">
            {stats.map((s, i) => (
              <Reveal key={s.label} className="stat" delay={i * 80}>
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </Reveal>
            ))}
          </div>

          <Reveal className="offduty" delay={150}>
            <div className="offduty-head">
              <span className="offduty-tag">Off duty</span>
              <span className="muted">When I'm not coding</span>
            </div>
            <ul>
              {offDuty.map((o) => (
                <li key={o}>{o}</li>
              ))}
            </ul>
            <p className="offduty-note">
              Ask me about aviation. I will absolutely tell you more than you wanted to know.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
