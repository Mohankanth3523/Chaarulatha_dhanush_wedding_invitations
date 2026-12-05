import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { drawLine, inView } from '@/theme/motion'
import { FadeGradient } from './GoldGradient'
import { useSvgId } from './useSvgId'

type DividerVariant = 'lotus' | 'diamond' | 'lamp'

interface GoldDividerProps {
  variant?: DividerVariant
  className?: string
  animate?: boolean
}

const centres: Record<DividerVariant, React.ReactNode> = {
  lotus: (
    <g>
      <path d="M200 7 C205 12 205 21 200 28 C195 21 195 12 200 7 Z" />
      <path d="M200 28 C193 27 187 22 185 15 C192 16 197 21 200 28 Z" />
      <path d="M200 28 C207 27 213 22 215 15 C208 16 203 21 200 28 Z" />
      <path d="M182 28 H218" />
    </g>
  ),
  diamond: (
    <g>
      <path d="M200 10 L208 20 L200 30 L192 20 Z" />
      <path d="M200 15 L204 20 L200 25 L196 20 Z" />
      <circle cx="184" cy="20" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="216" cy="20" r="1.4" fill="currentColor" stroke="none" />
    </g>
  ),
  lamp: (
    <g>
      <path d="M187 24 Q200 32 213 24" />
      <path d="M190 24 H210" />
      <path d="M200 21 C203 17 202.5 12 200 7 C197.5 12 197 17 200 21 Z" />
    </g>
  ),
}

/** Engraved hairline divider with a fine motif at its centre. */
export function GoldDivider({ variant = 'diamond', className, animate = true }: GoldDividerProps) {
  const fade = useSvgId('divider-fade')
  const reduce = useReducedMotion()
  const draw = animate && !reduce
  const curl = 'M174 20 C168 20 166 14 160 14 C155 14 154 19 157 21'
  return (
    <svg viewBox="0 0 400 40" className={cn('h-auto w-full max-w-[22rem] text-gold-600', className)} aria-hidden="true">
      <defs>
        <FadeGradient id={fade} />
      </defs>
      <rect x="0" y="19.6" width="176" height="0.8" fill={`url(#${fade})`} />
      <rect x="224" y="19.6" width="176" height="0.8" fill={`url(#${fade})`} />
      <motion.g
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        initial={draw ? 'hidden' : false}
        whileInView="visible"
        viewport={inView}
      >
        <motion.path d={curl} variants={drawLine(1.4)} />
        <motion.path d={curl} transform="translate(400 0) scale(-1 1)" variants={drawLine(1.4)} />
      </motion.g>
      <g fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinejoin="round">
        {centres[variant]}
      </g>
    </svg>
  )
}
