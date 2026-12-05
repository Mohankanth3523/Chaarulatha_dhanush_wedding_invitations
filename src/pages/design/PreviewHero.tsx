import { motion, useReducedMotion } from 'framer-motion'
import { BrassLamp, Gopuram, PillaiyarSuzhi, ZariBorder } from '@/components/ornaments'
import { GoldDivider } from '@/components/ornaments'
import { wedding } from '@/content/wedding'
import { fadeIn, float, riseIn, scaleIn, stagger } from '@/theme/motion'

export function PreviewHero() {
  const reduce = useReducedMotion()
  const ambient = reduce ? 'rest' : 'float'
  return (
    <header id="top" className="bg-silk relative overflow-hidden">
      <ZariBorder variant="temple" />
      <ZariBorder variant="zari" className="opacity-80" />

      <motion.div
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 pb-24 pt-14 text-center md:pb-28 md:pt-16"
        variants={stagger(0.2, 0.2)}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={fadeIn} className="flex flex-col items-center">
          <PillaiyarSuzhi className="text-2xl" />
          <p lang="ta" className="tamil mt-1 text-sm tracking-wide text-gold-700">{wedding.invocation.ta}</p>
        </motion.div>
        <motion.div variants={scaleIn} className="mt-6">
          <Gopuram className="w-44 md:w-56" label="Temple gopuram" />
        </motion.div>
        <motion.p variants={riseIn} className="eyebrow mt-8 text-gold-700">
          Together with their families
        </motion.p>
        <motion.h1 variants={riseIn} className="mt-4 font-script text-names text-zari animate-zari">
          Chaaru <span className="font-display text-display-md font-light italic text-gold-700 [-webkit-text-fill-color:currentColor]">&amp;</span> Dhanush
        </motion.h1>
        <motion.div variants={riseIn}>
          <GoldDivider variant="lotus" className="mt-4" />
        </motion.div>
        <motion.p variants={riseIn} className="mt-5 font-display text-base font-semibold uppercase tracking-[0.24em] text-maroon-900 sm:text-lg sm:tracking-[0.36em] md:text-xl">
          Monday · 1 February 2027
        </motion.p>
        <motion.p variants={riseIn} className="mt-2 font-display text-display-md font-light italic text-ink-900/80">
          {wedding.tagline.en}
        </motion.p>
        <motion.p variants={riseIn} className="eyebrow mt-10 text-ink-900/60">
          Design System Preview
        </motion.p>
      </motion.div>

      <div className="pointer-events-none absolute bottom-28 left-[6%] hidden md:block lg:left-[14%]">
        <motion.div variants={float(3, 8)} initial="rest" animate={ambient}>
          <BrassLamp className="w-16 lg:w-20" />
        </motion.div>
      </div>
      <div className="pointer-events-none absolute bottom-28 right-[6%] hidden md:block lg:right-[14%]">
        <motion.div variants={float(3, 9)} initial="rest" animate={ambient}>
          <BrassLamp className="w-16 lg:w-20" />
        </motion.div>
      </div>
      <ZariBorder variant="zari" className="opacity-80" />
    </header>
  )
}
