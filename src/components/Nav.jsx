import { useEffect, useState } from 'react'
import { PlaneIcon } from './Plane'

const links = [
  ['about', 'About'],
  ['departures', 'Projects'],
  ['log', 'Journey'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
]

export default function Nav() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'day')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {}
  }, [theme])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const night = theme === 'night'

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <a href="#top" className="nav-logo" aria-label="Back to top">
        <span className="nav-mark">
          <PlaneIcon size={18} />
        </span>
        <span>
          GAGA<span className="muted">/</span>2026
        </span>
      </a>

      <nav className="nav-links" aria-label="Main">
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <button
          className="theme-toggle"
          onClick={() => setTheme(night ? 'day' : 'night')}
          aria-label={`Switch to ${night ? 'day' : 'night'} mode`}
        >
          <span className="theme-knob" />
          <span className="theme-label">{night ? 'Night flight' : 'Day flight'}</span>
        </button>
        <button className="nav-burger" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
