import { BrassLamp, Kolam } from '@/components/ornaments'
import { Photo } from '@/components/ui/Photo'
import { photos } from '@/content/media'
import { wedding } from '@/content/wedding'
import { useCountdown } from '@/hooks/useCountdown'
import { useLang } from '@/hooks/useLang'
import { Reveal } from '@/components/layout/Reveal'

const labels = {
  en: ['Days', 'Hours', 'Minutes', 'Seconds'],
  ta: ['நாட்கள்', 'மணி', 'நிமிடம்', 'விநாடி'],
}

export function Countdown() {
  const c = useCountdown(wedding.countdownTarget)
  const { lang, t } = useLang()
  const values = [c.days, c.hours, c.minutes, c.seconds]
  return (
    <section id="countdown" aria-labelledby="countdown-title" className="relative overflow-hidden bg-maroon-900 px-5 py-24 text-ivory-50 md:py-32">
      <Photo photo={photos.brassLamp} className="absolute inset-0" imgClassName="opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-maroon-900/80 via-maroon-900/55 to-maroon-900/90" />
      <Kolam variant="star" className="pointer-events-none absolute left-1/2 top-1/2 w-[38rem] max-w-none -translate-x-1/2 -translate-y-1/2 text-gold-400/15" animate={false} />
      <Reveal className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        <BrassLamp className="w-12 text-gold-400" />
        <p className="eyebrow mt-6 text-gold-400">{lang === 'ta' ? 'சுப முகூர்த்தம்' : 'The Auspicious Moment'}</p>
        <h2 id="countdown-title" className="mt-3 font-display text-display-xl font-light">
          {c.done ? (lang === 'ta' ? 'இனிதே நிறைவுற்றது' : 'Happily Married') : lang === 'ta' ? 'இன்னும் சில நாட்களில்' : 'Arrives In'}
        </h2>
        {!c.done && (
          <div className="mt-12 grid w-full max-w-2xl grid-cols-4 gap-3 sm:gap-6" role="timer" aria-live="off">
            {values.map((v, i) => (
              <div key={i} className="flex flex-col items-center border border-gold-400/40 bg-maroon-900/50 px-1 py-5 backdrop-blur-sm sm:py-7">
                <span className="font-display text-4xl font-light tabular-nums text-gold-400 sm:text-6xl">{String(v).padStart(2, '0')}</span>
                <span className="mt-2 text-xs uppercase tracking-[0.2em] text-ivory-50/80 sm:text-sm sm:tracking-[0.3em]">{labels[lang][i]}</span>
              </div>
            ))}
          </div>
        )}
        <p className="mt-10 font-display text-xl italic text-ivory-50/90">
          {t(wedding.events[1].dateLabel)} · {t(wedding.events[1].timeLabel)}
        </p>
        <p className="mt-2 text-base text-gold-400" lang={lang}>{t(wedding.auspiciousDetails)}</p>
      </Reveal>
    </section>
  )
}
