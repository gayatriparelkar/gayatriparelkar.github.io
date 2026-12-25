import { useEffect, useRef } from 'react'
import { PlaneShape } from './Plane'
import { prefersReducedMotion } from '../hooks'

/** A little paper plane that lazily chases the mouse around the page. */
export default function CursorPlane() {
  const ref = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine || prefersReducedMotion()) return
    const el = ref.current
    let tx = window.innerWidth / 2
    let ty = window.innerHeight / 2
    let x = tx - 200
    let y = ty + 120
    let angle = 0
    let raf

    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
      el.style.opacity = 1
    }
    const onLeave = () => (el.style.opacity = 0)

    const loop = () => {
      const dx = tx - 28 - x
      const dy = ty + 22 - y
      x += dx * 0.06
      y += dy * 0.06
      if (Math.hypot(dx, dy) > 4) {
        const target = Math.atan2(dy, dx)
        let diff = target - angle
        diff = Math.atan2(Math.sin(diff), Math.cos(diff))
        angle += diff * 0.12
      }
      el.style.transform = `translate(${x}px, ${y}px) rotate(${angle}rad)`
      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <svg ref={ref} className="cursor-plane" width="30" height="30" viewBox="-14 -14 28 28" aria-hidden="true">
      <PlaneShape />
    </svg>
  )
}
