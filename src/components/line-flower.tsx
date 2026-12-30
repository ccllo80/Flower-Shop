// The Flower mark: thin petals that draw themselves once, then the outer ring turns slowly.
export function LineFlower({ className = "" }: { className?: string }) {
  return (
    <svg className={`line-flower ${className}`} viewBox="-120 -120 240 240" aria-hidden="true">
      <g className="line-flower-outer">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <path key={angle} pathLength={1} transform={`rotate(${angle})`} d="M0 -18C34 -42 34 -88 0 -112C-34 -88 -34 -42 0 -18Z" />
        ))}
      </g>
      <g className="line-flower-inner">
        {[22.5, 82.5, 142.5, 202.5, 262.5, 322.5].map((angle) => (
          <path key={angle} pathLength={1} transform={`rotate(${angle})`} d="M0 -12C20 -24 20 -48 0 -62C-20 -48 -20 -24 0 -12Z" />
        ))}
      </g>
      <circle pathLength={1} r="10" />
    </svg>
  );
}
