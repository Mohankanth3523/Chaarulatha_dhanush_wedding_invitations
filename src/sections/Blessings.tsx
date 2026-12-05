import { Heart, Share2 } from 'lucide-react'
import { BananaPlant, BrassLamp, GoldDivider, JasmineGarland, MonogramWreath, PillaiyarSuzhi } from '@/components/ornaments'
import { GoldButton } from '@/components/ui/GoldButton'
import { wedding } from '@/content/wedding'
import { useLang } from '@/hooks/useLang'
import { shareInvitation } from '@/lib/share'

export function Blessings() {
  const { lang, t } = useLang()
  return (
    <footer id="blessings" className="bg-night relative overflow-hidden text-ivory-50">
      <JasmineGarland className="absolute inset-x-0 top-0 z-10" />
      <BananaPlant className="absolute -left-16 bottom-0 w-32 opacity-90 sm:-left-12 sm:w-72 lg:left-0 lg:w-96" />
      <BananaPlant className="absolute -right-16 bottom-0 w-32 opacity-90 sm:-right-12 sm:w-72 lg:right-0 lg:w-96" flip />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 pb-56 pt-36 text-center sm:pb-24">
        <PillaiyarSuzhi className="text-gold-400" />
        <BrassLamp className="mt-6 w-10 text-gold-400" />
        <p className="eyebrow mt-6 text-gold-400">{lang === 'ta' ? 'ஆசீர்வாதம்' : 'With Blessings'}</p>
        <p className={lang === 'ta' ? 'tamil mt-5 text-2xl leading-relaxed' : 'mt-5 font-display text-display-md font-light italic leading-snug'}>
          {t(wedding.blessingsRequest)}
        </p>
        <GoldDivider variant="lamp" className="mt-8 text-gold-400" animate={false} />
        <dl className="mt-8 grid gap-8 sm:grid-cols-2">
          <div>
            <dt className="eyebrow text-gold-400/80">{lang === 'ta' ? 'அழைப்பவர்கள்' : 'Invited by'}</dt>
            <dd className="mt-2 font-display text-xl">{t(wedding.hosts.invitedBy)}</dd>
          </div>
          <div>
            <dt className="eyebrow text-gold-400/80">{lang === 'ta' ? 'தங்கள் வரவை எதிர்நோக்கும்' : 'Awaiting your presence'}</dt>
            <dd className="mt-2 font-display text-xl">{t(wedding.hosts.awaitingYou)}</dd>
          </div>
        </dl>
        <MonogramWreath className="mt-12 w-28" tone="text-gold-400" />
        <p className="mt-4 font-script text-script-lg text-zari">{lang === 'ta' ? t(wedding.coupleLine) : 'Chaaru & Dhanush'}</p>
        <GoldButton
          className="mt-10"
          variant="night"
          icon={<Share2 size={16} strokeWidth={1.25} />}
          onClick={() => void shareInvitation(window.location.href)}
        >
          {lang === 'ta' ? 'அழைப்பைப் பகிர்' : 'Share the invitation'}
        </GoldButton>
        <p className="mt-16 text-base tracking-[0.2em] text-ivory-50/70">31 · 01 · 2027 — 01 · 02 · 2027 · CHENNAI</p>
        <p className="mt-10 border-t border-gold-400/25 pt-6 font-display text-lg tracking-[0.12em] text-ivory-50/75">
          Made with <Heart size={15} strokeWidth={0} fill="currentColor" className="inline -mt-0.5 text-saffron-500" aria-label="love" /> by{' '}
          <span className="font-semibold text-gold-400">Mkzora</span>{' '}
          <a href="tel:+918838935124" className="text-ivory-50/80 underline decoration-gold-400/40 underline-offset-4 hover:text-gold-400">
            (8838935124)
          </a>
        </p>
      </div>
    </footer>
  )
}
