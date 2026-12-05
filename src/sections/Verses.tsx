import { motion } from 'framer-motion'
import { Agal, BrassLamp, Conch, FloralCorner, GoldDivider, Kalash, Kolam } from '@/components/ornaments'
import { Photo } from '@/components/ui/Photo'
import { photos } from '@/content/media'
import { kural, kurunthokai, promises } from '@/content/verses'
import { useLang } from '@/hooks/useLang'
import { inView, riseIn, stagger } from '@/theme/motion'
import { Section } from './Section'

const icons = [Kalash, Agal, Conch]

export function Verses() {
  const { lang, t } = useLang()
  return (
    <Section
      id="verses"
      tone="ivory"
      eyebrow={lang === 'ta' ? 'சங்கத் தமிழ்' : 'From Ancient Tamil'}
      title={lang === 'ta' ? 'அன்பின் கவிதை' : 'A Poem of Two Hearts'}
      intro={lang === 'ta' ? 'இரண்டாயிரம் ஆண்டுகள் பழமையான காதல் பாடல்.' : 'A love poem written in Tamil two thousand years ago, as true today as it was then.'}
    >
      {/* the poem, with jasmine photograph */}
      <div className="relative mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_1.4fr]">
        <div className="relative mx-auto aspect-square w-full max-w-sm">
          <Kolam variant="lotus" className="absolute -inset-6 text-gold-600/25" animate={false} />
          <div className="absolute inset-6 overflow-hidden rounded-full ring-2 ring-gold-600 ring-offset-8 ring-offset-ivory-50">
            <Photo photo={photos.jasmine} className="absolute inset-0" />
          </div>
        </div>
        <div className="relative px-6 py-10 text-center md:text-left">
          <FloralCorner corner="tl" className="absolute left-0 top-0 w-20" />
          <FloralCorner corner="br" className="absolute bottom-0 right-0 w-20" />
          <div lang="ta" className="tamil space-y-1 text-[1.15rem] font-semibold leading-relaxed text-vermilion-700 sm:text-[1.35rem]">
            {kurunthokai.tamil.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          <GoldDivider className="my-5 text-gold-600 md:mx-0" animate={false} />
          <div className="space-y-0.5 font-display text-display-md font-light italic leading-snug text-maroon-900">
            {kurunthokai.english.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
          <p className="eyebrow mt-5 text-gold-700">{t(kurunthokai.source)}</p>
        </div>
      </div>

      {/* Thirukkural on married life */}
      <div className="bg-red-silk relative mx-auto mt-20 max-w-4xl overflow-hidden px-6 py-12 text-center text-ivory-50 shadow-panel sm:px-12">
        <div className="absolute inset-3 border border-gold-400/50" />
        <BrassLamp className="relative mx-auto w-12 text-gold-400" />
        <div lang="ta" className="tamil relative mt-5 text-2xl font-semibold leading-relaxed text-gold-400 sm:text-[1.7rem]">
          {kural.tamil.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
        <p className="relative mx-auto mt-4 max-w-xl font-display text-display-md font-light italic leading-snug">{kural.english}</p>
        <p className="eyebrow relative mt-5 text-gold-400">{t(kural.source)}</p>
      </div>

      {/* three promises */}
      <motion.ul className="mx-auto mt-20 grid max-w-5xl gap-12 sm:grid-cols-3" variants={stagger(0.15)} initial="hidden" whileInView="visible" viewport={inView}>
        {promises.map((p, i) => {
          const Icon = icons[i] ?? Kalash
          return (
            <motion.li key={p.title.en} variants={riseIn} className="flex flex-col items-center text-center">
              <span className="grid size-24 place-items-center rounded-full bg-vermilion-700 ring-2 ring-gold-600 ring-offset-4 ring-offset-ivory-50">
                <Icon className="size-12 text-gold-400" />
              </span>
              <h3 className={lang === 'ta' ? 'tamil mt-5 text-2xl font-bold text-vermilion-700' : 'mt-5 font-display text-display-md font-semibold text-vermilion-700'}>{t(p.title)}</h3>
              <p className="mt-2 max-w-xs text-ink-900/85">{t(p.text)}</p>
            </motion.li>
          )
        })}
      </motion.ul>
    </Section>
  )
}
