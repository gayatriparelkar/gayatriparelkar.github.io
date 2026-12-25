import { PlaneIcon } from './Plane'

const words = ['Software', 'Machine Learning', 'Data Viz', '3D Animation', 'Computer Vision', 'Python', 'Blender', 'Aviation nerd']

export default function Marquee() {
  const row = (hidden) => (
    <div className="marquee-row" aria-hidden={hidden}>
      {words.map((w) => (
        <span key={w} className="marquee-item">
          {w} <PlaneIcon size={18} />
        </span>
      ))}
    </div>
  )
  return (
    <div className="marquee">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
