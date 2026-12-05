import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { EngravedFrame, GoldDivider, PillaiyarSuzhi } from '@/components/ornaments'
import { LanguageToggle } from '@/components/ui/LanguageToggle'
import type { Lang } from '@/content/types'
import { wedding } from '@/content/wedding'
import { duration, ease } from '@/theme/motion'
import { PreviewSection } from './PreviewSection'

const swap = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: duration.reveal, ease: ease.temple } },
  exit: { opacity: 0, y: -8, transition: { duration: duration.quick } },
}

function English() {
  const { bride, groom, events, venue } = wedding
  return (
    <div className="text-center">
      <p className="font-script text-2xl text-gold-700 md:text-3xl">{wedding.journeyLine.en}</p>
      <p className="mx-auto mt-3 max-w-lg text-ink-900/80">{wedding.welcome.en}</p>
      <p className="mt-6 font-script text-script-xl text-zari">{bride.name.en}</p>
      <p className="font-display text-lg font-semibold">{bride.qualifications}</p>
      <p className="text-ink-900/80">{bride.relation.en} {bride.parents.en}</p>
      <p className="text-ink-900/80">Granddaughter of {bride.grandparents.en}</p>
      <p className="mt-4 font-display text-2xl font-light italic text-gold-700">with</p>
      <p className="mt-2 font-script text-script-xl text-zari">{groom.name.en}</p>
      <p className="font-display text-lg font-semibold">{groom.qualifications}</p>
      <p className="text-ink-900/80">{groom.relation.en} {groom.parents.en}</p>
      <p className="text-ink-900/80">Grandson of {groom.grandparents.en}</p>
      <p className="mt-6 font-script text-2xl text-gold-700 md:text-3xl">{wedding.newBeginnings.en}</p>
      <GoldDivider className="mx-auto mt-6" />
      <div className="mt-6 grid gap-6 text-left sm:grid-cols-2 sm:text-center">
        <div>
          <p className="eyebrow text-gold-700">Wedding Celebration</p>
          {events.map((e) => (
            <p key={e.id} className="mt-2 font-display text-lg">
              <span className="font-semibold text-maroon-900">{e.title.en}:</span> {e.dateLabel.en}, {e.timeLabel.en}
            </p>
          ))}
        </div>
        <div>
          <p className="eyebrow text-gold-700">Venue</p>
          <p className="mt-2 font-display text-lg">{venue.name.en},</p>
          <p className="font-display text-lg">{venue.locality.en}, {venue.city.en}</p>
        </div>
      </div>
      <p className="mt-8 font-display text-2xl font-light italic text-maroon-900">{wedding.blessingsRequest.en}</p>
      <p className="mt-2 font-display">Warm regards, {wedding.hosts.awaitingYou.en}</p>
    </div>
  )
}

function Tamil() {
  const t = wedding.tamilInvitation
  return (
    <div lang="ta" className="tamil text-center">
      <p className="text-lg text-gold-700">{wedding.invocation.ta}</p>
      <p className="mt-1 text-3xl font-bold text-maroon-900 md:text-4xl">{wedding.title.ta}</p>
      <p className="mt-5 text-left text-ink-900 sm:text-center">{t.salutation}</p>
      <p className="mx-auto mt-2 max-w-2xl text-ink-900/85">{t.muhurthamLine}</p>
      <GoldDivider className="mx-auto mt-6" />
      <div className="mt-6 grid gap-8 sm:grid-cols-2">
        {[t.brideBlock, t.groomBlock].map((block, i) => (
          <div key={i} className="text-sm leading-8 text-ink-900/85 md:text-base">
            {block.map((line, j) => (
              <p key={j} className={j === block.length - 2 ? 'mt-2 text-2xl font-bold text-maroon-900' : undefined}>
                {line}
              </p>
            ))}
          </div>
        ))}
      </div>
      <GoldDivider variant="lamp" className="mx-auto mt-6" />
      <p className="mx-auto mt-4 max-w-2xl text-ink-900/85">{t.closing}</p>
      <div className="mt-8 grid gap-6 text-sm sm:grid-cols-3">
        <div>
          <p className="text-gold-700">தங்கள் வரவை எதிர்நோக்கும்</p>
          <p className="mt-1 font-semibold">{wedding.hosts.awaitingYou.ta}</p>
        </div>
        <div>
          <p className="text-gold-700">{wedding.events[0].title.ta}</p>
          <p className="mt-1 font-semibold">{wedding.events[0].dateLabel.ta}</p>
          <p>{wedding.events[0].timeLabel.ta}</p>
        </div>
        <div>
          <p className="text-gold-700">தங்கள் அன்புள்ள</p>
          <p className="mt-1 font-semibold">{wedding.hosts.invitedBy.ta}</p>
        </div>
      </div>
    </div>
  )
}

export function InvitationSection() {
  const [lang, setLang] = useState<Lang>('en')
  return (
    <PreviewSection
      id="invitation"
      number={9}
      title="Sample Invitation"
      tone="ivory"
      intro="The complete invitation text from the cards, set in the design system. Switch between English and Tamil."
    >
      <div className="mb-10 flex justify-center">
        <LanguageToggle value={lang} onChange={setLang} />
      </div>
      <EngravedFrame tone="ivory" className="mx-auto max-w-4xl">
        <div className="mb-4 flex justify-center">
          <PillaiyarSuzhi className="text-2xl" />
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={lang} {...swap}>
            {lang === 'en' ? <English /> : <Tamil />}
          </motion.div>
        </AnimatePresence>
      </EngravedFrame>
    </PreviewSection>
  )
}
