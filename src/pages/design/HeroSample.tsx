import { GoldDivider, Gopuram, PillaiyarSuzhi, ZariBorder } from '@/components/ornaments'
import { GoldButton } from '@/components/ui/GoldButton'
import { wedding } from '@/content/wedding'

/** Miniature of the planned hero, sized with container-query units for the device mock-ups. */
export function HeroSample() {
  return (
    <div className="@container h-full w-full">
      <div className="bg-silk relative flex h-full flex-col overflow-hidden">
        <ZariBorder variant="temple" />
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-[6cqi] text-center">
          <PillaiyarSuzhi className="text-[4cqi] @3xl:text-[1.8cqi]" />
          <p lang="ta" className="tamil text-[2.8cqi] text-gold-700 @3xl:text-[1.2cqi]">{wedding.invocation.ta}</p>
          <Gopuram className="mt-[3cqi] w-[34cqi] @3xl:mt-[1.5cqi] @3xl:w-[13cqi]" />
          <p className="eyebrow mt-[4cqi] text-[2.4cqi] text-gold-700 @3xl:mt-[2cqi] @3xl:text-[1cqi]">Together with their families</p>
          <p className="mt-[1.5cqi] font-script text-[13cqi] leading-[1.05] text-zari @3xl:text-[6.2cqi]">Chaaru & Dhanush</p>
          <GoldDivider variant="lotus" className="mt-[1cqi] w-[55cqi] @3xl:w-[24cqi]" animate={false} />
          <p className="mt-[2cqi] font-display text-[3.4cqi] font-semibold uppercase tracking-[0.3em] text-maroon-900 @3xl:text-[1.4cqi]">
            Monday · 1 February 2027
          </p>
          <p className="font-display text-[3.6cqi] font-light italic text-ink-900/80 @3xl:text-[1.6cqi]">{wedding.tagline.en}</p>
          <GoldButton className="mt-[5cqi] @3xl:mt-[2.5cqi]" tabIndex={-1}>
            Open invitation
          </GoldButton>
        </div>
        <ZariBorder variant="zari" />
      </div>
    </div>
  )
}
