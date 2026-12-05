import { cn } from '@/lib/cn'
import { colors } from '@/theme/tokens'
import { useSvgId } from './useSvgId'

interface BrassLampProps {
  className?: string
  lit?: boolean
  label?: string
}

const WICKS: ReadonlyArray<readonly [number, number, number]> = [
  [24, 73, 0.7],
  [42, 77, 0.85],
  [60, 79, 1],
  [78, 77, 0.85],
  [96, 73, 0.7],
]

/**
 * Kuthuvilakku drawn as a fine gold engraving, with small, softly glowing flames.
 */
export function BrassLamp({ className, lit = true, label }: BrassLampProps) {
  const glow = useSvgId('lamp-glow')
  const flame = useSvgId('lamp-flame')
  const a11y = label ? { role: 'img' as const, 'aria-label': label } : { 'aria-hidden': true as const }
  return (
    <svg viewBox="0 0 120 300" className={cn('h-auto w-24 text-gold-600', className)} {...a11y}>
      <defs>
        <radialGradient id={glow} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={colors.gold400} stopOpacity="0.55" />
          <stop offset="100%" stopColor={colors.gold400} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={flame} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor={colors.gold600} />
          <stop offset="55%" stopColor={colors.gold400} />
          <stop offset="100%" stopColor={colors.ivory50} />
        </linearGradient>
      </defs>
      {lit && <ellipse cx="60" cy="62" rx="56" ry="38" fill={`url(#${glow})`} className="lamp-glow" />}
      <g fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinejoin="round" strokeLinecap="round">
        {/* annam finial */}
        <path d="M60 6 C68 17 70 29 60 39 C50 29 52 17 60 6 Z" />
        <path d="M60 12 C64 20 64 28 60 34" opacity="0.6" />
        <path d="M51 43 H69" />
        <path d="M58 44 V66 M62 44 V66" />
        <path d="M54 56 Q60 52 66 56 Q60 60 54 56 Z" />
        {/* agal bowl */}
        <path d="M16 71 C24 69 32 74 42 75 C51 76 55 77 60 77 C65 77 69 76 78 75 C88 74 96 69 104 71 C100 86 82 95 60 95 C38 95 20 86 16 71 Z" />
        <path d="M22 76 C34 82 48 85 60 85 C72 85 86 82 98 76" opacity="0.55" />
        <path d="M30 84 C42 89 50 90 60 90 C70 90 78 89 90 84" opacity="0.35" />
        {/* stem */}
        <path d="M57 95 V232 M63 95 V232" />
        <path d="M60 100 C69 104 69 114 60 118 C51 114 51 104 60 100 Z" />
        <path d="M51 128 H69" />
        <path d="M60 138 C73 144 73 160 60 166 C47 160 47 144 60 138 Z" />
        <path d="M60 142 C66 148 66 156 60 162" opacity="0.5" />
        <path d="M49 176 H71" />
        <path d="M60 186 C69 190 69 200 60 204 C51 200 51 190 60 186 Z" />
        <path d="M47 214 H73" />
        {/* tiered base */}
        <path d="M45 232 H75" />
        <path d="M28 262 C34 246 46 236 60 236 C74 236 86 246 92 262" />
        <path d="M38 258 C44 248 52 242 60 242" opacity="0.45" />
        <path d="M20 264 H100" />
        <path d="M14 276 C14 270 34 266 60 266 C86 266 106 270 106 276 C106 282 86 286 60 286 C34 286 14 282 14 276 Z" />
        <path d="M22 278 C34 281 46 282 60 282 C74 282 86 281 98 278" opacity="0.45" />
      </g>
      {lit &&
        WICKS.map(([x, y, s], i) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
            <g className="lamp-flame" style={{ animationDelay: `${i * -0.6}s` }}>
              <path d="M0 0 C4.2 -5 4.2 -12 0 -20 C-4.2 -12 -4.2 -5 0 0 Z" fill={`url(#${flame})`} />
            </g>
          </g>
        ))}
    </svg>
  )
}
