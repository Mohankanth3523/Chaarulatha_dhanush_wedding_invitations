import { motion } from 'framer-motion'
import { BrassLamp, GoldDivider, PalaceArch } from '@/components/ornaments'
import { useLang } from '@/hooks/useLang'
import { inView, riseIn } from '@/theme/motion'
import { Section } from './Section'

const photo = `${import.meta.env.BASE_URL}images/couple/together.webp`

/** The couple together, shown just before the venue. */
export function Together() {
  const { lang } = useLang()
  return (
    <Section
      id="together"
      tone="red"
      garland
      eyebrow={lang === 'ta' ? 'இணைந்து' : 'Together'}
      title={lang === 'ta' ? 'இரு மனம், ஒரு பயணம்' : 'Two Hearts, One Journey'}
    >
      <motion.figure variants={riseIn} initial="hidden" whileInView="visible" viewport={inView} className="flex flex-col items-center">
        <div className="relative">
          <BrassLamp className="absolute -left-20 bottom-0 hidden w-14 text-gold-400 md:block" />
          <BrassLamp className="absolute -right-20 bottom-0 hidden w-14 text-gold-400 md:block" />
          <PalaceArch className="aspect-[3/4] w-[min(84vw,26rem)]" line="text-gold-400">
            <img src={photo} alt={lang === 'ta' ? 'சாரு மற்றும் தனுஷ்' : 'Chaaru and Dhanush'} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover object-top" />
            <div className="absolute inset-x-0 bottom-0 h-[16%] bg-gradient-to-t from-maroon-900/70 to-transparent" />
          </PalaceArch>
        </div>
        <figcaption className="mt-8 text-center">
          <p className="font-script text-script-lg text-gold-400">Chaaru &amp; Dhanush</p>
          <GoldDivider className="mx-auto mt-3 max-w-56 text-gold-400" animate={false} />
        </figcaption>
      </motion.figure>
    </Section>
  )
}
