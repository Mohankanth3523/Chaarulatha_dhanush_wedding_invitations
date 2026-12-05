import { MapPin, Navigation } from 'lucide-react'
import { FloralCorner, Gopuram, ZariBorder } from '@/components/ornaments'
import { Photo } from '@/components/ui/Photo'
import { photos } from '@/content/media'
import { wedding } from '@/content/wedding'
import { useLang } from '@/hooks/useLang'
import { Section } from './Section'

const btn =
  'inline-flex min-h-11 items-center justify-center gap-2 px-6 font-display text-sm font-semibold uppercase tracking-[0.24em] transition-colors duration-500'

/** Maps can't be embedded inside the Claude preview, so it falls back to a photo card there. */
const canEmbed = typeof window !== 'undefined' && !/claude|anthropic|claudeusercontent/.test(window.location.hostname)

export function Venue() {
  const { lang, t } = useLang()
  const v = wedding.venue
  return (
    <Section id="venue" tone="pearl" eyebrow={lang === 'ta' ? 'இடம்' : 'The Venue'} title={lang === 'ta' ? 'திருமண மண்டபம்' : 'Where We Celebrate'}>
      <div className="relative">
      <FloralCorner corner="tl" className="absolute -left-4 -top-4 z-10 w-20 sm:w-28" />
      <FloralCorner corner="br" className="absolute -bottom-4 -right-4 z-10 w-20 sm:w-28" />
      <div className="grid overflow-hidden bg-ivory-50 shadow-panel ring-1 ring-champagne-200 md:grid-cols-[1fr_1.15fr]">
        <div className="relative flex flex-col items-center justify-center px-8 py-14 text-center">
          <Gopuram className="w-20 text-gold-600" />
          <h3 className={lang === 'ta' ? 'tamil mt-6 text-3xl font-bold text-maroon-900' : 'mt-6 font-display text-display-lg font-normal text-maroon-900'}>{t(v.name)}</h3>
          <p className="mt-2 font-display text-xl italic text-ink-900/80">{t(v.locality)}, {t(v.city)}</p>
          <ZariBorder variant="rudraksha" className="mt-6 w-48 text-gold-600" />
          <dl className="mt-6 space-y-2 text-ink-900/85">
            {wedding.events.map((e) => (
              <div key={e.id}>
                <dt className="eyebrow text-vermilion-500">{t(e.title)}</dt>
                <dd className="mt-1">{t(e.dateLabel)} · {t(e.timeLabel)}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={v.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${btn} bg-maroon-900 text-ivory-50 ring-1 ring-inset ring-gold-400/40 hover:bg-vermilion-700`}>
              <MapPin size={16} strokeWidth={1.25} /> {lang === 'ta' ? 'வரைபடம்' : 'Open in Maps'}
            </a>
            <a href={v.directionsUrl} target="_blank" rel="noopener noreferrer" className={`${btn} border border-gold-700/70 text-gold-700 hover:bg-gold-700 hover:text-ivory-50`}>
              <Navigation size={16} strokeWidth={1.25} /> {lang === 'ta' ? 'வழி காட்டு' : 'Directions'}
            </a>
          </div>
        </div>
        <div className="relative min-h-80 bg-champagne-200">
          {canEmbed ? (
            <iframe
              title={`Map showing ${v.name.en}`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(v.embedQuery)}&output=embed`}
              className="absolute inset-0 h-full w-full border-0 grayscale-[30%] sepia-[15%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <a href={v.mapsUrl} target="_blank" rel="noopener noreferrer" className="group absolute inset-0 block" aria-label="Open the venue in Google Maps">
              <Photo photo={photos.weddingDecor} className="absolute inset-0" />
              <div className="absolute inset-0 bg-maroon-900/45 transition-colors duration-700 group-hover:bg-maroon-900/30" />
              <span className="absolute inset-x-0 bottom-8 text-center font-display text-base uppercase tracking-[0.3em] text-ivory-50">Tap to open the map</span>
            </a>
          )}
        </div>
      </div>
      </div>
    </Section>
  )
}
