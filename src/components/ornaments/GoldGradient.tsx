import { colors } from '@/theme/tokens'

interface GoldGradientProps {
  id: string
  direction?: 'horizontal' | 'vertical'
}

/** Antique zari gradient for SVG strokes and fills. Place inside <defs>. */
export function GoldGradient({ id, direction = 'horizontal' }: GoldGradientProps) {
  const v = direction === 'vertical'
  return (
    <linearGradient id={id} x1="0" y1="0" x2={v ? '0' : '1'} y2={v ? '1' : '0'}>
      <stop offset="0%" stopColor={colors.gold700} />
      <stop offset="35%" stopColor={colors.gold600} />
      <stop offset="50%" stopColor={colors.gold400} />
      <stop offset="65%" stopColor={colors.gold600} />
      <stop offset="100%" stopColor={colors.gold700} />
    </linearGradient>
  )
}

/** Hairline that fades out at both ends. Place inside <defs>. */
export function FadeGradient({ id, color = colors.gold600 }: { id: string; color?: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor={color} stopOpacity="0" />
      <stop offset="20%" stopColor={color} stopOpacity="1" />
      <stop offset="80%" stopColor={color} stopOpacity="1" />
      <stop offset="100%" stopColor={color} stopOpacity="0" />
    </linearGradient>
  )
}
