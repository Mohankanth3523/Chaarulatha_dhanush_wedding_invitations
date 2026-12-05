import { cn } from '@/lib/cn'

interface GopuramProps {
  className?: string
  label?: string
}

const CX = 100

/** Small arched niches spread across a tier. */
function niches(y: number, h: number, half: number, count: number): string {
  const span = half * 2 - 10
  const step = span / count
  let d = ''
  for (let i = 0; i < count; i++) {
    const x = CX - half + 5 + step * i + step * 0.22
    const w = step * 0.56
    const top = y - h * 0.78
    const bottom = y - h * 0.16
    d += `M${x.toFixed(1)} ${bottom.toFixed(1)} V${(top + w / 2).toFixed(1)} A${(w / 2).toFixed(1)} ${(w / 2).toFixed(1)} 0 0 1 ${(x + w).toFixed(1)} ${(top + w / 2).toFixed(1)} V${bottom.toFixed(1)} `
  }
  return d
}

/**
 * A South Indian temple gateway tower (gopuram), drawn as a fine gold engraving.
 * Generated from proportions so every tier stays perfectly symmetrical.
 */
export function Gopuram({ className, label }: GopuramProps) {
  const tiers = Array.from({ length: 6 }, (_, i) => i)
  let y = 214
  const tierPaths: string[] = []
  const nichePaths: string[] = []
  let topHalf = 0
  tiers.forEach((i) => {
    const h = 26 - i * 1.6
    const half = 64 - i * 8.6
    const inset = 4
    tierPaths.push(
      `M${CX - half} ${y} L${CX - half + inset} ${y - h} L${CX + half - inset} ${y - h} L${CX + half} ${y} Z`,
      // cornice band
      `M${CX - half + inset - 3} ${y - h} H${CX + half - inset + 3} M${CX - half + inset - 3} ${y - h - 2.5} H${CX + half - inset + 3}`,
    )
    nichePaths.push(niches(y, h, half - inset, Math.max(3, 9 - i)))
    y = y - h - 2.5
    topHalf = half - inset - 2
  })
  const roofBase = y
  const a11y = label ? { role: 'img' as const, 'aria-label': label } : { 'aria-hidden': true as const }
  return (
    <svg viewBox="0 0 200 260" className={cn('h-auto w-56 text-gold-600', className)} {...a11y}>
      <g fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinejoin="round" strokeLinecap="round">
        {/* plinth and stone base */}
        <path d="M18 256 H182 M24 250 H176 M24 250 V256 M176 250 V256" />
        <path d="M30 250 V214 H170 V250" />
        <path d="M30 226 H170 M30 238 H170" opacity="0.5" />
        {/* doorway */}
        <path d="M88 250 V222 A12 12 0 0 1 112 222 V250" />
        <path d="M92 250 V223 A8 8 0 0 1 108 223 V250" opacity="0.5" />
        {[44, 60, 140, 156].map((x) => (
          <path key={x} d={`M${x} 248 V230 A4 4 0 0 1 ${x + 8} 230 V248`} opacity="0.7" />
        ))}
        {tierPaths.map((d) => (
          <path key={d} d={d} />
        ))}
        {nichePaths.map((d) => (
          <path key={d} d={d} opacity="0.7" />
        ))}
        {/* shala barrel roof */}
        <path d={`M${CX - topHalf} ${roofBase} C${CX - topHalf} ${roofBase - 22} ${CX + topHalf} ${roofBase - 22} ${CX + topHalf} ${roofBase}`} />
        <path d={`M${CX - topHalf + 4} ${roofBase} C${CX - topHalf + 4} ${roofBase - 15} ${CX + topHalf - 4} ${roofBase - 15} ${CX + topHalf - 4} ${roofBase}`} opacity="0.55" />
        {/* kirtimukha arch ends */}
        <circle cx={CX - topHalf} cy={roofBase - 4} r="2.4" />
        <circle cx={CX + topHalf} cy={roofBase - 4} r="2.4" />
        {/* kalasam finials */}
        {[-16, -8, 0, 8, 16].map((dx) => {
          const x = CX + dx
          const base = roofBase - 16.5 + Math.abs(dx) * 0.12
          return (
            <path
              key={dx}
              d={`M${x - 2.6} ${base} C${x - 3.4} ${base - 4} ${x + 3.4} ${base - 4} ${x + 2.6} ${base} M${x} ${base - 4} V${base - 9} M${x - 1.5} ${base - 6.5} H${x + 1.5}`}
            />
          )
        })}
      </g>
    </svg>
  )
}
