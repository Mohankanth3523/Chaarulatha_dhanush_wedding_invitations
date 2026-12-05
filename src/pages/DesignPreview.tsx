import { MotionConfig } from 'framer-motion'
import { GoldDivider, Kolam, ZariBorder } from '@/components/ornaments'
import { wedding } from '@/content/wedding'
import { ButtonsSection } from './design/ButtonsSection'
import { ColoursSection } from './design/ColoursSection'
import { InvitationSection } from './design/InvitationSection'
import { LayoutsSection } from './design/LayoutsSection'
import { MotionSection } from './design/MotionSection'
import { BordersSection, DividersSection, FramesSection, KolamSection, LampSection } from './design/OrnamentSections'
import { PreviewHero } from './design/PreviewHero'
import { PreviewNav } from './design/PreviewNav'
import { TypographySection } from './design/TypographySection'

/** Phase 1 deliverable: the living design system for the invitation. */
export default function DesignPreview() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#colours"
        className="sr-only z-50 bg-maroon-900 px-4 py-2 text-ivory-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to design system
      </a>
      <PreviewHero />
      <PreviewNav />
      <main>
        <ColoursSection />
        <TypographySection />
        <ButtonsSection />
        <DividersSection />
        <KolamSection />
        <BordersSection />
        <LampSection />
        <FramesSection />
        <InvitationSection />
        <LayoutsSection />
        <MotionSection />
      </main>
      <footer className="bg-night pb-12 text-center text-ivory-50">
        <ZariBorder variant="zari" className="text-gold-400 opacity-70" />
        <div className="mx-auto flex max-w-md flex-col items-center px-6 pt-10">
          <Kolam variant="lotus" className="w-20 text-gold-400" animate={false} />
          <p className="mt-5 font-script text-script-lg text-gold-400">Chaaru &amp; Dhanush</p>
          <GoldDivider variant="lotus" className="mt-2 text-gold-400" />
          <p className="mt-4 text-sm text-ivory-50/80">
            {wedding.events[1].dateLabel.en} · {wedding.venue.name.en}, {wedding.venue.locality.en}
          </p>
        </div>
      </footer>
    </MotionConfig>
  )
}
