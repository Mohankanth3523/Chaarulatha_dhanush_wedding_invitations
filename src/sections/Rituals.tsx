import { motion } from 'framer-motion'
import { PalaceArch } from '@/components/ornaments'
import { Photo } from '@/components/ui/Photo'
import { rituals } from '@/content/rituals'
import { useLang } from '@/hooks/useLang'
import { inView, riseIn, stagger } from '@/theme/motion'
import { Section } from './Section'

const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI']

export function Rituals() {
  const { lang, t } = useLang()
  return (
    <Section
      id="rituals"
      tone="red"
      eyebrow={lang === 'ta' ? 'சடங்குகள்' : 'Sacred Traditions'}
      title={lang === 'ta' ? 'திருமணச் சடங்குகள்' : 'The Wedding Rituals'}
      intro={lang === 'ta' ? 'காலம் காலமாகத் தொடரும் நம் மரபுகள்.' : 'Time-honoured Tamil traditions that will grace the wedding morning.'}
    >
      <motion.ol className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3" variants={stagger(0.12)} initial="hidden" whileInView="visible" viewport={inView}>
        {rituals.map((r, i) => (
          <motion.li key={r.title.en} variants={riseIn} className="flex flex-col items-center text-center">
            <PalaceArch className="aspect-[4/5] w-full max-w-64" line="text-gold-400">
              <Photo photo={r.photo} className="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/70 via-transparent to-transparent" />
              <span className="absolute inset-x-0 bottom-4 font-display text-base tracking-[0.3em] text-gold-400">{numerals[i]}</span>
            </PalaceArch>
            <h3 className={lang === 'ta' ? 'tamil mt-6 text-2xl font-semibold text-gold-400' : 'mt-6 font-display text-display-md font-normal text-gold-400'}>{t(r.title)}</h3>
            <span className="mt-3 h-px w-12 bg-gold-400/70" />
            <p className="mt-4 max-w-xs text-lg leading-relaxed text-ivory-50/90">{t(r.text)}</p>
          </motion.li>
        ))}
      </motion.ol>
      <p className="mt-10 text-center text-base italic text-ivory-50/70">
        {lang === 'ta' ? 'குடும்ப வழக்கப்படி சடங்குகள் மாறுபடலாம்.' : 'Customs may vary with family tradition.'}
      </p>
    </Section>
  )
}
