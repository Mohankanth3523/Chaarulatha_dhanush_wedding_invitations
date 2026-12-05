import { cn } from '@/lib/cn'
import { useSvgId } from './useSvgId'

export type ZariVariant = 'zari' | 'temple' | 'mango' | 'rudraksha'

interface ZariBorderProps {
  variant: ZariVariant
  className?: string
  flip?: boolean
}

const tile: Record<ZariVariant, { w: number; h: number }> = {
  zari: { w: 16, h: 28 },
  temple: { w: 28, h: 30 },
  mango: { w: 44, h: 30 },
  rudraksha: { w: 14, h: 14 },
}

/** Tile contents, drawn in currentColor hairlines like woven zari. */
function Tile({ variant }: { variant: ZariVariant }) {
  switch (variant) {
    case 'zari':
      // Kanjeevaram stripe: thick and thin threads around a row of tiny diamonds
      return (
        <g fill="none" stroke="currentColor">
          <path d="M0 2 H16" strokeWidth="1.4" />
          <path d="M0 5.5 H16" strokeWidth="0.5" />
          <path d="M8 9.5 L12 14 L8 18.5 L4 14 Z" strokeWidth="0.7" />
          <circle cx="0" cy="14" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="16" cy="14" r="0.9" fill="currentColor" stroke="none" />
          <path d="M0 22.5 H16" strokeWidth="0.5" />
          <path d="M0 26 H16" strokeWidth="1.4" />
        </g>
      )
    case 'temple':
      // Temple (gopuram) border woven on silk sarees, in outline
      return (
        <g fill="none" stroke="currentColor" strokeLinejoin="round">
          <path d="M0 1 H28 M0 29 H28" strokeWidth="0.6" />
          <path d="M3 25 V21 H7 V17 H10 V13 H12 V8 L14 4 L16 8 V13 H18 V17 H21 V21 H25 V25 Z" strokeWidth="0.8" />
          <path d="M12.5 25 V20 A1.5 1.5 0 0 1 15.5 20 V25" strokeWidth="0.6" />
          <path d="M0 25.6 H28" strokeWidth="0.6" />
        </g>
      )
    case 'mango':
      // Mango (paisley) motif chain, in outline
      return (
        <g fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M0 1 H44 M0 29 H44" strokeWidth="0.6" />
          <path d="M13 23 C6 22 5 13 11 9 C17 5 26 8 26 15 C26 21 21 25 16 24 C20 22 21 18 19 15 C17 13 13 14 13 17 C13 19 14.5 21 13 23 Z" strokeWidth="0.8" />
          <path d="M26.5 8.5 C29.5 6.5 32 8 31.5 11" strokeWidth="0.6" />
          <circle cx="37" cy="15" r="1.3" fill="currentColor" stroke="none" />
          <circle cx="37" cy="9" r="0.7" fill="currentColor" stroke="none" />
          <circle cx="37" cy="21" r="0.7" fill="currentColor" stroke="none" />
        </g>
      )
    case 'rudraksha':
      return (
        <g fill="none" stroke="currentColor">
          <path d="M0 7 H14" strokeWidth="0.5" />
          <circle cx="7" cy="7" r="3" strokeWidth="0.8" />
          <circle cx="7" cy="7" r="0.9" fill="currentColor" stroke="none" />
        </g>
      )
  }
}

/** Seamless woven band that stretches to any width. */
export function ZariBorder({ variant, className, flip = false }: ZariBorderProps) {
  const pid = useSvgId(`zari-${variant}`)
  const { w, h } = tile[variant]
  return (
    <svg
      className={cn('block w-full text-gold-600', className)}
      style={{ height: h, transform: flip ? 'scaleY(-1)' : undefined }}
      aria-hidden="true"
    >
      <defs>
        <pattern id={pid} width={w} height={h} patternUnits="userSpaceOnUse">
          <Tile variant={variant} />
        </pattern>
      </defs>
      <rect width="100%" height={h} fill={`url(#${pid})`} />
    </svg>
  )
}
