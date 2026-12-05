import { CalendarPlus, Clock, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import { Agal, GoldDivider, Kalash } from '@/components/ornaments'
import { Photo } from '@/components/ui/Photo'
import { photos } from '@/content/media'
import type { WeddingEvent } from '@/content/types'
import { wedding } from '@/content/wedding'
import { useLang } from '@/hooks/useLang'
import { googleCalendarUrl, icsDataUrl } from '@/lib/calendar'
import { cn } from '@/lib/cn'
import { inView, riseIn, stagger } from '@/theme/motion'
import { Section } from './Section'

const icon = { size: 16, strokeWidth: 1.25 } as const

function EventCard({ event, tone }: { event: WeddingEvent; tone: 'evening' | 'morning' }) {
  const { t, lang } = useLang()
  const evening = tone === 'evening'
  return (
    <motion.article variants={riseIn} className="group flex flex-col overflow-hidden bg-ivory-50 shadow-panel ring-1 ring-champagne-200">
      <div className="relative h-56 md:h-64">
        <Photo photo={evening ? photos.eveningLights : photos.weddingDecor} className="absolute inset-0" imgClassName="transition-transform duration-[2s] ease-temple group-hover:scale-105" />
        <div className={cn('absolute inset-0', evening ? 'bg-gradient-to-t from-vermilion-700/90 to-vermilion-700/10' : 'bg-gradient-to-t from-vermilion-500/85 to-vermilion-500/5')} />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-ivory-50">
          <div>
            <p className="eyebrow text-gold-400">{evening ? (lang === 'ta' ? 'மாலை' : 'The Evening Before') : lang === 'ta' ? 'காலை' : 'The Wedding Morning'}</p>
            <h3 className="mt-1 font-display text-display-lg font-light">{t(event.title)}</h3>
          </div>
          {evening ? <Agal className="size-12 text-gold-400" /> : <Kalash className="size-12 text-gold-400" />}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className="flex items-center gap-3 font-display text-xl text-maroon-900"><CalendarPlus {...icon} className="text-gold-700" />{t(event.dateLabel)}</p>
        <p className="mt-2 flex items-center gap-3 font-display text-xl text-maroon-900"><Clock {...icon} className="text-gold-700" />{t(event.timeLabel)}{event.note && <span className="text-base italic text-ink-900/70"> · {t(event.note)}</span>}</p>
        <p className="mt-2 flex items-center gap-3 text-ink-900/80"><MapPin {...icon} className="text-gold-700" />{t(wedding.venue.name)}, {t(wedding.venue.locality)}</p>
        <GoldDivider className="mt-6 max-w-none" animate={false} />
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={googleCalendarUrl(event)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 border border-gold-700/60 px-5 font-display text-sm font-semibold uppercase tracking-[0.24em] text-gold-700 transition-colors duration-500 hover:bg-gold-700 hover:text-ivory-50"
          >
            <CalendarPlus {...icon} /> Google Calendar
          </a>
          <a
            href={icsDataUrl(event)}
            download={`${event.id}-chaaru-dhanush.ics`}
            className="inline-flex min-h-11 items-center gap-2 border border-gold-700/60 px-5 font-display text-sm font-semibold uppercase tracking-[0.24em] text-gold-700 transition-colors duration-500 hover:bg-gold-700 hover:text-ivory-50"
          >
            <CalendarPlus {...icon} /> Apple / Outlook
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export function Events() {
  const { lang } = useLang()
  return (
    <Section
      id="events"
      garland
      eyebrow={lang === 'ta' ? 'நிகழ்ச்சிகள்' : 'The Celebrations'}
      title={lang === 'ta' ? 'திருமண நிகழ்வுகள்' : 'Wedding Celebrations'}
      intro={lang === 'ta' ? 'இரு நாட்கள், ஒரு இனிய கொண்டாட்டம்.' : 'Two days, one joyful celebration. Save the dates in your calendar.'}
    >
      <motion.div className="grid gap-8 md:grid-cols-2" variants={stagger(0.2)} initial="hidden" whileInView="visible" viewport={inView}>
        <EventCard event={wedding.events[0]} tone="evening" />
        <EventCard event={wedding.events[1]} tone="morning" />
      </motion.div>
    </Section>
  )
}
