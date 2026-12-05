import { CalendarPlus, MapPin, Music2, Send, Share2 } from 'lucide-react'
import { GoldButton } from '@/components/ui/GoldButton'
import { PreviewSection } from './PreviewSection'

const icon = { size: 16, strokeWidth: 1.25 } as const

export function ButtonsSection() {
  return (
    <PreviewSection
      id="buttons"
      number={3}
      title="Buttons"
      intro="Quiet, square-shouldered and tracked in capitals, like a letterpress card. At least 44px tall, with a visible focus ring for keyboard users."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="bg-ivory-50 p-9 shadow-soft ring-1 ring-champagne-200">
          <p className="eyebrow text-gold-700">On ivory</p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <GoldButton size="lg" icon={<Send {...icon} />}>Kindly RSVP</GoldButton>
            <GoldButton variant="outline" icon={<MapPin {...icon} />}>Directions</GoldButton>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <GoldButton variant="outline" icon={<CalendarPlus {...icon} />}>Save the date</GoldButton>
            <GoldButton variant="link">View details</GoldButton>
            <GoldButton disabled>Sending…</GoldButton>
          </div>
        </div>
        <div className="bg-night p-9 text-ivory-50 shadow-soft">
          <p className="eyebrow text-gold-400">On maroon</p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <GoldButton variant="night" size="lg" icon={<Share2 {...icon} />}>Share invitation</GoldButton>
          </div>
          <p className="eyebrow mt-9 text-gold-400">Floating controls</p>
          <div className="mt-4 flex items-center gap-4">
            {[
              { label: 'Play background music', Icon: Music2 },
              { label: 'Share invitation', Icon: Share2 },
            ].map(({ label, Icon }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-gold-400/60 text-gold-400 transition-colors duration-500 hover:bg-gold-400 hover:text-maroon-900"
              >
                <Icon {...icon} size={18} />
              </button>
            ))}
            <p className="text-sm text-ivory-50/80">48px, labelled for screen readers.</p>
          </div>
        </div>
      </div>
    </PreviewSection>
  )
}
