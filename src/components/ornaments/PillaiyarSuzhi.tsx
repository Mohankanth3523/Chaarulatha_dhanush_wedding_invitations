import { cn } from '@/lib/cn'

/**
 * "உ" (Pillaiyar Suzhi): the auspicious mark traditionally written at the top
 * of Tamil invitations and letters, invoking Lord Ganesha.
 */
export function PillaiyarSuzhi({ className }: { className?: string }) {
  return (
    <span
      lang="ta"
      className={cn('tamil inline-block font-bold leading-none text-gold-700', className)}
      aria-label="Pillaiyar Suzhi, an auspicious mark"
      role="img"
    >
      உ
    </span>
  )
}
