import { motion, useReducedMotion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { inView, reducedFade, riseIn } from '@/theme/motion'

interface RevealProps {
  children: ReactNode
  variants?: Variants
  className?: string
  as?: 'div' | 'section' | 'li' | 'article' | 'header'
  /** Extra delay in seconds before this element reveals. */
  delay?: number
}

function withDelay(variants: Variants, delay: number): Variants {
  if (!delay) return variants
  const visible = variants.visible
  if (!visible || typeof visible === 'function') return variants
  return {
    ...variants,
    visible: { ...visible, transition: { ...(visible.transition ?? {}), delay } },
  }
}

/** Scroll-triggered reveal that automatically degrades to a plain fade for reduced motion. */
export function Reveal({ children, variants = riseIn, className, as = 'div', delay = 0 }: RevealProps) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      variants={withDelay(reduce ? reducedFade : variants, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={inView}
    >
      {children}
    </Tag>
  )
}
