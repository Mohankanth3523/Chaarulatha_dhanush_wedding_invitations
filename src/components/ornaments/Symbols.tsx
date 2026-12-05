import { cn } from '@/lib/cn'

interface SymbolProps {
  className?: string
  label?: string
}

const a11y = (label?: string) => (label ? { role: 'img' as const, 'aria-label': label } : { 'aria-hidden': true as const })

/** Purna Kumbham: the sacred pot with mango leaves and coconut, a symbol of abundance. */
export function Kalash({ className, label }: SymbolProps) {
  return (
    <svg viewBox="0 0 64 64" className={cn('size-10 text-gold-600', className)} {...a11y(label)}>
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 6 C37 9 38 15 32 19 C26 15 27 9 32 6 Z" />
        <path d="M32 19 C24 17 17 19 13 24 M32 19 C40 17 47 19 51 24" />
        <path d="M30 19 C26 22 22 22 19 27 M34 19 C38 22 42 22 45 27" />
        <path d="M24 24 H40 M26 24 V28 M38 24 V28" />
        <path d="M26 28 C14 32 12 48 22 54 H42 C52 48 50 32 38 28 Z" />
        <path d="M17 40 H47 M18 45 H46" opacity="0.6" />
        <path d="M22 54 L20 58 H44 L42 54" />
        <circle cx="32" cy="42.5" r="2" />
      </g>
    </svg>
  )
}

/** Shankha (conch), sounded at auspicious beginnings. */
export function Conch({ className, label }: SymbolProps) {
  return (
    <svg viewBox="0 0 64 64" className={cn('size-10 text-gold-600', className)} {...a11y(label)}>
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 40 C10 28 20 12 34 10 C46 9 54 18 52 28 C50 40 38 50 26 52 L18 56 L20 48 C16 46 15 43 14 40 Z" />
        <path d="M24 44 C22 32 30 20 42 20" opacity="0.7" />
        <path d="M30 46 C30 36 36 28 46 27" opacity="0.5" />
        <path d="M34 10 C36 14 40 16 46 15" opacity="0.7" />
      </g>
    </svg>
  )
}

/** Agal: the small clay oil lamp. */
export function Agal({ className, label }: SymbolProps) {
  return (
    <svg viewBox="0 0 64 64" className={cn('size-10 text-gold-600', className)} {...a11y(label)}>
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 38 C14 50 50 50 56 38 C46 42 18 42 8 38 Z" />
        <path d="M8 38 C20 34 44 34 56 38" opacity="0.6" />
        <path d="M44 37 L54 32" />
        <path d="M54 31 C58 26 57 20 54 14 C51 20 50 26 54 31 Z" />
        <path d="M24 50 H40 L38 54 H26 Z" />
      </g>
    </svg>
  )
}
