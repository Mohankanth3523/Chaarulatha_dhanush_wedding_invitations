import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type FrameTone = 'ivory' | 'pearl' | 'night'

interface EngravedFrameProps {
  children: ReactNode
  tone?: FrameTone
  className?: string
  /** Fine cusped temple arch across the top. */
  arch?: boolean
}

function Corner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn('pointer-events-none absolute size-10 md:size-12', className)} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round">
        <path d="M4 44 V16 C4 9 9 4 16 4 H44" />
        <path d="M10 44 V20 C10 14 14 10 20 10 H44" opacity="0.5" />
        <path d="M16 16 C22 10 30 12 30 18 C30 23 24 24 22 20 C20.5 17 24 15.5 25.5 17.5" />
        <path d="M16 16 C10 22 12 30 18 30 C23 30 24 24 20 22" />
      </g>
      <circle cx="4" cy="44" r="1.2" fill="currentColor" />
      <circle cx="44" cy="4" r="1.2" fill="currentColor" />
    </svg>
  )
}

function Arch() {
  return (
    <svg
      viewBox="0 0 400 48"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-[12%] top-5 h-8 w-[76%] md:top-6 md:h-10"
      aria-hidden="true"
    >
      <path
        d="M0 46 C30 46 40 36 60 36 C70 24 90 24 100 30 C115 16 140 12 160 20 C175 6 225 6 240 20 C260 12 285 16 300 30 C310 24 330 24 340 36 C360 36 370 46 400 46"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

const tones: Record<FrameTone, { surface: string; border: string; ornament: string; text: string }> = {
  ivory: { surface: 'bg-silk', border: 'border-gold-600/60', ornament: 'text-gold-600', text: 'text-ink-900' },
  pearl: { surface: 'bg-pearl', border: 'border-gold-600/60', ornament: 'text-gold-600', text: 'text-ink-900' },
  night: { surface: 'bg-night', border: 'border-gold-400/50', ornament: 'text-gold-400', text: 'text-ivory-50' },
}

/** Engraved stationery frame: double hairline border, scrolled corners, optional temple arch. */
export function EngravedFrame({ children, tone = 'ivory', className, arch = true }: EngravedFrameProps) {
  const t = tones[tone]
  return (
    <div className={cn('relative flex flex-col p-2 shadow-panel md:p-3', t.surface, t.text, className)}>
      <div className={cn('relative flex-1 border px-6 pb-12 pt-16 sm:px-10 md:px-16 md:pt-20', t.border)}>
        <div className={cn('pointer-events-none absolute inset-1.5 border opacity-50', t.border)} aria-hidden="true" />
        <Corner className={cn('left-1 top-1', t.ornament)} />
        <Corner className={cn('right-1 top-1 rotate-90', t.ornament)} />
        <Corner className={cn('bottom-1 left-1 -rotate-90', t.ornament)} />
        <Corner className={cn('bottom-1 right-1 rotate-180', t.ornament)} />
        {arch && (
          <div className={t.ornament}>
            <Arch />
          </div>
        )}
        <div className="relative">{children}</div>
      </div>
    </div>
  )
}
