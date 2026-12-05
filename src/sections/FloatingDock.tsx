import { motion } from 'framer-motion'
import { Music, Music2, Share2 } from 'lucide-react'
import { shareInvitation } from '@/lib/share'

interface FloatingDockProps {
  playing: boolean
  musicAvailable: boolean
  onToggleMusic: () => void
}

const item =
  'grid size-12 place-items-center rounded-full bg-maroon-900/90 text-gold-400 ring-1 ring-gold-400/50 shadow-panel backdrop-blur transition-colors duration-500 hover:bg-vermilion-700'

export function FloatingDock({ playing, musicAvailable, onToggleMusic }: FloatingDockProps) {
  return (
    <motion.div
      className="fixed bottom-5 right-4 z-50 flex flex-col gap-3 sm:bottom-8 sm:right-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.8 }}
    >
      {musicAvailable && (
        <button type="button" onClick={onToggleMusic} className={item} aria-pressed={playing} aria-label={playing ? 'Pause music' : 'Play music'}>
          {playing ? <Music2 size={18} strokeWidth={1.25} className="animate-pulse" /> : <Music size={18} strokeWidth={1.25} />}
        </button>
      )}
      <button type="button" onClick={() => void shareInvitation(window.location.href)} className={item} aria-label="Share the invitation">
        <Share2 size={18} strokeWidth={1.25} />
      </button>
    </motion.div>
  )
}
