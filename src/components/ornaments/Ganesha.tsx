import { cn } from '@/lib/cn'

/** A calligraphic Ganesha flourish in antique gold, as printed at the top of the card. */
export function GaneshaFlourish({ className, label = 'Lord Ganesha' }: { className?: string; label?: string }) {
  return (
    <svg viewBox="0 0 60 120" className={cn('text-gold-400', className)} role="img" aria-label={label}>
      <g fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        {/* crown flames */}
        <path d="M33 4 C 27 12 28 19 33 24 C 38 19 39 12 33 4 Z" fill="currentColor" stroke="none" />
        <path d="M23 13 C 19 19 20 24 24 28" strokeWidth="2.6" />
        <path d="M43 13 C 47 19 46 24 42 28" strokeWidth="2.6" />
        {/* forehead and ears */}
        <path d="M21 42 C 20 31 28 26 36 31" />
        <path d="M41 28 C 52 32 53 48 44 56" />
        <path d="M18 37 C 11 49 14 61 24 66" />
        <path d="M26 46 C 25 42 27 39 30 38" strokeWidth="2.4" />
        {/* trunk curling into a spiral */}
        <path d="M36 51 C 31 61 26 70 30 81 C 34 92 47 94 47 105 C 47 115 35 117 31 109 C 28 102 36 99 39 105" />
      </g>
      {/* eye */}
      <path d="M30 46 Q 34.5 42.5 39 46 Q 34.5 48.5 30 46 Z" fill="currentColor" />
      <circle cx="27" cy="58" r="1.8" fill="currentColor" />
    </svg>
  )
}
