import { motion } from 'framer-motion'
import { Conch, GoldDivider, Kolam, PalaceArch } from '@/components/ornaments'
import type { Person } from '@/content/types'
import { wedding } from '@/content/wedding'
import { useLang } from '@/hooks/useLang'
import { cn } from '@/lib/cn'
import { riseIn, stagger, inView } from '@/theme/motion'
import { Section } from './Section'

const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`

function PersonCard({ person, role, image }: { person: Person; role: string; image: string }) {
  const { t, lang } = useLang()
  return (
    <motion.article variants={riseIn} className="flex flex-col items-center text-center">
      {/* Portrait niche: the couple's illustrated portraits */}
      <PalaceArch className="aspect-[3/4] w-64 sm:w-72 lg:w-80" line="text-gold-400">
        <div className="bg-night absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(230,196,107,0.45),rgba(209,38,43,0.18)_45%,transparent_72%)]" />
        <Kolam variant="lotus" className="absolute left-1/2 top-[38%] w-[85%] -translate-x-1/2 -translate-y-1/2 text-gold-400/25" animate={false} />
        <img
          src={image}
          alt={person.shortName.en}
          loading="lazy"
          decoding="async"
          className="absolute bottom-[3%] left-1/2 h-[86%] w-auto max-w-[92%] -translate-x-1/2 object-contain object-bottom drop-shadow-[0_10px_18px_rgba(46,26,20,0.55)]"
        />
        <div className="absolute inset-x-0 bottom-0 h-[6%] bg-gradient-to-t from-maroon-900/80 to-transparent" />
      </PalaceArch>
      <p className="eyebrow mt-7 text-gold-400">{role}</p>
      <h3 className={cn('mt-2', lang === 'ta' ? 'tamil text-3xl font-bold text-ivory-50' : 'font-script text-script-lg text-gold-400')}>{t(person.name)}</h3>
      <p className="mt-1 font-display text-lg italic text-ivory-50/85">{person.qualifications}</p>
      <GoldDivider className="mt-3 max-w-56 text-gold-400" animate={false} />
      <p className="mt-4 text-ivory-50/90">
        {lang === 'en' && <span className="text-ivory-50/70">{person.relation.en} </span>}
        <strong className="font-semibold text-ivory-50">{t(person.parents)}</strong>
      </p>
      <p className="mt-1 text-base text-ivory-50/75">{t(person.grandparents)}</p>
      <p className="mt-3 text-sm uppercase tracking-[0.24em] text-gold-400">{t(person.nativePlace)}</p>
    </motion.article>
  )
}

export function Couple() {
  const { lang } = useLang()
  return (
    <Section
      id="couple"
      tone="red"
      eyebrow={lang === 'ta' ? 'மணமக்கள்' : 'The Couple'}
      title={lang === 'ta' ? 'மணமகள் & மணமகன்' : 'The Bride & The Groom'}
      intro={wedding.journeyLine[lang]}
    >
      <motion.div
        className="mx-auto grid max-w-5xl items-start gap-10 md:grid-cols-[1fr_auto_1fr]"
        variants={stagger(0.2)}
        initial="hidden"
        whileInView="visible"
        viewport={inView}
      >
        <PersonCard person={wedding.bride} role={lang === 'ta' ? 'மணமகள்' : 'The Bride'} image={asset('images/couple/bride.webp')} />
        <div className="hidden flex-col items-center gap-4 self-center md:flex">
          <span className="h-24 w-px bg-gradient-to-b from-transparent to-gold-400" />
          <Conch className="size-12 text-gold-400" />
          <span className="font-script text-5xl text-gold-400">&amp;</span>
          <span className="h-24 w-px bg-gradient-to-t from-transparent to-gold-400" />
        </div>
        <PersonCard person={wedding.groom} role={lang === 'ta' ? 'மணமகன்' : 'The Groom'} image={asset('images/couple/groom.webp')} />
      </motion.div>
    </Section>
  )
}
