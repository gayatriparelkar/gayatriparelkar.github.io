import { stamps } from '../data'
import Reveal from './Reveal'

const tilt = [-8, 6, -3, 10, -6, 4, -11]

export default function Stamps() {
  return (
    <section className="section stamps" id="stamps">
      <div className="container">
        <Reveal className="section-label">
          <span>05</span> Passport
        </Reveal>
        <Reveal as="h2" className="section-title">
          Stamps <em>collected</em>
        </Reveal>
        <Reveal as="p" className="section-sub">
          Certifications, awards and one very proud cricket season.
        </Reveal>

        <div className="passport">
          {stamps.map((s, i) => (
            <Reveal key={s.main} className="stamp-slot">
              <div
                className={`stamp ${s.shape} c-${s.color}`}
                style={{ '--t': `${tilt[i % tilt.length]}deg`, '--d': `${i * 110}ms` }}
              >
                <span className="stamp-top">{s.top}</span>
                <span className="stamp-main">{s.main}</span>
                <span className="stamp-bottom">{s.bottom}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
