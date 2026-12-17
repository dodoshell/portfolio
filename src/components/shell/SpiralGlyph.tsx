import { spiralPath } from './spiral'

const outline = spiralPath(10)

// The nautilus outline at text size, used as a separator.
export function SpiralGlyph({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="-11 -11 22 22" className={className} fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d={outline} strokeLinejoin="round" />
    </svg>
  )
}
