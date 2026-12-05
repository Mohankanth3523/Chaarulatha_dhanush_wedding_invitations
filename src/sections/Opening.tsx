import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
  Balustrade,
  BananaPlant,
  BrassLamp,
  FloralCorner,
  GaneshaFlourish,
  GoldDivider,
  JasmineGarland,
  Kolam,
  MonogramWreath,
  PalaceArch,
  Petals,
  PillaiyarSuzhi,
  ZariBorder,
} from '@/components/ornaments'
import { wedding } from '@/content/wedding'
import { ringTempleBell } from '@/lib/bell'
import { ease } from '@/theme/motion'

type Stage = 'closed' | 'opening' | 'card' | 'leaving'

const card = (file: string) => `${import.meta.env.BASE_URL}images/card/${file}`

interface OpeningProps {
  /** Called on the guest's tap: start the music here (it needs a user gesture). */
  onOpen: () => void
  /** Called when the guest enters the site or skips. */
  onDone: () => void
}

/** One carved door leaf: lacquered vermilion wood, gold panels, brass studs and a ring knocker. */
function DoorLeaf({ side }: { side: 'left' | 'right' }) {
  const left = side === 'left'
  return (
    <div
      className="absolute inset-0 overflow-hidden border-2 border-gold-400/80 bg-gradient-to-b from-vermilion-700 via-[#8c0f18] to-maroon-900 shadow-[inset_0_0_60px_rgba(46,8,10,0.6)]"
      style={{ borderRadius: left ? '6px 0 0 6px' : '0 6px 6px 0' }}
    >
      <div className="absolute inset-0 opacity-60 [background:repeating-linear-gradient(90deg,rgba(46,8,10,0.18)_0_2px,transparent_2px_7px)]" />
      <ZariBorder variant="temple" className="absolute inset-x-0 top-0 text-gold-400/90" />
      <ZariBorder variant="temple" flip className="absolute inset-x-0 bottom-0 text-gold-400/90" />
      <div className={`absolute inset-x-3 bottom-8 top-8 grid grid-rows-[1fr_1.4fr_1fr] gap-3 sm:inset-x-5 sm:gap-4`}>
        {[0, 1, 2].map((i) => (
          <div key={i} className="relative border-2 border-gold-400/70 bg-maroon-900/25 shadow-[inset_0_0_30px_rgba(46,8,10,0.55)]">
            <div className="absolute inset-1.5 border border-gold-400/40" />
            {['left-1 top-1', 'right-1 top-1', 'left-1 bottom-1', 'right-1 bottom-1'].map((pos) => (
              <span key={pos} className={`absolute ${pos} size-2.5 rounded-full bg-gradient-to-br from-gold-400 to-gold-700 shadow sm:size-3`} />
            ))}
            <div className="absolute inset-0 grid place-items-center">
              <Kolam variant={i === 1 ? 'lotus' : 'star'} className="w-[min(70%,9rem)] text-gold-400/70" animate={false} />
            </div>
          </div>
        ))}
      </div>
      {/* ring knocker */}
      <div className={`absolute top-1/2 ${left ? 'right-5 sm:right-8' : 'left-5 sm:left-8'} -translate-y-1/2`}>
        <span className="block size-4 rounded-full bg-gradient-to-br from-gold-400 to-gold-700 shadow" />
        <span className="-mt-1 block size-8 -translate-x-2 rounded-full border-[3px] border-gold-400 shadow sm:size-10 sm:-translate-x-3" />
      </div>
      {/* brass studs along the meeting edge */}
      <div className={`absolute inset-y-6 ${left ? 'right-1.5' : 'left-1.5'} flex flex-col justify-between`}>
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className="block size-2.5 rounded-full bg-gradient-to-br from-gold-400 to-gold-700 shadow sm:size-3" />
        ))}
      </div>
    </div>
  )
}

export function Opening({ onOpen, onDone }: OpeningProps) {
  const reduce = useReducedMotion()
  const [stage, setStage] = useState<Stage>('closed')

  useEffect(() => {
    const html = document.documentElement
    html.style.overflow = 'hidden'
    return () => {
      html.style.overflow = ''
    }
  }, [])

  const open = () => {
    if (stage !== 'closed') return
    ringTempleBell()
    onOpen()
    setStage('opening')
    window.setTimeout(() => setStage('card'), reduce ? 700 : 3000)
  }

  const finish = () => {
    sessionStorage.setItem('cd-opened', '1')
    setStage('leaving')
    window.setTimeout(onDone, reduce ? 300 : 1100)
  }

  const opening = stage !== 'closed'
  const doorTransition = { duration: reduce ? 0.6 : 2.6, ease: ease.silk, delay: reduce ? 0 : 0.35 }

  return (
    <motion.div
      className="bg-red-silk fixed inset-0 z-50 overflow-hidden text-ivory-50"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation opening"
      animate={stage === 'leaving' ? { opacity: 0, scale: reduce ? 1 : 1.08 } : { opacity: 1, scale: 1 }}
      transition={{ duration: reduce ? 0.3 : 1.1, ease: ease.temple }}
    >
      {/* skip */}
      {stage !== 'leaving' && (
        <button
          type="button"
          onClick={finish}
          className="absolute right-3 top-[6.5rem] z-[70] min-h-11 px-4 font-display text-sm font-semibold uppercase tracking-[0.24em] text-gold-400/90 underline decoration-gold-400/40 underline-offset-4 hover:text-gold-400 sm:bottom-5 sm:right-6 sm:top-auto"
        >
          Skip intro
        </button>
      )}

      {/* ---------- STEP 1 & 2: the temple doors ---------- */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center px-4 pb-10"
        animate={opening && !reduce ? { scale: 1.22 } : { scale: 1 }}
        transition={{ duration: 3.4, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformOrigin: '50% 55%' }}
      >
        <JasmineGarland className="absolute inset-x-0 top-0" />
        <ZariBorder variant="temple" flip className="absolute inset-x-0 bottom-0 text-gold-400/70" />

        <motion.div className="mt-16 flex flex-col items-center sm:mt-12" animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: 0.6 }}>
          <PillaiyarSuzhi className="text-3xl text-gold-400" />
          <p lang="ta" className="tamil text-xl font-semibold text-gold-400 sm:text-2xl">ஸ்ரீ ராமஜெயம்</p>
        </motion.div>

        {/* door frame */}
        <div className="relative mt-20 h-[min(48svh,34rem)] w-[min(88vw,32rem)] sm:mt-24">
          {/* arched lintel */}
          <PalaceArch className="pointer-events-none absolute -inset-x-4 -top-16 bottom-0 sm:-inset-x-6 sm:-top-20" line="text-gold-400">
            <div className="absolute inset-0 bg-maroon-900/50" />
          </PalaceArch>

          {/* brass lamps flanking the doorway */}
          <motion.div className="pointer-events-none absolute -left-28 bottom-0 hidden md:block" animate={{ opacity: opening ? 0 : 1 }}>
            <BrassLamp className="w-16 text-gold-400" />
          </motion.div>
          <motion.div className="pointer-events-none absolute -right-28 bottom-0 hidden md:block" animate={{ opacity: opening ? 0 : 1 }}>
            <BrassLamp className="w-16 text-gold-400" />
          </motion.div>
          {/* the sanctum behind the doors: warm golden light */}
          <div className="absolute inset-0 overflow-hidden rounded-md bg-maroon-900">
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0.25 }}
              animate={opening ? { opacity: 1 } : { opacity: 0.25 }}
              transition={{ duration: 2.2, delay: 0.6 }}
              style={{ background: 'radial-gradient(60% 55% at 50% 50%, #fff4d6 0%, #f3d27a 30%, #e8561e55 65%, transparent 85%)' }}
            />
          </div>

          {/* door leaves swing inward */}
          <div className="absolute inset-0 [perspective:1800px]">
            <motion.div
              className="absolute inset-y-0 left-0 w-1/2"
              style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
              animate={opening ? (reduce ? { opacity: 0 } : { rotateY: -108 }) : { rotateY: 0, opacity: 1 }}
              transition={doorTransition}
            >
              <DoorLeaf side="left" />
            </motion.div>
            <motion.div
              className="absolute inset-y-0 right-0 w-1/2"
              style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
              animate={opening ? (reduce ? { opacity: 0 } : { rotateY: 108 }) : { rotateY: 0, opacity: 1 }}
              transition={doorTransition}
            >
              <DoorLeaf side="right" />
            </motion.div>
          </div>

          {/* CD seal across the doors */}
          <motion.div
            className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
            animate={opening ? { opacity: 0, scale: 0.6 } : { opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="grid size-32 place-items-center rounded-full bg-gradient-to-br from-vermilion-700 to-maroon-900 shadow-[0_10px_30px_rgba(46,8,10,0.6)] ring-4 ring-gold-400 ring-offset-2 ring-offset-maroon-900 sm:size-40">
              <MonogramWreath className="w-28 sm:w-36" tone="text-gold-400" />
            </div>
          </motion.div>
        </div>

        <motion.div className="mt-6 flex flex-col items-center text-center" animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: 0.5 }}>
          <p className="font-script text-script-lg text-gold-400">A Beautiful Celebration Awaits</p>
          <button
            type="button"
            onClick={open}
            className="mt-4 inline-flex min-h-12 items-center gap-3 border border-gold-400 bg-maroon-900/50 px-8 font-display text-base font-semibold uppercase tracking-[0.32em] text-gold-400 backdrop-blur-sm transition-colors duration-500 hover:bg-gold-400 hover:text-maroon-900"
          >
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-gold-400 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2.5 rounded-full bg-gold-400" />
            </span>
            Tap to open
          </button>
          <p className="mt-3 text-sm uppercase tracking-[0.24em] text-ivory-50/60">Sound on for the temple bell</p>
        </motion.div>
      </motion.div>

      {opening && <Petals jasmine count={90} duration={6} />}

      {/* ---------- STEP 3: the invitation card ---------- */}
      <AnimatePresence>
        {(stage === 'card' || stage === 'leaving') && (
          <motion.div
            className="absolute inset-0 z-20 flex items-center justify-center overflow-y-auto px-4 py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduce ? 0.3 : 1.2 }}
          >
            {/* palace arcade behind */}
            <div className="bg-red-silk absolute inset-0" />
            <div className="pointer-events-none absolute inset-x-0 bottom-20 top-10 flex justify-center gap-6 opacity-40">
              {[0, 1, 2, 3, 4].map((i) => (
                <PalaceArch key={i} className={`aspect-[3/5] h-full ${i === 0 || i === 4 ? 'hidden lg:block' : i === 1 || i === 3 ? 'hidden sm:block' : ''}`} line="text-gold-400">
                  <div className="absolute inset-0 bg-maroon-900/40" />
                </PalaceArch>
              ))}
            </div>
            <BananaPlant className="pointer-events-none absolute -left-16 bottom-14 w-44 sm:w-64 lg:left-0 lg:w-80" />
            <BananaPlant className="pointer-events-none absolute -right-16 bottom-14 w-44 sm:w-64 lg:right-0 lg:w-80" flip />
            <Balustrade className="absolute inset-x-0 bottom-0" />
            <JasmineGarland className="absolute inset-x-0 top-0" />

            <motion.article
              className="relative w-full max-w-2xl overflow-hidden bg-gradient-to-b from-vermilion-500 to-vermilion-700 px-6 pb-8 pt-8 text-center shadow-[0_30px_80px_rgba(46,8,10,0.6)] sm:px-14 sm:pb-10 sm:pt-10"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: reduce ? 0.3 : 1.3, ease: ease.temple, delay: reduce ? 0 : 0.3 }}
            >
              <div className="pointer-events-none absolute inset-2.5 border-2 border-gold-400/80" />
              <div className="pointer-events-none absolute inset-4 border border-gold-400/40" />
              <FloralCorner corner="tl" className="absolute left-1 top-1 w-16 sm:w-24" />
              <FloralCorner corner="tr" className="absolute right-1 top-1 w-16 sm:w-24" />
              <FloralCorner corner="bl" className="absolute bottom-1 left-1 w-16 sm:w-24" />
              <FloralCorner corner="br" className="absolute bottom-1 right-1 w-16 sm:w-24" />

              <GaneshaFlourish className="relative mx-auto h-14 sm:h-16" />
              <p className="eyebrow relative mt-4 text-gold-400">{wedding.title.en}</p>
              <h2 className="relative mt-1 font-script text-script-xl leading-tight sm:whitespace-nowrap text-gold-400 [text-shadow:0_2px_12px_rgba(46,8,10,0.45)]">
                Chaaru <span className="font-display text-display-md font-light italic text-ivory-50">weds</span> Dhanush
              </h2>
              <GoldDivider variant="lotus" className="relative mx-auto mt-2 text-gold-400" animate={false} />
              <p className="relative mt-2 font-script text-[clamp(1.6rem,1.2rem+1.4vw,2.3rem)] text-ivory-50">Monday, 1st February 2027</p>
              <p className="relative mt-2 font-display text-base font-semibold uppercase tracking-[0.3em] text-gold-400 sm:text-lg">Celebrating Love &amp; Happiness</p>

              {/* miniature bride and groom from the printed card */}
              <div className="relative mt-4 flex items-end justify-between gap-4">
                <img src={card('groom.webp')} alt="Miniature painting of the groom from the invitation card" className="w-24 sm:w-32" />
                <button
                  type="button"
                  onClick={finish}
                  className="mb-4 inline-flex min-h-12 items-center border border-gold-400 bg-maroon-900/60 px-6 font-display text-sm font-semibold uppercase tracking-[0.28em] text-gold-400 transition-colors duration-500 hover:bg-gold-400 hover:text-maroon-900 sm:px-8 sm:text-base"
                >
                  Enter
                </button>
                <img src={card('bride.webp')} alt="Miniature painting of the bride from the invitation card" className="w-24 sm:w-32" />
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
