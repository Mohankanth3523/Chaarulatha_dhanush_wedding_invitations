import { colors } from '@/theme/tokens'
import { useSvgId } from './useSvgId'

/**
 * Illustrated bride and groom in traditional Tamil wedding attire, drawn to sit
 * inside the palace-arch frames. Flat, warm and friendly, lined in antique gold.
 */

const skin = '#c68a60'
const skinShade = '#a86c45'
const hair = '#1d1310'
const blush = '#e07f6c'
const lip = '#a32a2c'

type Pt = [number, number]
const cubic = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
  const u = 1 - t
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ]
}

function Halo({ id }: { id: string }) {
  return (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={colors.gold400} stopOpacity="0.55" />
          <stop offset="0.6" stopColor={colors.gold400} stopOpacity="0.12" />
          <stop offset="1" stopColor={colors.gold400} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="86" r="62" fill={`url(#${id})`} />
      <circle cx="100" cy="86" r="48" fill="none" stroke={colors.gold400} strokeOpacity="0.5" strokeWidth="0.8" />
      <circle cx="100" cy="86" r="52" fill="none" stroke={colors.gold400} strokeOpacity="0.25" strokeWidth="0.6" strokeDasharray="1.5 3" />
    </>
  )
}

function Face({ lashes = false }: { lashes?: boolean }) {
  return (
    <g>
      {/* ears */}
      <ellipse cx="74" cy="90" rx="4.5" ry="6.5" fill={skin} stroke={skinShade} strokeWidth="0.8" />
      <ellipse cx="126" cy="90" rx="4.5" ry="6.5" fill={skin} stroke={skinShade} strokeWidth="0.8" />
      {/* face */}
      <ellipse cx="100" cy="87" rx="26" ry="29" fill={skin} />
      <path d="M78 98 C 82 112 92 116 100 116 C 108 116 118 112 122 98 C 118 108 108 113 100 113 C 92 113 82 108 78 98 Z" fill={skinShade} opacity="0.35" />
      {/* brows */}
      <g fill="none" stroke={hair} strokeWidth="1.5" strokeLinecap="round">
        <path d="M83 81 Q 89 77.5 95 80.5" />
        <path d="M105 80.5 Q 111 77.5 117 81" />
      </g>
      {/* happy closed eyes */}
      <g fill="none" stroke={hair} strokeWidth="1.9" strokeLinecap="round">
        <path d="M84 90 Q 89 94.5 94 90" />
        <path d="M106 90 Q 111 94.5 116 90" />
        {lashes && (
          <>
            <path d="M84 90 l -2.2 -1.4" strokeWidth="1.2" />
            <path d="M116 90 l 2.2 -1.4" strokeWidth="1.2" />
          </>
        )}
      </g>
      {/* nose */}
      <path d="M100 91 Q 98 98 100.8 99.6" fill="none" stroke={skinShade} strokeWidth="1.3" strokeLinecap="round" />
      {/* cheeks */}
      <ellipse cx="84" cy="100" rx="5.5" ry="3.2" fill={blush} opacity="0.45" />
      <ellipse cx="116" cy="100" rx="5.5" ry="3.2" fill={blush} opacity="0.45" />
    </g>
  )
}

function Garland({ roses = 5 }: { roses?: number }) {
  const p0: Pt = [84, 126]
  const p1: Pt = [52, 250]
  const p2: Pt = [148, 250]
  const p3: Pt = [116, 126]
  const d = `M${p0.join(' ')} C ${p1.join(' ')} ${p2.join(' ')} ${p3.join(' ')}`
  const pts = Array.from({ length: roses }, (_, i) => cubic(p0, p1, p2, p3, (i + 1) / (roses + 1)))
  return (
    <g>
      <path d={d} fill="none" stroke={colors.champagne200} strokeWidth="11" strokeLinecap="round" />
      <path d={d} fill="none" stroke={colors.ivory50} strokeWidth="9" strokeLinecap="round" />
      <path d={d} fill="none" stroke={colors.champagne200} strokeWidth="9" strokeDasharray="1.2 3.2" strokeLinecap="round" />
      <path d={d} fill="none" stroke={colors.leaf700} strokeWidth="1" strokeDasharray="0.8 7" />
      {pts.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="5.6" fill={i % 2 ? colors.saffron500 : colors.vermilion500} stroke={colors.maroon900} strokeOpacity="0.35" strokeWidth="0.7" />
          <path d="M-2.6 -0.6 Q 0 -3.2 2.6 -0.6 Q 0 2.4 -2.6 -0.6 Z" fill="none" stroke={colors.maroon900} strokeOpacity="0.45" strokeWidth="0.7" />
        </g>
      ))}
    </g>
  )
}

function Namaste({ sleeve, cuff, roses }: { sleeve: string; cuff: string; roses: number }) {
  return (
    <g>
      {/* sleeves */}
      <path d="M60 146 C 52 168 56 194 70 210 L 82 200 C 74 184 72 166 76 150 Z" fill={sleeve} stroke={colors.gold600} strokeWidth="0.7" />
      <path d="M140 146 C 148 168 144 194 130 210 L 118 200 C 126 184 128 166 124 150 Z" fill={sleeve} stroke={colors.gold600} strokeWidth="0.7" />
      <path d="M68 207 L 81 198" stroke={cuff} strokeWidth="3" strokeLinecap="round" />
      <path d="M132 207 L 119 198" stroke={cuff} strokeWidth="3" strokeLinecap="round" />
      <Garland roses={roses} />
      {/* forearms */}
      <path d="M70 210 C 80 202 88 194 95 186 L 99 194 C 92 202 84 210 76 216 Z" fill={skin} />
      <path d="M130 210 C 120 202 112 194 105 186 L 101 194 C 108 202 116 210 124 216 Z" fill={skin} />
      {/* palms pressed together */}
      <path d="M100 146 C 93 154 91.5 172 94.5 192 L 105.5 192 C 108.5 172 107 154 100 146 Z" fill={skin} stroke={skinShade} strokeWidth="0.8" />
      <path d="M100 148 V 191" stroke={skinShade} strokeWidth="0.9" />
    </g>
  )
}

export function BrideArt({ className }: { className?: string }) {
  const halo = useSvgId('bride-halo')
  const jasmineL: Pt[] = Array.from({ length: 11 }, (_, i) => [69 - Math.sin(i / 3) * 3, 62 + i * 5.4])
  const jasmineR: Pt[] = jasmineL.map(([x, y]) => [200 - x, y])
  return (
    <svg viewBox="0 0 200 250" className={className} role="img" aria-label="Illustration of the bride in a silk saree with jasmine in her hair">
      <Halo id={halo} />
      {/* hair at the back */}
      <path d="M70 96 C 64 60 82 46 100 46 C 118 46 136 60 130 96 C 132 110 128 120 124 126 L 76 126 C 72 120 68 110 70 96 Z" fill={hair} />
      {/* jasmine strings */}
      {[...jasmineL, ...jasmineR].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="2.6" ry="3.4" fill={colors.ivory50} stroke={colors.champagne200} strokeWidth="0.5" />
      ))}
      <circle cx="71" cy="58" r="4.5" fill={colors.vermilion500} stroke={colors.maroon900} strokeOpacity="0.4" strokeWidth="0.6" />
      <circle cx="129" cy="58" r="4.5" fill={colors.vermilion500} stroke={colors.maroon900} strokeOpacity="0.4" strokeWidth="0.6" />

      {/* body: saffron Kanjeevaram with maroon blouse */}
      <path d="M52 250 C 52 172 66 134 100 128 C 134 134 148 172 148 250 Z" fill={colors.saffron500} />
      <path d="M64 140 C 74 132 86 129 92 128 L 86 150 C 76 150 68 148 64 140 Z" fill={colors.maroon900} />
      {/* pallu across the chest, zari borders */}
      <path d="M106 128 L 136 133 L 80 250 L 52 250 L 52 228 Z" fill={colors.vermilion500} />
      <path d="M106 128 L 52 228" stroke={colors.gold400} strokeWidth="3" />
      <path d="M136 133 L 80 250" stroke={colors.gold400} strokeWidth="3" />
      <path d="M110 133 L 58 230" stroke={colors.gold400} strokeWidth="0.8" />
      <path d="M131 136 L 76 248" stroke={colors.gold400} strokeWidth="0.8" />
      {[[112, 150], [100, 172], [88, 196], [76, 220], [120, 142]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.6" fill={colors.gold400} />
      ))}
      <path d="M52 236 C 80 238 120 238 148 236" stroke={colors.gold400} strokeWidth="2.5" fill="none" />

      {/* neck & jewellery */}
      <path d="M91 108 L 91 124 Q 100 131 109 124 L 109 108 Z" fill={skin} />
      <path d="M91 118 Q 100 123 109 118" stroke={skinShade} strokeWidth="1" fill="none" opacity="0.6" />
      <path d="M89 123 Q 100 134 111 123" fill="none" stroke={colors.gold400} strokeWidth="3" strokeDasharray="0.1 3.4" strokeLinecap="round" />
      <path d="M86 125 Q 100 160 114 125" fill="none" stroke={colors.gold400} strokeWidth="2" />
      <path d="M83 126 Q 100 172 117 126" fill="none" stroke={colors.gold600} strokeWidth="1.6" />
      <circle cx="100" cy="148" r="4.2" fill={colors.gold400} stroke={colors.gold700} strokeWidth="0.8" />
      <circle cx="100" cy="148" r="1.6" fill={colors.vermilion500} />

      <Namaste sleeve={colors.maroon900} cuff={colors.gold400} roses={6} />
      {/* bangles */}
      <g fill="none" strokeWidth="1.6">
        <path d="M86 196 l 6 6" stroke={colors.gold400} />
        <path d="M84 198 l 6 6" stroke={colors.leaf700} />
        <path d="M114 196 l -6 6" stroke={colors.gold400} />
        <path d="M116 198 l -6 6" stroke={colors.leaf700} />
      </g>

      <Face lashes />
      {/* hair front with centre parting */}
      <path d="M73 82 C 72 58 90 50 100 57 C 110 50 128 58 127 82 C 122 68 110 62 100 64 C 90 62 78 68 73 82 Z" fill={hair} />
      {/* netti chutti */}
      <path d="M100 57 V 66" stroke={colors.gold400} strokeWidth="1.4" />
      <path d="M100 58 C 92 58 84 62 78 70" fill="none" stroke={colors.gold400} strokeWidth="1.1" strokeDasharray="0.1 2.4" strokeLinecap="round" />
      <path d="M100 58 C 108 58 116 62 122 70" fill="none" stroke={colors.gold400} strokeWidth="1.1" strokeDasharray="0.1 2.4" strokeLinecap="round" />
      <path d="M100 65 l 3.4 3.6 l -3.4 3.6 l -3.4 -3.6 Z" fill={colors.gold400} stroke={colors.gold700} strokeWidth="0.6" />
      <circle cx="100" cy="68.6" r="1.4" fill={colors.vermilion500} />
      {/* bindi */}
      <circle cx="100" cy="77.5" r="1.9" fill={colors.vermilion500} />
      {/* mookuthi */}
      <circle cx="96.6" cy="98.4" r="1.3" fill={colors.gold400} stroke={colors.vermilion500} strokeWidth="0.5" />
      {/* lips */}
      <path d="M93.5 104.5 Q 100 110.5 106.5 104.5 Q 100 106.8 93.5 104.5 Z" fill={lip} />
      {/* jhumkas */}
      {[74, 126].map((x) => (
        <g key={x}>
          <circle cx={x} cy="97" r="1.6" fill={colors.gold400} />
          <path d={`M${x - 4.5} 105 Q ${x} 97.5 ${x + 4.5} 105 Z`} fill={colors.gold400} stroke={colors.gold700} strokeWidth="0.6" />
          <circle cx={x - 3} cy="107" r="0.9" fill={colors.ivory50} />
          <circle cx={x} cy="107.6" r="0.9" fill={colors.ivory50} />
          <circle cx={x + 3} cy="107" r="0.9" fill={colors.ivory50} />
        </g>
      ))}
    </svg>
  )
}

export function GroomArt({ className }: { className?: string }) {
  const halo = useSvgId('groom-halo')
  return (
    <svg viewBox="0 0 200 250" className={className} role="img" aria-label="Illustration of the groom in a silk shirt and angavastram with a wedding garland">
      <Halo id={halo} />
      {/* body: ivory silk shirt */}
      <path d="M50 250 C 50 170 66 134 100 128 C 134 134 150 170 150 250 Z" fill={colors.ivory100} stroke={colors.gold600} strokeWidth="0.8" />
      <path d="M100 132 V 250" stroke={colors.gold600} strokeWidth="0.8" />
      {[150, 168, 186, 204, 222].map((y) => (
        <circle key={y} cx="100" cy={y} r="1.6" fill={colors.gold400} stroke={colors.gold700} strokeWidth="0.5" />
      ))}
      {/* angavastram over the shoulder */}
      <path d="M104 128 L 134 132 L 82 250 L 54 250 L 54 226 Z" fill={colors.ivory50} />
      <path d="M104 128 L 54 226" stroke={colors.gold400} strokeWidth="3.2" />
      <path d="M134 132 L 82 250" stroke={colors.gold400} strokeWidth="3.2" />
      <path d="M108 133 L 60 228" stroke={colors.vermilion500} strokeWidth="0.9" />
      <path d="M129 135 L 78 248" stroke={colors.vermilion500} strokeWidth="0.9" />

      {/* neck & collar */}
      <path d="M91 108 L 91 126 Q 100 132 109 126 L 109 108 Z" fill={skin} />
      <path d="M90 125 Q 100 134 110 125 L 110 129 Q 100 138 90 129 Z" fill={colors.ivory100} stroke={colors.gold600} strokeWidth="0.7" />
      <path d="M88 128 Q 100 150 112 128" fill="none" stroke={colors.gold400} strokeWidth="1.4" />

      <Namaste sleeve={colors.ivory100} cuff={colors.gold400} roses={6} />
      <path d="M85 197 l 6 6" stroke={colors.gold400} strokeWidth="1.6" />

      <Face />
      {/* hair, side-swept */}
      <path d="M72 88 C 68 60 84 47 102 48 C 120 49 132 60 128 88 C 126 76 120 68 108 64 C 98 70 86 70 78 72 C 75 78 74 82 72 88 Z" fill={hair} />
      <path d="M108 64 C 100 58 90 58 82 64" fill="none" stroke="#3a2a24" strokeWidth="1" />
      <path d="M73 86 L 75 96" stroke={hair} strokeWidth="3" strokeLinecap="round" />
      <path d="M127 86 L 125 96" stroke={hair} strokeWidth="3" strokeLinecap="round" />
      {/* chandanam and kumkum */}
      <path d="M100 69 V 78" stroke={colors.champagne200} strokeWidth="3" strokeLinecap="round" />
      <circle cx="100" cy="75.5" r="1.4" fill={colors.vermilion500} />
      {/* moustache and smile */}
      <path d="M89.5 100 Q 95 96.4 100 99 Q 105 96.4 110.5 100 Q 105 102.6 100 101 Q 95 102.6 89.5 100 Z" fill={hair} />
      <path d="M94.5 105.5 Q 100 109.5 105.5 105.5" fill="none" stroke={lip} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}
