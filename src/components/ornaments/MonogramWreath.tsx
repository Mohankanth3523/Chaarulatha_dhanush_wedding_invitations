import { cn } from '@/lib/cn'
import { wedding } from '@/content/wedding'

interface MonogramWreathProps {
  className?: string
  /** Colour of wreath and letters, as a Tailwind text-* class. */
  tone?: string
}

const SCROLL = 'M0 -80 C7 -88 17 -86 18 -78 C19 -71 11 -68 8 -73'
const LEAF = 'M0 -80 C-3 -88 -1 -95 4 -99 C7 -93 6 -86 0 -80 Z'

/** The circular filigree wreath and script "cd" monogram from the back card. */
export function MonogramWreath({ className, tone = 'text-gold-600' }: MonogramWreathProps) {
  const motifs = Array.from({ length: 12 }, (_, i) => i * 30)
  return (
    <svg
      viewBox="-120 -110 240 220"
      className={cn('h-auto w-48', tone, className)}
      role="img"
      aria-label={`${wedding.coupleLine.en} monogram`}
    >
      <g fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round">
        {motifs.map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <path d={SCROLL} />
            <path d={SCROLL} transform="scale(-1 1)" />
            <path d={LEAF} fill="currentColor" stroke="none" />
            <circle cy="-68" r="1.1" fill="currentColor" stroke="none" />
          </g>
        ))}
        <circle r="62" strokeWidth="0.8" opacity="0.6" />
        {/* the long swash through the letters */}
        <path d="M-116 4 C-90 -2 -70 8 -46 4" strokeWidth="1" />
        <path d="M46 2 C70 -4 92 8 116 0" strokeWidth="1" />
        <path d="M-116 4 C-121 2 -121 -2 -117 -3" strokeWidth="1.4" />
        <path d="M116 0 C121 -2 121 2 117 4" strokeWidth="1.4" />
      </g>
      <text
        x="0"
        y="20"
        textAnchor="middle"
        fill="currentColor"
        style={{ fontFamily: 'var(--font-script)', fontSize: 72 }}
      >
        {wedding.monogram}
      </text>
    </svg>
  )
}
