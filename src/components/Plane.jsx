/** A paper plane whose nose points along +x, centred on (0,0). */
export function PlaneShape({ className = '' }) {
  return (
    <g className={className}>
      <path d="M13 0 L-11 -10 L-5 0 L-11 10 Z" className="plane-body" />
      <path d="M13 0 L-5 0 L-8 5" className="plane-fold" />
    </g>
  )
}

export function PlaneIcon({ size = 22, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="-14 -14 28 28"
      aria-hidden="true"
    >
      <PlaneShape />
    </svg>
  )
}
