import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { pressable } from '@/theme/motion'

type Variant = 'primary' | 'outline' | 'night' | 'link'
type Size = 'md' | 'lg'

interface GoldButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode
  variant?: Variant
  size?: Size
  icon?: ReactNode
}

const variants: Record<Variant, string> = {
  // Emerald with ivory lettering and a hairline gold inner border
  primary:
    'bg-maroon-900 text-ivory-50 ring-1 ring-inset ring-gold-400/40 hover:bg-vermilion-700 disabled:bg-maroon-900/50',
  // Gold hairline outline on ivory
  outline:
    'border border-gold-700/70 text-gold-700 hover:border-gold-700 hover:bg-gold-700 hover:text-ivory-50 disabled:border-gold-700/30 disabled:text-gold-700/50',
  // Light gold outline on red and maroon sections
  night:
    'border border-gold-400/70 text-gold-400 hover:bg-gold-400 hover:text-maroon-900 disabled:text-gold-400/50',
  link: 'text-gold-700 underline decoration-gold-600/50 underline-offset-[6px] hover:decoration-gold-700',
}

const sizes: Record<Size, string> = {
  md: 'min-h-11 px-7 text-[0.78rem]',
  lg: 'min-h-13 px-10 text-[0.82rem]',
}

/** Understated, square-shouldered button with tracked capitals. Minimum 44px tall. */
export function GoldButton({ children, variant = 'primary', size = 'md', icon, className, type = 'button', ...rest }: GoldButtonProps) {
  return (
    <motion.button
      type={type}
      {...pressable}
      className={cn(
        'relative inline-flex cursor-pointer items-center justify-center gap-3 rounded-[1px] font-display font-semibold uppercase tracking-[0.28em] transition-colors duration-500 ease-temple disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        variant === 'link' && 'min-h-11 px-0',
        className,
      )}
      {...rest}
    >
      {icon && <span className="inline-flex size-4 items-center justify-center" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </motion.button>
  )
}
