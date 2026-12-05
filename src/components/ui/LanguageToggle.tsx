import { motion } from 'framer-motion'
import type { Lang } from '@/content/types'
import { cn } from '@/lib/cn'
import { duration, ease } from '@/theme/motion'

interface LanguageToggleProps {
  value: Lang
  onChange: (lang: Lang) => void
  className?: string
}

const options: Array<{ value: Lang; label: string; lang: string }> = [
  { value: 'en', label: 'English', lang: 'en' },
  { value: 'ta', label: 'தமிழ்', lang: 'ta' },
]

/** English / Tamil switch with a sliding maroon marker. */
export function LanguageToggle({ value, onChange, className }: LanguageToggleProps) {
  return (
    <div role="radiogroup" aria-label="Language" className={cn('inline-flex border border-gold-600/60 p-1', className)}>
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            lang={o.lang}
            onClick={() => onChange(o.value)}
            className={cn(
              'relative min-h-11 min-w-20 cursor-pointer px-3 sm:min-w-28 sm:px-5 transition-colors duration-500',
              o.value === 'ta' ? 'tamil text-sm font-semibold sm:text-base' : 'font-display text-xs font-semibold uppercase tracking-[0.18em] sm:text-sm sm:tracking-[0.24em]',
              active ? 'text-ivory-50' : 'text-gold-700 hover:text-maroon-900',
            )}
          >
            {active && (
              <motion.span
                layoutId="lang-marker"
                className="absolute inset-0 bg-maroon-900"
                transition={{ duration: duration.quick, ease: ease.temple }}
              />
            )}
            <span className="relative">{o.label}</span>
          </button>
        )
      })}
    </div>
  )
}
