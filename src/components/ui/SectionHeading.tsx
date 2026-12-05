import type { ReactNode } from 'react'
import { GoldDivider } from '@/components/ornaments'
import { cn } from '@/lib/cn'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  tone?: 'light' | 'night'
  className?: string
  id?: string
}

/** Editorial heading: tracked eyebrow, light Cormorant title, engraved divider. */
export function SectionHeading({ eyebrow, title, intro, tone = 'light', className, id }: SectionHeadingProps) {
  const night = tone === 'night'
  return (
    <header className={cn('mx-auto flex max-w-2xl flex-col items-center text-center', className)}>
      {eyebrow && <p className={cn('eyebrow mb-4', night ? 'text-gold-400' : 'text-gold-700')}>{eyebrow}</p>}
      <h2 id={id} className={cn('font-display text-display-xl font-normal', night ? 'text-ivory-50' : 'text-maroon-900')}>
        {title}
      </h2>
      <GoldDivider className={cn('mt-5', night ? 'text-gold-400' : 'text-gold-600')} />
      {intro && <p className={cn('mt-5 max-w-xl text-balance font-display text-display-md font-light italic leading-snug', night ? 'text-ivory-50/85' : 'text-ink-900/80')}>{intro}</p>}
    </header>
  )
}
