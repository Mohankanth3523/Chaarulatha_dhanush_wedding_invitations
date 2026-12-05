import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect } from 'react'
import { JasmineGarland, Kolam, MonogramWreath, PillaiyarSuzhi } from '@/components/ornaments'
import { GoldButton } from '@/components/ui/GoldButton'
import { wedding } from '@/content/wedding'
import { ease } from '@/theme/motion'

interface GatewayProps {
  open: boolean
  onOpen: () => void
}

/** One half of a carved temple door: vermilion-lacquered wood, gold panels, brass studs. */
function Door({ side }: { side: 'left' | 'right' }) {
  const left = side === 'left'
  return (
    <div className="bg-red-silk absolute inset-y-0 w-1/2 overflow-hidden" style={{ [left ? 'left' : 'right']: 0 }}>
      <div className="absolute inset-0 bg-gradient-to-b from-maroon-900/30 via-transparent to-maroon-900/60" />
      {/* carved panels */}
      <div className={`absolute inset-y-8 ${left ? 'left-4 right-6 sm:left-8 sm:right-10' : 'left-6 right-4 sm:left-10 sm:right-8'} grid grid-rows-3 gap-5 md:inset-y-12`}>
        {[0, 1, 2].map((i) => (
          <div key={i} className="relative border-2 border-gold-400/60 shadow-[inset_0_0_50px_rgba(46,8,10,0.55)]">
            <div className="absolute inset-2 border border-gold-400/35" />
            {['left-1.5 top-1.5', 'right-1.5 top-1.5', 'left-1.5 bottom-1.5', 'right-1.5 bottom-1.5'].map((pos) => (
              <span key={pos} className={`absolute ${pos} size-2.5 rounded-full bg-gradient-to-br from-gold-400 to-gold-700 shadow`} />
            ))}
            <div className="absolute inset-0 grid place-items-center">
              <Kolam variant={i === 1 ? 'star' : 'lotus'} className="w-[min(60%,9rem)] text-gold-400/45" animate={false} />
            </div>
          </div>
        ))}
      </div>
      {/* brass studs along the meeting edge */}
      <div className={`absolute inset-y-0 ${left ? 'right-2' : 'left-2'} flex flex-col justify-evenly`}>
        {Array.from({ length: 11 }, (_, i) => (
          <span key={i} className="block size-3 rounded-full bg-gradient-to-br from-gold-400 to-gold-700 shadow" />
        ))}
      </div>
      <div className={`absolute inset-y-0 ${left ? 'right-0' : 'left-0'} w-0.5 bg-gold-400/80`} />
    </div>
  )
}

/**
 * The opening: closed temple doors with the couple's seal. Tapping opens the
 * doors, starts the music and lets the petals fall.
 */
export function Gateway({ open, onOpen }: GatewayProps) {
  const reduce = useReducedMotion()
  useEffect(() => {
    document.documentElement.style.overflow = open ? '' : 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const doorTransition = { duration: reduce ? 0.4 : 2.2, ease: ease.silk }
  return (
    <AnimatePresence>
      {!open && (
        <motion.div
          key="gateway"
          className="fixed inset-0 z-50"
          exit={{ opacity: reduce ? 0 : 1, transition: { duration: doorTransition.duration } }}
          role="dialog"
          aria-modal="true"
          aria-label="Wedding invitation cover"
        >
          <motion.div className="absolute inset-0" exit={reduce ? { opacity: 0 } : { x: '-100%' }} transition={doorTransition}>
            <Door side="left" />
          </motion.div>
          <motion.div className="absolute inset-0" exit={reduce ? { opacity: 0 } : { x: '100%' }} transition={doorTransition}>
            <Door side="right" />
          </motion.div>
          <motion.div className="absolute inset-x-0 top-0" exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.8 }}>
            <JasmineGarland />
          </motion.div>

          <motion.div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(42%_48%_at_50%_52%,rgba(94,11,18,0.92),rgba(94,11,18,0.6)_60%,transparent_85%)] max-md:bg-[radial-gradient(80%_45%_at_50%_52%,rgba(94,11,18,0.92),rgba(94,11,18,0.5)_70%,transparent_95%)]"
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          />
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-ivory-50"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 1.4, ease: ease.temple, delay: 0.3 } }}
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
          >
            <PillaiyarSuzhi className="text-3xl text-gold-400" />
            <p lang="ta" className="tamil mt-1 text-base text-gold-400">{wedding.invocation.ta}</p>
            <div className="mt-8 rounded-full bg-maroon-900/80 p-5 ring-1 ring-gold-400/50 backdrop-blur-sm">
              <MonogramWreath className="w-40 md:w-48" tone="text-gold-400" />
            </div>
            <p className="eyebrow mt-8 text-gold-400">{wedding.title.en}</p>
            <p className="mt-3 font-script text-script-xl text-gold-400">{wedding.coupleLine.en}</p>
            <p className="mt-2 font-display text-lg uppercase tracking-[0.3em] text-ivory-50/90">1 · 2 · 2027</p>
            <GoldButton variant="night" size="lg" className="mt-10 bg-maroon-900/60 backdrop-blur-sm" onClick={onOpen}>
              Open the invitation
            </GoldButton>
            <p className="mt-4 text-sm uppercase tracking-[0.3em] text-ivory-50/60">Tap to open · music will play</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
