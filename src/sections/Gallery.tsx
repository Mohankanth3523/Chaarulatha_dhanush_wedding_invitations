import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Photo } from '@/components/ui/Photo'
import { gallery } from '@/content/media'
import { useLang } from '@/hooks/useLang'
import { cn } from '@/lib/cn'
import { inView, riseIn, stagger } from '@/theme/motion'
import { Section } from './Section'

const spans = ['md:col-span-2 md:row-span-2', '', '', '', '', 'md:col-span-2', '', '', '', '', '', '']

export function Gallery() {
  const { lang } = useLang()
  const [index, setIndex] = useState<number | null>(null)
  const close = useCallback(() => setIndex(null), [])
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + gallery.length) % gallery.length)), [])

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, close, step])

  const current = index === null ? undefined : gallery[index]

  return (
    <Section
      id="gallery"
      eyebrow={lang === 'ta' ? 'காட்சிகள்' : 'Moments & Traditions'}
      title={lang === 'ta' ? 'மங்கலக் காட்சிகள்' : 'A Celebration of Colour'}
      intro={lang === 'ta' ? 'மல்லிகை, பட்டு, தீபம் – நம் மரபின் அழகு.' : 'Jasmine, silk, lamplight and kolam: the colours of a Tamil wedding.'}
    >
      <motion.ul className="grid grid-flow-dense auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] md:grid-cols-4" variants={stagger(0.06)} initial="hidden" whileInView="visible" viewport={inView}>
        {gallery.map((p, i) => (
          <motion.li key={p.src} variants={riseIn} className={cn('relative overflow-hidden ring-1 ring-champagne-200', spans[i])}>
            <button type="button" onClick={() => setIndex(i)} className="group absolute inset-0 cursor-zoom-in" aria-label={`View photo: ${p.alt}`}>
              <Photo photo={p} className="absolute inset-0" imgClassName="transition-transform duration-[1.6s] ease-temple group-hover:scale-105" />
              <span className="absolute inset-0 bg-maroon-900/0 transition-colors duration-500 group-hover:bg-maroon-900/15" />
            </button>
          </motion.li>
        ))}
      </motion.ul>

      <AnimatePresence>
        {current && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-maroon-900/95 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.img
              key={current.src}
              src={current.src}
              alt={current.alt}
              className="max-h-[85svh] max-w-full object-contain ring-1 ring-gold-400/40"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={(e) => e.stopPropagation()}
            />
            <button type="button" onClick={close} className="absolute right-4 top-4 grid size-11 place-items-center text-gold-400" aria-label="Close">
              <X strokeWidth={1.25} />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(-1) }} className="absolute left-2 grid size-11 place-items-center text-gold-400" aria-label="Previous photo">
              <ChevronLeft strokeWidth={1.25} />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(1) }} className="absolute right-2 grid size-11 place-items-center text-gold-400" aria-label="Next photo">
              <ChevronRight strokeWidth={1.25} />
            </button>
            <p className="absolute bottom-5 inset-x-0 text-center text-base text-ivory-50/80">{current.alt}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
