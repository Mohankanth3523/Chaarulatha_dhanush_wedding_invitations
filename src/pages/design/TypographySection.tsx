import { wedding } from '@/content/wedding'
import { PreviewSection } from './PreviewSection'

const fonts = [
  { name: 'Great Vibes', role: 'The couple’s names only, in zari gold', cls: 'font-script text-script-xl text-zari', sample: 'Chaaru & Dhanush', weights: '400' },
  { name: 'Cormorant Garamond', role: 'Headings, dates, tracked capitals', cls: 'font-display text-display-xl font-light text-maroon-900', sample: 'The Auspicious Morning', weights: '300 · 400 · 500 · 600 · 700 · italic' },
  { name: 'Lora', role: 'Body text, 17px, line-height 1.7', cls: 'font-body text-lg text-ink-900', sample: wedding.welcome.en, weights: '400 · 500 · 600 · italic' },
  { name: 'Noto Serif Tamil', role: 'Tamil invitation text and names', cls: 'tamil text-2xl font-semibold text-maroon-900', sample: `${wedding.title.ta}`, weights: '400 · 600 · 700', lang: 'ta' },
] as const

const scale = [
  { token: 'text-names', cls: 'font-script text-names text-zari', label: 'Chaaru' },
  { token: 'text-display-xl', cls: 'font-display text-display-xl font-light text-maroon-900', label: 'The Wedding Celebrations' },
  { token: 'text-display-lg', cls: 'font-display text-display-lg font-normal text-maroon-900', label: 'Reception · 31 January' },
  { token: 'text-display-md', cls: 'font-display text-display-md italic font-light', label: 'Sree Varaaham Marriage Hall' },
  { token: 'tracked caps', cls: 'font-display text-lg font-semibold uppercase tracking-[0.36em] text-maroon-900', label: 'Monday · 1 February 2027' },
  { token: 'eyebrow', cls: 'eyebrow text-gold-700', label: 'Celebrating Love & Happiness' },
  { token: 'body', cls: 'font-body', label: 'Your presence and blessings will make this celebration even more special.' },
] as const

export function TypographySection() {
  return (
    <PreviewSection
      id="typography"
      number={2}
      title="Typography"
      tone="pearl"
      intro="Set like fine stationery: light Cormorant headings, generous tracking on capitals, and the script reserved for the couple’s names."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {fonts.map((f) => (
          <article key={f.name} className="bg-ivory-50 p-7 shadow-soft ring-1 ring-champagne-200 md:p-9">
            <p className="eyebrow text-gold-700">{f.name}</p>
            <p className="mt-1 text-sm text-ink-900/70">{f.role} · {f.weights}</p>
            <p className={`mt-6 ${f.cls}`} lang={'lang' in f ? f.lang : undefined}>
              {f.sample}
            </p>
          </article>
        ))}
      </div>

      <h3 className="eyebrow mb-6 mt-16 text-center text-gold-700">Type scale</h3>
      <dl className="divide-y divide-champagne-200 bg-ivory-50 ring-1 ring-champagne-200">
        {scale.map((s) => (
          <div key={s.token} className="grid items-baseline gap-2 px-6 py-6 md:grid-cols-[12rem_1fr] md:px-9">
            <dt className="font-mono text-xs uppercase tracking-wider text-ink-900/55">{s.token}</dt>
            <dd className={s.cls}>{s.label}</dd>
          </div>
        ))}
      </dl>

      <h3 className="eyebrow mb-6 mt-16 text-center text-gold-700">Pairings</h3>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="bg-ivory-50 p-9 text-center shadow-soft ring-1 ring-champagne-200">
          <p className="eyebrow text-gold-700">The Bride</p>
          <p className="mt-3 font-script text-script-lg text-zari">{wedding.bride.name.en}</p>
          <p className="mt-1 font-display text-lg italic">{wedding.bride.qualifications}</p>
          <p className="mt-3 text-sm text-ink-900/80">{wedding.bride.relation.en} {wedding.bride.parents.en}</p>
        </div>
        <div className="bg-night p-9 text-center text-ivory-50 shadow-soft">
          <p className="eyebrow text-gold-400">Muhurtham</p>
          <p className="mt-3 font-display text-display-lg font-light">6:00 – 7:30 AM</p>
          <p className="font-display text-lg italic text-ivory-50/85">{wedding.events[1].dateLabel.en}</p>
          <p lang="ta" className="tamil mt-2 text-sm text-gold-400">{wedding.events[1].note?.ta} · {wedding.events[1].dateLabel.ta}</p>
        </div>
        <div className="bg-ivory-50 p-9 text-center shadow-soft ring-1 ring-champagne-200">
          <p lang="ta" className="tamil text-sm font-semibold text-gold-700">மணமகன்</p>
          <p lang="ta" className="tamil mt-3 text-2xl font-bold text-maroon-900">{wedding.groom.name.ta}</p>
          <p className="mt-1 font-display text-lg italic">{wedding.groom.qualifications}</p>
          <p lang="ta" className="tamil mt-3 text-sm text-ink-900/80">{wedding.groom.parents.ta}</p>
        </div>
      </div>
    </PreviewSection>
  )
}
