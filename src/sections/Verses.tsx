import { motion } from 'framer-motion'
import { Agal, Conch, FloralCorner, GoldDivider, Kalash, Kolam } from '@/components/ornaments'
import { andal, promises } from '@/content/verses'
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
      eyebrow={lang === 'ta' ? 'நாச்சியார் திருமொழி' : 'From Andal\'s Nachiyar Thirumozhi'}
      title={lang === 'ta' ? 'ஆண்டாளின் மணக்கனவு' : 'Andal\'s Wedding Dream'}
      intro={lang === 'ta' ? 'ஆயிரம் ஆண்டுகளுக்கு முன் ஆண்டாள் பாடிய இந்தப் பாசுரம், இன்றும் தமிழ்த் திருமணங்களில் ஒலிக்கிறது.' : 'Sung by Andal more than a thousand years ago, this verse still fills Tamil wedding halls today.'}
    >
      {/* Andal's wedding dream */}
      <div className="relative mx-auto max-w-4xl px-6 py-14 text-center sm:px-14">
        <FloralCorner corner="tl" className="absolute left-0 top-0 w-20 sm:w-24" />
        <FloralCorner corner="tr" className="absolute right-0 top-0 w-20 sm:w-24" />
        <FloralCorner corner="bl" className="absolute bottom-0 left-0 w-20 sm:w-24" />
        <FloralCorner corner="br" className="absolute bottom-0 right-0 w-20 sm:w-24" />
        <Kolam variant="lotus" className="pointer-events-none absolute left-1/2 top-1/2 w-[min(90vw,34rem)] -translate-x-1/2 -translate-y-1/2 text-gold-600/10" animate={false} />
        <span className="relative mx-auto grid size-20 place-items-center rounded-full bg-vermilion-700 ring-2 ring-gold-600 ring-offset-4 ring-offset-ivory-50">
          <Conch className="size-10 text-gold-400" />
        </span>
        <div lang="ta" className="tamil relative mt-8 space-y-1.5 text-[1.15rem] font-semibold leading-relaxed text-vermilion-700 sm:text-[1.45rem]">
          {andal.tamil.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
        <GoldDivider className="relative mx-auto my-6 text-gold-600" animate={false} />
        <p lang="ta" className="tamil relative mx-auto max-w-2xl text-[1.05rem] italic leading-loose text-ink-900/85 sm:text-lg">{andal.meaning}</p>
        <GoldDivider className="relative mx-auto my-6 text-gold-600" animate={false} />
        <div className="relative space-y-0.5 font-display text-display-md font-light italic leading-snug text-maroon-900">
          {andal.english.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
        <p className="eyebrow relative mt-7 text-gold-700">{t(andal.source)}</p>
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
