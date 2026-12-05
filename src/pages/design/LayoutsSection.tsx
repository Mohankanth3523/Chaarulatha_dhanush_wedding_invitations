import { HeroSample } from './HeroSample'
import { PreviewSection } from './PreviewSection'

export function LayoutsSection() {
  return (
    <PreviewSection
      id="layouts"
      number={10}
      title="Mobile & Desktop"
      tone="pearl"
      intro="Most guests will open the link from WhatsApp on a phone, so every screen is designed mobile-first, then given more air on desktop."
    >
      <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
        <figure className="mx-auto w-full max-w-[20rem]">
          <div className="rounded-[2.6rem] border-[9px] border-ink-900 bg-ink-900 shadow-panel">
            <div className="relative aspect-[9/19] overflow-hidden rounded-[2rem]" inert>
              <HeroSample />
            </div>
          </div>
          <figcaption className="eyebrow mt-5 text-center text-gold-700">Phone · 360–430px</figcaption>
        </figure>
        <figure className="w-full">
          <div className="overflow-hidden rounded-md bg-ivory-50 shadow-panel ring-1 ring-champagne-200">
            <div className="flex items-center gap-2 border-b border-champagne-200 bg-ivory-100 px-4 py-2.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-champagne-200" />
              <span className="size-2.5 rounded-full bg-champagne-200" />
              <span className="size-2.5 rounded-full bg-champagne-200" />
              <span className="ml-3 truncate rounded-sm bg-ivory-50 px-3 py-0.5 font-mono text-xs text-ink-900/60 ring-1 ring-champagne-200">
                chaaruwedsdhanush.pages.dev
              </span>
            </div>
            <div className="relative aspect-[16/10]" inert>
              <HeroSample />
            </div>
          </div>
          <figcaption className="eyebrow mt-5 text-center text-gold-700">Desktop · 1280px and wider</figcaption>
        </figure>
      </div>
    </PreviewSection>
  )
}
