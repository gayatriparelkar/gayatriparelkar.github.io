import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../hooks'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-/'
const TICK = 45

const blank = (n) => ' '.repeat(n)

/** Airport-style split-flap text: letters spin through the alphabet, then settle. */
export default function SplitFlap({ text, length, start, delay = 0, className = '' }) {
  const n = length ?? text.length
  const target = text.toUpperCase().padEnd(n, ' ').slice(0, n)
  const [shown, setShown] = useState(() => blank(n))

  useEffect(() => {
    if (!start) return
    if (prefersReducedMotion()) {
      setShown(target)
      return
    }
    const wait = Math.floor(delay / TICK)
    const settle = [...target].map((c, i) =>
      c === ' ' ? wait : wait + 5 + i + Math.floor(Math.random() * 7)
    )
    let tick = 0
    const id = setInterval(() => {
      tick++
      let done = true
      const next = [...target]
        .map((c, i) => {
          if (tick >= settle[i]) return c
          done = false
          return tick < wait ? ' ' : CHARS[Math.floor(Math.random() * CHARS.length)]
        })
        .join('')
      setShown(next)
      if (done) clearInterval(id)
    }, TICK)
    return () => clearInterval(id)
  }, [start, target, delay])

  return (
    <span className={`flapline ${className}`} aria-label={text}>
      {[...shown].map((c, i) => (
        <span key={i} className="flap" aria-hidden="true">
          {c === ' ' ? '\u00A0' : c}
        </span>
      ))}
    </span>
  )
}
