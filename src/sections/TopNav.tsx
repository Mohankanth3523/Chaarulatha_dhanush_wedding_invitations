import { useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { LanguageToggle } from '@/components/ui/LanguageToggle'
import { useLang } from '@/hooks/useLang'
import { cn } from '@/lib/cn'

const links = [
  { id: 'invitation', en: 'Invitation', ta: 'அழைப்பு' },
  { id: 'couple', en: 'Couple', ta: 'மணமக்கள்' },
  { id: 'events', en: 'Events', ta: 'நிகழ்வுகள்' },
  { id: 'venue', en: 'Venue', ta: 'இடம்' },
  { id: 'rituals', en: 'Rituals', ta: 'சடங்குகள்' },
] as const

export function TopNav() {
  const { lang, setLang } = useLang()
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > window.innerHeight * 0.6))

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-colors duration-700',
        solid ? 'bg-ivory-50/90 shadow-[0_1px_0_rgba(184,137,43,0.35)] backdrop-blur-md' : 'bg-transparent',
      )}
    >
      <nav aria-label="Sections" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <a href="#top" className={cn('font-script text-3xl transition-colors', solid ? 'text-gold-700' : 'text-gold-400')} aria-label="Back to top">
          C &amp; D
        </a>
        <ul className="no-scrollbar hidden gap-7 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={cn(
                  'font-display text-sm font-semibold uppercase tracking-[0.24em] transition-colors',
                  solid ? 'text-ink-900/80 hover:text-gold-700' : 'text-ivory-50/90 hover:text-gold-400',
                  lang === 'ta' && 'tamil normal-case tracking-normal',
                )}
              >
                {l[lang]}
              </a>
            </li>
          ))}
        </ul>
        <LanguageToggle value={lang} onChange={setLang} className={cn('bg-ivory-50/85 backdrop-blur', !solid && 'border-gold-400/70')} />
      </nav>
    </header>
  )
}
