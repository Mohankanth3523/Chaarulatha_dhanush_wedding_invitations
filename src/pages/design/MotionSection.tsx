import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { BrassLamp, Kolam, MonogramWreath } from '@/components/ornaments'
import { GoldButton } from '@/components/ui/GoldButton'
import { fadeIn, float, reducedFade, riseIn, scaleIn, sectionReveal } from '@/theme/motion'
import { PreviewSection } from './PreviewSection'

interface Demo {
  name: string
  usage: string
  variants: Variants
  loop?: boolean
  content: React.ReactNode
}

const demos: Demo[] = [
  { name: 'Slow fade-in', usage: 'fadeIn · 1.2s · photographs, backgrounds', variants: fadeIn, content: <MonogramWreath className="w-24" /> },
  { name: 'Gentle rise', usage: 'riseIn · 0.8s · 24px · text blocks', variants: riseIn, content: <p className="font-script text-4xl text-zari">Chaaru</p> },
  { name: 'Elegant scale', usage: 'scaleIn · 1.2s · from 96% · cards', variants: scaleIn, content: <Kolam variant="star" className="w-20" animate={false} /> },
  { name: 'Soft float', usage: 'float · 8s loop · lamps, ornaments', variants: float(4, 6), loop: true, content: <BrassLamp className="w-10" /> },
  { name: 'Section reveal', usage: 'sectionReveal · 1.2s · whole sections', variants: sectionReveal, content: <div className="w-32 space-y-2"><div className="hairline" /><div className="mx-auto h-px w-3/4 bg-gold-600/60" /><div className="mx-auto h-px w-1/2 bg-gold-600/40" /></div> },
]

export function MotionSection() {
  const [run, setRun] = useState(0)
  const reduce = useReducedMotion()
  return (
    <PreviewSection
      id="motion"
      number={11}
      title="Motion"
      intro="Slow and graceful, never bouncy. Only opacity and position move, so it stays smooth on phones. With reduced motion turned on, everything becomes a simple fade."
    >
      <div className="mb-10 flex flex-col items-center gap-3">
        <GoldButton variant="outline" icon={<RotateCcw size={16} strokeWidth={1.25} />} onClick={() => setRun((r) => r + 1)}>
          Replay
        </GoldButton>
        <p className="text-sm text-ink-900/75" aria-live="polite">
          Reduced motion on this device: <strong className="text-maroon-900">{reduce ? 'on (fades only)' : 'off'}</strong>
        </p>
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {demos.map((d) => (
          <li key={d.name} className="flex flex-col bg-ivory-50 shadow-soft ring-1 ring-champagne-200">
            <div className="bg-pearl grid h-40 place-items-center">
              <motion.div
                key={`${d.name}-${run}`}
                variants={reduce ? reducedFade : d.variants}
                initial={d.loop ? 'rest' : 'hidden'}
                animate={d.loop ? (reduce ? 'rest' : 'float') : 'visible'}
              >
                {d.content}
              </motion.div>
            </div>
            <div className="p-5">
              <p className="font-display text-lg font-semibold text-maroon-900">{d.name}</p>
              <p className="text-sm text-ink-900/75">{d.usage}</p>
            </div>
          </li>
        ))}
      </ul>
    </PreviewSection>
  )
}
