import { AnimatePresence, motion } from 'framer-motion'
import { EngravedFrame, FloralCorner, GoldDivider, Kalash } from '@/components/ornaments'
import { wedding } from '@/content/wedding'
import { useLang } from '@/hooks/useLang'
import { duration, ease } from '@/theme/motion'
import { Section } from './Section'

const swap = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: duration.reveal, ease: ease.temple } },
  exit: { opacity: 0, y: -8, transition: { duration: duration.quick } },
}

function English() {
  const { bride, groom } = wedding
  return (
    <div className="text-center">
      <p className="font-display text-2xl font-light italic text-vermilion-500 md:text-3xl">{wedding.journeyLine.en}</p>
      <p className="mx-auto mt-4 max-w-lg text-ink-900/80">{wedding.welcome.en}</p>
      <p className="mt-8 font-script text-script-xl text-zari">{bride.name.en}</p>
      <p className="font-display text-lg italic text-ink-900/80">{bride.qualifications}</p>
      <p className="mt-1 text-ink-900/85">Daughter of <strong className="font-semibold text-maroon-900">{bride.parents.en}</strong></p>
      <p className="text-base text-ink-900/70">Granddaughter of {bride.grandparents.en}</p>
      <div className="my-6 flex items-center justify-center gap-4">
        <span className="hairline w-16" />
        <span className="font-display text-2xl font-light italic text-gold-700">with</span>
        <span className="hairline w-16" />
      </div>
      <p className="font-script text-script-xl text-zari">{groom.name.en}</p>
      <p className="font-display text-lg italic text-ink-900/80">{groom.qualifications}</p>
      <p className="mt-1 text-ink-900/85">Son of <strong className="font-semibold text-maroon-900">{groom.parents.en}</strong></p>
      <p className="text-base text-ink-900/70">Grandson of {groom.grandparents.en}</p>
      <p className="mt-8 font-display text-2xl font-light italic text-vermilion-700 md:text-3xl">{wedding.newBeginnings.en}</p>
    </div>
  )
}

function Tamil() {
  const t = wedding.tamilInvitation
  return (
    <div lang="ta" className="tamil text-center">
      <p className="text-2xl font-bold text-vermilion-500 md:text-3xl">{wedding.title.ta}</p>
      <p className="mt-5 text-left font-semibold text-maroon-900 sm:text-center">{t.salutation}</p>
      <p className="mx-auto mt-2 max-w-2xl text-ink-900/90">{t.muhurthamLine}</p>
      <GoldDivider className="mx-auto mt-6" />
      <div className="mt-6 grid gap-8 sm:grid-cols-2">
        {[t.brideBlock, t.groomBlock].map((block, i) => (
          <div key={i} className="text-base leading-8 text-ink-900/90 md:text-base">
            {block.map((line, j) => (
              <p key={j} className={j === block.length - 2 ? `mt-2 text-2xl font-bold ${i === 0 ? 'text-vermilion-500' : 'text-vermilion-700'}` : undefined}>
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>
      <GoldDivider variant="lamp" className="mx-auto mt-6" />
      <p className="mx-auto mt-4 max-w-2xl text-ink-900/90">{t.closing}</p>
    </div>
  )
}

export function Invitation() {
  const { lang } = useLang()
  return (
    <Section
      id="invitation"
      eyebrow={lang === 'ta' ? 'அழைப்பு' : 'The Invitation'}
      title={lang === 'ta' ? 'அன்புடன் அழைக்கிறோம்' : 'With Joy, We Invite You'}
      tone="ivory"
      garland
    >
      <div className="relative mx-auto max-w-4xl">
        <FloralCorner corner="tl" className="absolute -left-3 -top-3 z-10 w-20 sm:-left-6 sm:-top-6 sm:w-32" />
        <FloralCorner corner="tr" className="absolute -right-3 -top-3 z-10 w-20 sm:-right-6 sm:-top-6 sm:w-32" />
        <FloralCorner corner="bl" className="absolute -bottom-3 -left-3 z-10 w-20 sm:-bottom-6 sm:-left-6 sm:w-32" />
        <FloralCorner corner="br" className="absolute -bottom-3 -right-3 z-10 w-20 sm:-bottom-6 sm:-right-6 sm:w-32" />
        <EngravedFrame tone="ivory">
          <div className="mb-6 flex justify-center">
            <Kalash className="size-12 text-gold-600" label="Purna Kumbham, a symbol of auspicious beginnings" />
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={lang} {...swap}>
              {lang === 'en' ? <English /> : <Tamil />}
            </motion.div>
          </AnimatePresence>
        </EngravedFrame>
      </div>
    </Section>
  )
}
