import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { drawLine, inView } from '@/theme/motion'

type KolamVariant = 'lotus' | 'star' | 'chain'

interface KolamProps {
  variant?: KolamVariant
  className?: string
  /** Trace lines as if drawn by hand with rice flour. */
  animate?: boolean
  /** Accessible label; omit for purely decorative use. */
  label?: string
}

const ring = (count: number, r: number, offsetDeg = 0) =>
  Array.from({ length: count }, (_, i) => {
    const a = ((i * 360) / count + offsetDeg) * (Math.PI / 180)
    return { x: Math.sin(a) * r, y: -Math.cos(a) * r, deg: (i * 360) / count + offsetDeg }
  })

/** Closed wavy ring alternating between two radii (a classic kolam "creeper"). */
function wavyRing(lobes: number, rIn: number, rOut: number): string {
  const pts = ring(lobes * 2, 1)
  let d = ''
  pts.forEach((p, i) => {
    const r = i % 2 === 0 ? rIn : rOut
    const next = pts[(i + 1) % pts.length]!
    const rn = (i + 1) % 2 === 0 ? rIn : rOut
    const x0 = p.x * r
    const y0 = p.y * r
    const x1 = next.x * rn
    const y1 = next.y * rn
    // control point pushed outward for a soft loop
    const mx = ((p.x + next.x) / 2) * (Math.max(r, rn) + 6)
    const my = ((p.y + next.y) / 2) * (Math.max(r, rn) + 6)
    d += i === 0 ? `M${x0.toFixed(2)} ${y0.toFixed(2)} ` : ''
    d += `Q${mx.toFixed(2)} ${my.toFixed(2)} ${x1.toFixed(2)} ${y1.toFixed(2)} `
  })
  return `${d}Z`
}

const PETAL = 'M0 -18 C11 -32 11 -52 0 -66 C-11 -52 -11 -32 0 -18 Z'
const INNER_PETAL = 'M0 -24 C5 -32 5 -44 0 -52 C-5 -44 -5 -32 0 -24 Z'
const LOOP = 'M0 -74 C9 -80 9 -94 0 -97 C-9 -94 -9 -80 0 -74 Z'

function Lotus({ draw }: { draw: boolean }) {
  const lineVariants = (i: number) => (draw ? drawLine(2.2, i * 0.08) : undefined)
  return (
    <>
      <circle r="10" />
      <circle r="4" fill="currentColor" stroke="none" />
      {ring(8, 1).map((p, i) => (
        <g key={`p${i}`} transform={`rotate(${p.deg})`}>
          <motion.path d={PETAL} variants={lineVariants(i)} />
          <motion.path d={INNER_PETAL} variants={lineVariants(i + 2)} opacity={0.7} />
        </g>
      ))}
      <motion.path d={wavyRing(16, 62, 70)} variants={draw ? drawLine(3, 0.6) : undefined} />
      {ring(16, 1).map((p, i) => (
        <motion.path key={`l${i}`} d={LOOP} transform={`rotate(${p.deg})`} variants={lineVariants(i * 0.5 + 6)} />
      ))}
      <g fill="currentColor" stroke="none">
        {ring(8, 42, 22.5).map((p, i) => (
          <circle key={`d1${i}`} cx={p.x} cy={p.y} r="1.8" />
        ))}
        {ring(16, 86, 0).map((p, i) => (
          <circle key={`d2${i}`} cx={p.x} cy={p.y} r="1.5" />
        ))}
        {ring(16, 76, 11.25).map((p, i) => (
          <circle key={`d3${i}`} cx={p.x} cy={p.y} r="1.6" />
        ))}
      </g>
    </>
  )
}

function Star({ draw }: { draw: boolean }) {
  const v = (i: number) => (draw ? drawLine(2.4, i * 0.15) : undefined)
  return (
    <>
      <motion.rect x="-58" y="-58" width="116" height="116" rx="18" variants={v(0)} />
      <motion.rect x="-58" y="-58" width="116" height="116" rx="18" transform="rotate(45)" variants={v(1)} />
      <motion.rect x="-38" y="-38" width="76" height="76" rx="12" variants={v(2)} opacity={0.75} />
      <motion.rect x="-38" y="-38" width="76" height="76" rx="12" transform="rotate(45)" variants={v(3)} opacity={0.75} />
      <motion.circle r="22" variants={v(4)} />
      {ring(8, 1, 22.5).map((p, i) => (
        <motion.path key={i} d="M0 -64 C8 -72 8 -86 0 -92 C-8 -86 -8 -72 0 -64 Z" transform={`rotate(${p.deg})`} variants={v(5 + i * 0.3)} />
      ))}
      <g fill="currentColor" stroke="none">
        <circle r="4" />
        {ring(8, 48, 22.5).map((p, i) => (
          <circle key={`a${i}`} cx={p.x} cy={p.y} r="1.8" />
        ))}
        {ring(8, 30, 0).map((p, i) => (
          <circle key={`b${i}`} cx={p.x} cy={p.y} r="2" />
        ))}
        {ring(8, 78, 22.5).map((p, i) => (
          <circle key={`c${i}`} cx={p.x} cy={p.y} r="1.5" />
        ))}
      </g>
    </>
  )
}

/** Two interlaced sine waves looping around a row of dots: a kolam border strip. */
function chainPaths(length: number, period: number, amp: number) {
  const steps = Math.round(length / 2)
  const wave = (sign: 1 | -1) => {
    let d = ''
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * length
      const y = sign * amp * Math.sin((Math.PI * x) / period)
      d += `${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)} `
    }
    return d
  }
  const dots = Array.from({ length: Math.floor(length / period) }, (_, i) => period * i + period / 2)
  return { a: wave(1), b: wave(-1), dots }
}

/**
 * Kolam (rice-flour floor art) engraved in fine gold line.
 * `lotus` and `star` are square medallions; `chain` is a wide border strip.
 */
export function Kolam({ variant = 'lotus', className, animate = true, label }: KolamProps) {
  const reduce = useReducedMotion()
  const draw = animate && !reduce
  const a11y = label ? { role: 'img' as const, 'aria-label': label } : { 'aria-hidden': true as const }

  if (variant === 'chain') {
    const { a, b, dots } = chainPaths(400, 25, 11)
    return (
      <svg viewBox="0 -16 400 32" className={cn('h-auto w-full text-gold-600', className)} {...a11y}>
        <motion.g
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
          initial={draw ? 'hidden' : false}
          whileInView="visible"
          viewport={inView}
        >
          <motion.path d={a} variants={draw ? drawLine(3) : undefined} />
          <motion.path d={b} variants={draw ? drawLine(3, 0.3) : undefined} />
        </motion.g>
        <g fill="currentColor">
          {dots.map((x) => (
            <circle key={x} cx={x} cy={0} r="1.6" />
          ))}
        </g>
      </svg>
    )
  }

  return (
    <svg viewBox="-100 -100 200 200" className={cn('h-auto w-full text-gold-600', className)} {...a11y}>
      <motion.g
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={draw ? 'hidden' : false}
        whileInView="visible"
        viewport={inView}
      >
        {variant === 'lotus' ? <Lotus draw={draw} /> : <Star draw={draw} />}
      </motion.g>
    </svg>
  )
}
