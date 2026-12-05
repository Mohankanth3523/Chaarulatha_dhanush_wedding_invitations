import { contrastRatio, wcagLevel } from '@/lib/contrast'
import { cn } from '@/lib/cn'
import { colors, palette, type SwatchInfo } from '@/theme/tokens'
import { PreviewSection } from './PreviewSection'

function Swatch({ s, large = false }: { s: SwatchInfo; large?: boolean }) {
  const fg = s.textOn === 'light' ? colors.ivory50 : colors.ink900
  const ratio = contrastRatio(s.hex, fg)
  return (
    <figure className="bg-ivory-50 p-2 shadow-soft ring-1 ring-champagne-200">
      <div className={cn('flex items-end p-4', s.tailwind, large ? 'h-44' : 'h-28')} style={{ color: fg }}>
        <span className="font-display text-4xl font-light italic leading-none">Aa</span>
        <span className="ml-auto font-display text-xs font-semibold uppercase tracking-[0.2em]">
          {ratio.toFixed(1)}:1 · {wcagLevel(ratio)}
        </span>
      </div>
      <figcaption className="px-2 pb-2 pt-4">
        <p className="font-display text-lg font-semibold text-maroon-900">{s.token}</p>
        <p className="font-mono text-xs uppercase tracking-wider text-ink-900/60">{s.hex}</p>
        <p className="mt-1 text-sm text-ink-900/80">{s.role}</p>
      </figcaption>
    </figure>
  )
}

const pairs: Array<{ fg: keyof typeof colors; bg: keyof typeof colors; use: string }> = [
  { fg: 'ink900', bg: 'ivory50', use: 'Body text on ivory' },
  { fg: 'maroon900', bg: 'ivory50', use: 'Headings on ivory' },
  { fg: 'gold700', bg: 'ivory50', use: 'Small gold labels on ivory' },
  { fg: 'ivory50', bg: 'maroon900', use: 'Text on maroon' },
  { fg: 'gold400', bg: 'maroon900', use: 'Gold on maroon' },
  { fg: 'ink900', bg: 'ivory100', use: 'Body text on pearl' },
]

export function ColoursSection() {
  return (
    <PreviewSection
      id="colours"
      number={1}
      title="Ivory, Zari & Emerald"
      intro="The colours of the printed card: vermilion and saffron lead, antique gold for lettering and ornament, deep maroon for night, ivory for selected reading sections, and banana-leaf green only in foliage."
    >
      <h3 className="eyebrow mb-6 text-gold-700">Primary</h3>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {palette.primary.map((s) => (
          <Swatch key={s.token} s={s} large />
        ))}
      </div>
      <h3 className="eyebrow mb-6 mt-14 text-gold-700">Supporting</h3>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {palette.secondary.map((s) => (
          <Swatch key={s.token} s={s} />
        ))}
      </div>
      <h3 className="eyebrow mb-6 mt-16 text-gold-700">Approved text pairings · WCAG contrast</h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pairs.map((p) => {
          const r = contrastRatio(colors[p.fg], colors[p.bg])
          return (
            <div
              key={p.use}
              className="flex min-h-24 items-center justify-between gap-4 px-6 py-5 ring-1 ring-champagne-200"
              style={{ background: colors[p.bg], color: colors[p.fg] }}
            >
              <div>
                <p className="font-display text-xl font-semibold">{p.use}</p>
                <p className="text-sm">The auspicious moment</p>
              </div>
              <p className="shrink-0 text-right font-display font-semibold">
                {r.toFixed(1)}:1
                <br />
                <span className="text-xs uppercase tracking-[0.2em]">{wcagLevel(r)}</span>
              </p>
            </div>
          )
        })}
      </div>
    </PreviewSection>
  )
}
