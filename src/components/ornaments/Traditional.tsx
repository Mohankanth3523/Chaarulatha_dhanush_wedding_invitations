import type { CSSProperties, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { colors } from '@/theme/tokens'
import { useSvgId } from './useSvgId'

/* ------------------------------------------------------------------ */
/* Jasmine & mango-leaf thoranam: hangs across the top of a section    */
/* ------------------------------------------------------------------ */

const SW = 240 // one swag
const sag = (x: number) => 8 + 40 * Math.sin((Math.PI * x) / SW)

function Marigold({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={colors.saffron500} />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2
        return <circle key={i} cx={x + Math.cos(a) * r * 0.62} cy={y + Math.sin(a) * r * 0.62} r={r * 0.42} fill={colors.saffron500} stroke={colors.vermilion500} strokeOpacity="0.45" strokeWidth="0.6" />
      })}
      <circle cx={x} cy={y} r={r * 0.45} fill={colors.vermilion500} opacity="0.55" />
      <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.3} fill={colors.ivory50} opacity="0.25" />
    </g>
  )
}

function Bud({ x, y, a, s = 1 }: { x: number; y: number; a: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <ellipse rx="2.4" ry="4.4" fill={colors.ivory50} stroke={colors.champagne200} strokeWidth="0.5" />
      <ellipse cx="-0.7" cy="-1.4" rx="0.8" ry="1.8" fill="#fff" opacity="0.8" />
      <circle cy="4.6" r="0.9" fill={colors.leaf700} />
    </g>
  )
}

function SwagTile() {
  const buds = []
  for (let x = 10; x < SW - 8; x += 6.2) {
    const y = sag(x)
    const slope = (40 * Math.PI * Math.cos((Math.PI * x) / SW)) / SW
    const a = (Math.atan(slope) * 180) / Math.PI
    buds.push(<Bud key={`a${x}`} x={x} y={y - 2} a={a + 70} />, <Bud key={`b${x}`} x={x + 3} y={y + 2.5} a={a + 110} s={0.9} />)
  }
  const strand = []
  for (let y = 22; y < 92; y += 6.5) strand.push(<Bud key={y} x={0} y={y} a={y % 13 > 6 ? 8 : -8} s={0.95} />)
  const leaves = []
  for (let x = 15; x < SW; x += 30) {
    leaves.push(
      <g key={x} transform={`translate(${x} 4)`}>
        <path d="M0 0 C 7 8 7 20 0 30 C -7 20 -7 8 0 0 Z" fill={colors.leaf700} stroke={colors.gold600} strokeWidth="0.5" />
        <path d="M0 2 V 27" stroke={colors.gold400} strokeWidth="0.5" opacity="0.7" />
      </g>,
    )
  }
  return (
    <g>
      {leaves}
      <path d={`M0 3 H ${SW}`} stroke={colors.gold600} strokeWidth="1.4" />
      {buds}
      {/* hanging strand at the tile edge (wraps to both sides) */}
      <g>{strand}</g>
      <g transform={`translate(${SW} 0)`}>{strand}</g>
      <Marigold x={0} y={14} r={9} />
      <Marigold x={SW} y={14} r={9} />
      <Marigold x={0} y={98} r={7} />
      <Marigold x={SW} y={98} r={7} />
      {/* rose bud at the middle of the swag */}
      <g transform={`translate(${SW / 2} ${sag(SW / 2) + 9})`}>
        <path d="M0 -6 C 5 -4 6 3 0 7 C -6 3 -5 -4 0 -6 Z" fill={colors.vermilion500} stroke={colors.maroon900} strokeOpacity="0.4" strokeWidth="0.6" />
        <path d="M-2 -3 C 0 -1 2 -1 3 -3" stroke={colors.maroon900} strokeOpacity="0.4" strokeWidth="0.6" fill="none" />
      </g>
    </g>
  )
}

/** A traditional thoranam of mango leaves, jasmine strings and marigolds. */
export function JasmineGarland({ className, style }: { className?: string; style?: CSSProperties }) {
  const pid = useSvgId('thoranam')
  return (
    <svg className={cn('pointer-events-none block h-[110px] w-full', className)} style={style} aria-hidden="true">
      <defs>
        <pattern id={pid} width={SW} height="110" patternUnits="userSpaceOnUse" x="50%">
          <SwagTile />
        </pattern>
      </defs>
      <rect width="100%" height="110" fill={`url(#${pid})`} />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Banana plant, as tied at the entrance of a Tamil wedding            */
/* ------------------------------------------------------------------ */

function Leaf({ angle, length, width, droop, id }: { angle: number; length: number; width: number; droop: number; id: string }) {
  const L = length
  const W = width
  const D = droop
  const top = `M0 0 C ${L * 0.25} ${-W} ${L * 0.7} ${-W * 0.95 + D * 0.7} ${L} ${D}`
  const bottom = `C ${L * 0.72} ${W * 0.75 + D * 0.7} ${L * 0.3} ${W * 0.85} 0 0 Z`
  const veins = []
  for (let t = 0.08; t < 0.95; t += 0.045) {
    const x = L * t
    const y = D * t * t
    const w = W * Math.sin(Math.PI * Math.min(1, t * 1.05)) * 0.9
    veins.push(<path key={t} d={`M${x} ${y} L${x + w * 0.45} ${y - w}`} />, <path key={`b${t}`} d={`M${x} ${y} L${x + w * 0.45} ${y + w * 0.85}`} />)
  }
  return (
    <g transform={`rotate(${angle})`}>
      <path d={`${top} ${bottom}`} fill={`url(#${id})`} stroke={colors.gold600} strokeWidth="0.8" strokeOpacity="0.8" />
      <g stroke={colors.ivory50} strokeOpacity="0.14" strokeWidth="0.6">{veins}</g>
      {W > 30 && (
        <g stroke={colors.vermilion700} strokeWidth="1.6" strokeLinecap="round">
          <path d={`M${L * 0.42} ${D * 0.18 - W * 0.82} l ${W * 0.2} ${W * 0.38}`} />
          <path d={`M${L * 0.66} ${D * 0.44 + W * 0.62} l ${W * 0.16} ${-W * 0.3}`} />
        </g>
      )}
      <path d={`M0 0 Q ${L * 0.5} ${D * 0.25} ${L} ${D}`} fill="none" stroke={colors.gold400} strokeWidth="1.3" strokeOpacity="0.75" />
    </g>
  )
}

/** A tall banana plant with arching leaves and a hanging banana flower. */
export function BananaPlant({ className, flip = false }: { className?: string; flip?: boolean }) {
  const g = useSvgId('leafgrad')
  const s = useSvgId('stemgrad')
  const leaves: Array<[number, number, number, number]> = [
    // angle, length, width, droop
    [-178, 175, 46, -95],
    [-150, 215, 54, -120],
    [-122, 235, 56, -70],
    [-58, 230, 56, 70],
    [-30, 215, 54, 120],
    [-2, 175, 46, 95],
    [-98, 175, 22, -10],
  ]
  return (
    <svg viewBox="-110 40 520 560" className={cn('pointer-events-none', className)} style={flip ? { transform: 'scaleX(-1)' } : undefined} aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={colors.leaf700} />
          <stop offset="0.55" stopColor="#3f7a35" />
          <stop offset="1" stopColor={colors.leaf700} stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={s} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={colors.leaf700} />
          <stop offset="0.4" stopColor="#6f9a4a" />
          <stop offset="1" stopColor={colors.leaf700} />
        </linearGradient>
      </defs>
      {/* pseudo-stem */}
      <path d="M136 600 C 134 480 138 360 144 250 L 162 250 C 166 360 170 480 170 600 Z" fill={`url(#${s})`} stroke={colors.gold600} strokeWidth="0.8" strokeOpacity="0.7" />
      <g stroke={colors.ivory50} strokeOpacity="0.15" strokeWidth="0.8">
        <path d="M146 590 C 145 470 148 360 150 260" />
        <path d="M158 590 C 158 470 158 360 156 260" />
      </g>
      <g transform="translate(153 252)">
        {leaves.map(([a, l, w, d], i) => (
          <Leaf key={i} angle={a} length={l} width={w} droop={d} id={g} />
        ))}
      </g>
      {/* banana flower on its stalk */}
      <path d="M160 258 C 200 270 214 300 212 336" fill="none" stroke={colors.leaf700} strokeWidth="4" />
      <path d="M212 330 C 226 340 228 372 212 394 C 196 372 198 340 212 330 Z" fill={colors.maroon900} stroke={colors.gold600} strokeWidth="0.8" />
      <path d="M212 336 C 220 346 220 366 212 382" fill="none" stroke={colors.vermilion500} strokeWidth="1" opacity="0.6" />
      {/* hand of bananas */}
      <g transform="translate(196 300)" fill="#7fa04a" stroke={colors.gold600} strokeWidth="0.6">
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${i * 5} 0 C ${i * 5 - 14} 6 ${i * 5 - 16} 22 ${i * 5 - 10} 30 C ${i * 5 - 8} 22 ${i * 5 - 4} 8 ${i * 5 + 4} 2 Z`} />
        ))}
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Stone balustrade of a palace verandah                               */
/* ------------------------------------------------------------------ */

export function Balustrade({ className }: { className?: string }) {
  const pid = useSvgId('balustrade')
  const sg = useSvgId('stone')
  return (
    <svg className={cn('pointer-events-none block h-[88px] w-full', className)} aria-hidden="true">
      <defs>
        <linearGradient id={sg} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={colors.champagne200} />
          <stop offset="0.45" stopColor={colors.ivory50} />
          <stop offset="1" stopColor={colors.champagne200} />
        </linearGradient>
        <pattern id={pid} width="40" height="88" patternUnits="userSpaceOnUse" x="50%">
          <path
            d="M13 16 H27 V20 C27 23 22 24 22 28 C30 34 31 46 26 56 C24 60 25 64 27 66 V70 H13 V66 C15 64 16 60 14 56 C9 46 10 34 18 28 C18 24 13 23 13 20 Z"
            fill={`url(#${sg})`}
            stroke={colors.gold700}
            strokeWidth="0.7"
          />
          <path d="M14 44 H26" stroke={colors.gold600} strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect y="0" width="100%" height="88" fill={`url(#${pid})`} />
      <rect y="2" width="100%" height="14" fill={colors.ivory50} stroke={colors.gold700} strokeWidth="0.8" />
      <rect y="6" width="100%" height="1" fill={colors.gold600} opacity="0.7" />
      <rect y="70" width="100%" height="18" fill={colors.ivory100} stroke={colors.gold700} strokeWidth="0.8" />
      <rect y="75" width="100%" height="1" fill={colors.gold600} opacity="0.7" />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Floral corner: lotus, vine, leaves and jasmine                      */
/* ------------------------------------------------------------------ */

type Corner = 'tl' | 'tr' | 'bl' | 'br'
const cornerTransform: Record<Corner, string> = {
  tl: '',
  tr: 'scaleX(-1)',
  bl: 'scaleY(-1)',
  br: 'scale(-1,-1)',
}

export function FloralCorner({ corner = 'tl', className }: { corner?: Corner; className?: string }) {
  const leaf = (x: number, y: number, a: number, s = 1) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <path d="M0 0 C 6 -6 16 -6 22 0 C 16 6 6 6 0 0 Z" fill={colors.leaf700} stroke={colors.gold600} strokeWidth="0.6" />
      <path d="M1 0 H20" stroke={colors.gold400} strokeWidth="0.5" />
    </g>
  )
  return (
    <svg viewBox="0 0 170 170" className={cn('pointer-events-none', className)} style={{ transform: cornerTransform[corner] }} aria-hidden="true">
      <g fill="none" stroke={colors.gold600} strokeWidth="1.1" strokeLinecap="round">
        <path d="M6 6 H150" />
        <path d="M6 6 V150" />
        <path d="M12 12 H110" strokeWidth="0.6" />
        <path d="M12 12 V110" strokeWidth="0.6" />
        <path d="M34 30 C 60 26 84 34 98 52 C 106 62 116 64 126 58" />
        <path d="M30 34 C 26 60 34 84 52 98 C 62 106 64 116 58 126" />
        <path d="M98 52 C 104 44 114 42 120 48" strokeWidth="0.8" />
        <path d="M52 98 C 44 104 42 114 48 120" strokeWidth="0.8" />
      </g>
      {leaf(60, 30, -15)}
      {leaf(84, 40, 25, 0.9)}
      {leaf(112, 60, -20, 0.8)}
      {leaf(30, 60, 105)}
      {leaf(40, 84, 65, 0.9)}
      {leaf(60, 112, 110, 0.8)}
      {[[128, 57], [139, 52], [57, 128], [52, 139], [72, 36], [36, 72]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse rx="2.4" ry="4" fill={colors.ivory50} stroke={colors.champagne200} strokeWidth="0.6" transform="rotate(40)" />
        </g>
      ))}
      {/* lotus at the corner */}
      <g transform="translate(30 30) rotate(-45)">
        {[-60, -30, 0, 30, 60].map((a) => (
          <path
            key={a}
            transform={`rotate(${a})`}
            d="M0 0 C 7 -8 7 -20 0 -28 C -7 -20 -7 -8 0 0 Z"
            fill={a === 0 ? colors.vermilion500 : colors.saffron500}
            stroke={colors.gold600}
            strokeWidth="0.8"
          />
        ))}
        <circle r="4" fill={colors.gold400} stroke={colors.gold700} strokeWidth="0.6" />
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Palace arch: a cusped (multifoil) Mughal-Dravidian arch frame       */
/* ------------------------------------------------------------------ */

export const ARCH_PATH =
  'M0.0350,1 L0.0350,0.4400 Q-0.0140,0.3605 0.0630,0.3032 Q0.0480,0.2110 0.1438,0.1829 Q0.1645,0.0892 0.2675,0.0936 Q0.3215,0.0097 0.4193,0.0461 Q0.5000,-0.0179 0.5807,0.0461 Q0.6785,0.0097 0.7325,0.0936 Q0.8355,0.0892 0.8562,0.1829 Q0.9520,0.2110 0.9370,0.3032 Q1.0140,0.3605 0.9650,0.4400 L0.9650,1 Z'

/** Clips its children to a palace arch and draws a double gold outline. */
export function PalaceArch({ children, className, line = 'text-gold-400' }: { children: ReactNode; className?: string; line?: string }) {
  const id = useSvgId('arch')
  return (
    <div className={cn('relative', className)}>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <path d={ARCH_PATH} />
        </clipPath>
      </svg>
      <div className="absolute inset-0" style={{ clipPath: `url(#${id})` }}>
        {children}
      </div>
      <svg viewBox="0 0 1 1" preserveAspectRatio="none" className={cn('pointer-events-none absolute inset-0 h-full w-full overflow-visible', line)} aria-hidden="true">
        <path d={ARCH_PATH} fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path d={ARCH_PATH} transform="translate(0.04 0.035) scale(0.92 0.965)" fill="none" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  )
}
