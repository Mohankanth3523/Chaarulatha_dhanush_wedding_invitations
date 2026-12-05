import { motion, useReducedMotion } from 'framer-motion'
import { BrassLamp, EngravedFrame, GoldDivider, Gopuram, Kolam, MonogramWreath, ZariBorder, type ZariVariant } from '@/components/ornaments'
import { wedding } from '@/content/wedding'
import { float } from '@/theme/motion'
import { PreviewSection } from './PreviewSection'

export function DividersSection() {
  return (
    <PreviewSection id="dividers" number={4} title="Engraved Dividers" tone="pearl" intro="Hairlines that fade at the ends, with a single fine motif. The scrolls draw themselves in as you arrive.">
      <div className="grid gap-6 md:grid-cols-3">
        {(
          [
            ['diamond', 'Diamond · between heading and text'],
            ['lamp', 'Agal lamp · above event details'],
            ['lotus', 'Lotus · names and blessings'],
          ] as const
        ).map(([v, label]) => (
          <figure key={v} className="flex flex-col items-center gap-5 bg-ivory-50 px-6 py-12 shadow-soft ring-1 ring-champagne-200">
            <GoldDivider variant={v} />
            <figcaption className="text-center text-sm text-ink-900/75">{label}</figcaption>
          </figure>
        ))}
      </div>
      <div className="bg-night mt-8 flex flex-col items-center gap-5 px-6 py-14">
        <GoldDivider variant="diamond" className="text-gold-400" />
        <p className="font-display text-display-lg font-light italic text-ivory-50">With blessings</p>
        <GoldDivider variant="lamp" className="text-gold-400" />
      </div>
    </PreviewSection>
  )
}

export function KolamSection() {
  return (
    <PreviewSection id="kolam" number={5} title="Kolam" tone="night" intro="The dawn floor-art of a Tamil home, engraved in gold hairline and traced as if drawn by hand.">
      <div className="grid gap-8 sm:grid-cols-2">
        <figure className="flex flex-col items-center border border-gold-400/25 p-10">
          <Kolam variant="lotus" className="max-w-60 text-gold-400" label="Lotus kolam" />
          <figcaption className="eyebrow mt-6 text-gold-400">Lotus · section openers</figcaption>
        </figure>
        <figure className="flex flex-col items-center border border-gold-400/25 p-10">
          <Kolam variant="star" className="max-w-60 text-gold-400" label="Star kolam" />
          <figcaption className="eyebrow mt-6 text-gold-400">Star · countdown backdrop</figcaption>
        </figure>
      </div>
      <figure className="mt-8 border border-gold-400/25 px-6 py-8">
        <Kolam variant="chain" className="text-gold-400" />
        <figcaption className="eyebrow mt-5 text-center text-gold-400">Interlaced chain · thresholds</figcaption>
      </figure>
    </PreviewSection>
  )
}

const borders: Array<{ v: ZariVariant; label: string }> = [
  { v: 'zari', label: 'Kanjeevaram zari stripe' },
  { v: 'temple', label: 'Temple (gopuram) border, as woven on silk sarees' },
  { v: 'mango', label: 'Mango (paisley) chain' },
  { v: 'rudraksha', label: 'Rudraksha bead string' },
]

export function BordersSection() {
  return (
    <PreviewSection id="borders" number={6} title="Zari Borders" intro="Woven-silk border bands in gold hairline. They tile seamlessly across any screen width.">
      <div className="space-y-6">
        {borders.map(({ v, label }) => (
          <figure key={v} className="bg-ivory-50 px-6 pb-4 pt-6 shadow-soft ring-1 ring-champagne-200">
            <ZariBorder variant={v} />
            <figcaption className="mt-3 text-sm text-ink-900/75">{label}</figcaption>
          </figure>
        ))}
      </div>
      <figure className="mt-12 flex flex-col items-center">
        <Gopuram className="w-52" label="Temple gopuram engraving" />
        <figcaption className="eyebrow mt-5 text-gold-700">Gopuram engraving · hero centrepiece</figcaption>
      </figure>
    </PreviewSection>
  )
}

export function LampSection() {
  const reduce = useReducedMotion()
  return (
    <PreviewSection id="lamp" number={7} title="The Kuthuvilakku" tone="night" intro="The brass oil lamp, engraved in gold line with five small flames that glow and breathe softly. With reduced motion they stay still.">
      <div className="flex flex-wrap items-end justify-center gap-12 md:gap-24">
        <figure className="flex flex-col items-center">
          <BrassLamp className="w-14 text-gold-400" />
          <figcaption className="eyebrow mt-4 text-gold-400">Small</figcaption>
        </figure>
        <figure className="flex flex-col items-center">
          <motion.div variants={float(3, 8)} initial="rest" animate={reduce ? 'rest' : 'float'}>
            <BrassLamp className="w-32 text-gold-400 md:w-40" label="Lit kuthuvilakku lamp" />
          </motion.div>
          <figcaption className="eyebrow mt-4 text-gold-400">Large · countdown</figcaption>
        </figure>
        <figure className="flex flex-col items-center">
          <BrassLamp className="w-20 text-gold-400" lit={false} />
          <figcaption className="eyebrow mt-4 text-gold-400">Unlit · before opening</figcaption>
        </figure>
      </div>
    </PreviewSection>
  )
}

export function FramesSection() {
  return (
    <PreviewSection
      id="frames"
      number={8}
      title="Engraved Frames"
      tone="pearl"
      intro="Like the border of a letterpress card: a double hairline, scrolled corners and a fine temple arch."
    >
      <div className="grid gap-10 lg:grid-cols-2">
        <EngravedFrame tone="ivory">
          <div className="flex flex-col items-center text-center">
            <MonogramWreath className="w-28" />
            <p className="eyebrow mt-5 text-gold-700">The Celebrations</p>
            <p className="mt-3 font-display text-display-lg font-light text-maroon-900">{wedding.events[0].title.en}</p>
            <GoldDivider variant="lamp" className="mt-3" />
            <p className="mt-4">{wedding.events[0].dateLabel.en}</p>
            <p className="font-display text-lg italic text-ink-900/80">{wedding.events[0].timeLabel.en}</p>
          </div>
        </EngravedFrame>
        <EngravedFrame tone="night">
          <div className="flex flex-col items-center text-center">
            <Kolam variant="lotus" className="w-24 text-gold-400" animate={false} />
            <p className="eyebrow mt-5 text-gold-400">The Auspicious Morning</p>
            <p className="mt-3 font-display text-display-lg font-light">{wedding.events[1].title.en}</p>
            <GoldDivider className="mt-3 text-gold-400" />
            <p className="mt-4">{wedding.events[1].dateLabel.en}</p>
            <p className="font-display text-lg italic text-ivory-50/85">{wedding.events[1].timeLabel.en}</p>
          </div>
        </EngravedFrame>
      </div>
    </PreviewSection>
  )
}
