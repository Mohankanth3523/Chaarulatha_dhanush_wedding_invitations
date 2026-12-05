import { motion, useReducedMotion } from 'framer-motion'
import { Balustrade, BananaPlant, BrassLamp, GoldDivider, JasmineGarland, PalaceArch, PillaiyarSuzhi } from '@/components/ornaments'
import { photos } from '@/content/media'
import { wedding } from '@/content/wedding'
import { useLang } from '@/hooks/useLang'
import { riseIn, stagger } from '@/theme/motion'

/**
 * The temple courtyard at dawn: vermilion silk, a thoranam overhead, banana
 * plants at the entrance, the gopuram seen through a palace arch, and a
 * stone balustrade at the threshold.
 */
export function Hero({ ready }: { ready: boolean }) {
  const { t, lang } = useLang()
  const reduce = useReducedMotion()

  return (
    <header id="home" className="bg-red-silk relative flex min-h-[100svh] flex-col overflow-hidden text-ivory-50">
      <JasmineGarland className="absolute inset-x-0 top-14 z-10 md:top-16" />

      {/* banana plants tied at the entrance */}
      <motion.div
        className="absolute bottom-16 -left-20 z-0 w-40 sm:-left-12 sm:w-72 md:bottom-14 md:-left-8 lg:-left-16 lg:w-[24rem]"
        initial={reduce ? false : { opacity: 0, x: -30 }}
        animate={ready ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <BananaPlant className="w-full" />
      </motion.div>
      <motion.div
        className="absolute bottom-16 -right-20 z-0 w-40 sm:-right-12 sm:w-72 md:bottom-14 md:-right-8 lg:-right-28 lg:w-[22rem]"
        initial={reduce ? false : { opacity: 0, x: 30 }}
        animate={ready ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 1.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <BananaPlant className="w-full" flip />
      </motion.div>

      <motion.div
        className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-8 px-6 pb-28 pt-32 text-center md:pt-40 lg:grid-cols-[auto_1fr] lg:gap-14 lg:pb-32 lg:pt-36"
        variants={stagger(0.16, 0.4)}
        initial="hidden"
        animate={ready ? 'visible' : 'hidden'}
      >
        {/* the gopuram through a palace arch, the feature of the page */}
        <motion.div variants={riseIn} className="relative flex items-end justify-center gap-4">
          <BrassLamp className="mb-2 hidden w-12 shrink-0 text-gold-400 sm:block lg:hidden" />
          <PalaceArch
            className="aspect-[4/5] w-[min(86vw,28rem)] drop-shadow-[0_24px_40px_rgba(46,8,10,0.6)] lg:h-[min(72svh,46rem)] lg:min-h-[32rem] lg:w-auto"
            line="text-gold-400"
          >
            <picture>
              <source media="(max-width: 767px)" srcSet={photos.gopuramPortrait.src} />
              <img src={photos.heroGopuram.src} alt={photos.heroGopuram.alt} className="h-full w-full object-cover saturate-[1.1]" fetchPriority="high" />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/40 via-transparent to-transparent" />
          </PalaceArch>
          <BrassLamp className="mb-2 hidden w-12 shrink-0 text-gold-400 sm:block lg:hidden" />
        </motion.div>

        <div className="flex flex-col items-center">
          <motion.div variants={riseIn} className="flex flex-col items-center">
            <PillaiyarSuzhi className="text-4xl text-gold-400" />
            <p lang="ta" className="tamil text-base text-gold-400">{wedding.invocation.ta}</p>
          </motion.div>
          <motion.p variants={riseIn} className="eyebrow mt-6 text-gold-400">
            {t(wedding.title)}
          </motion.p>
          <motion.h1 variants={riseIn} className="mt-2 font-script text-names text-gold-400 [text-shadow:0_2px_14px_rgba(46,8,10,0.55)]">
            {lang === 'ta' ? (
              <span className="tamil text-display-xl font-bold">{t(wedding.coupleLine)}</span>
            ) : (
              <>
                <span className="block">Chaaru</span>
                <span className="block font-display text-display-md font-light italic text-ivory-50">weds</span>
                <span className="block">Dhanush</span>
              </>
            )}
          </motion.h1>
          <motion.div variants={riseIn}>
            <GoldDivider variant="lotus" className="mt-3 text-gold-400" />
          </motion.div>
          <motion.p variants={riseIn} className="mt-4 font-display text-lg font-semibold uppercase tracking-[0.24em] sm:text-xl sm:tracking-[0.32em]">
            {lang === 'ta' ? <span className="tamil normal-case tracking-normal">{wedding.events[1].dateLabel.ta}</span> : 'Monday · 1 February 2027'}
          </motion.p>
          <motion.p variants={riseIn} className="mt-1 font-display text-display-md font-light italic text-ivory-50/90">
            {t(wedding.tagline)}
          </motion.p>
          <motion.p variants={riseIn} className="mt-2 max-w-md text-base text-ivory-50/85">
            {t(wedding.venue.name)} · {t(wedding.venue.locality)}, {t(wedding.venue.city)}
          </motion.p>
          <motion.div variants={riseIn} className="mt-6 hidden items-center gap-6 lg:flex">
            <BrassLamp className="w-12 text-gold-400" />
            <span className="h-px w-24 bg-gold-400/60" />
            <BrassLamp className="w-12 text-gold-400" />
          </motion.div>
        </div>
      </motion.div>

      <Balustrade className="absolute inset-x-0 bottom-0 z-10" />
    </header>
  )
}
