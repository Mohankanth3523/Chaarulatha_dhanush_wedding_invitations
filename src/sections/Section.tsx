import type { ReactNode } from 'react'
import { JasmineGarland } from '@/components/ornaments'
import { Reveal } from '@/components/layout/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { cn } from '@/lib/cn'
import { sectionReveal } from '@/theme/motion'

interface SectionProps {
  id: string
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  tone?: 'ivory' | 'pearl' | 'night' | 'red' | 'bright'
  /** Hang a jasmine and mango-leaf thoranam across the top. */
  garland?: boolean
  className?: string
  children: ReactNode
  lang?: string
}

const surfaces = {
  ivory: 'bg-ivory-butta text-ink-900',
  pearl: 'bg-pearl text-ink-900',
  night: 'bg-night text-ivory-50',
  red: 'bg-red-silk text-ivory-50',
  bright: 'bg-red-silk [background-color:var(--color-vermilion-500)] text-ivory-50',
} as const

export function Section({ id, eyebrow, title, intro, tone = 'ivory', className, children, lang, garland = false }: SectionProps) {
  const dark = tone === 'night' || tone === 'red' || tone === 'bright'
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('relative scroll-mt-16 px-5 py-24 sm:px-8 md:py-32', garland && 'pt-36 md:pt-40', surfaces[tone], className)} lang={lang}>
      {garland && <JasmineGarland className="absolute inset-x-0 top-0 z-10" />}
      <Reveal variants={sectionReveal} className="relative mx-auto max-w-6xl">
        <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} intro={intro} tone={dark ? 'night' : 'light'} />
        <div className="mt-14 md:mt-16">{children}</div>
      </Reveal>
    </section>
  )
}
