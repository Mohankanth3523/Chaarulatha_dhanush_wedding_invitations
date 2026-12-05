import type { ReactNode } from 'react'
import { Reveal } from '@/components/layout/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { cn } from '@/lib/cn'
import { sectionReveal } from '@/theme/motion'

interface PreviewSectionProps {
  id: string
  number: number
  title: string
  intro?: ReactNode
  tone?: 'ivory' | 'pearl' | 'night'
  children: ReactNode
}

const surfaces = {
  ivory: 'bg-silk text-ink-900',
  pearl: 'bg-pearl text-ink-900',
  night: 'bg-night text-ivory-50',
} as const

export function PreviewSection({ id, number, title, intro, tone = 'ivory', children }: PreviewSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('scroll-mt-16 px-5 py-24 sm:px-8 md:py-32', surfaces[tone])}>
      <Reveal variants={sectionReveal} className="mx-auto max-w-6xl">
        <SectionHeading
          id={`${id}-title`}
          eyebrow={`${String(number).padStart(2, '0')} · Design System`}
          title={title}
          intro={intro}
          tone={tone === 'night' ? 'night' : 'light'}
        />
        <div className="mt-16">{children}</div>
      </Reveal>
    </section>
  )
}
