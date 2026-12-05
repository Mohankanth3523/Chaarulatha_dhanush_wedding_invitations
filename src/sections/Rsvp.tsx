import { Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Kolam } from '@/components/ornaments'
import { GoldButton } from '@/components/ui/GoldButton'
import { wedding } from '@/content/wedding'
import { useLang } from '@/hooks/useLang'
import { whatsappUrl } from '@/lib/share'
import { Section } from './Section'

/**
 * RSVP composes a WhatsApp message for now. Set FAMILY_WHATSAPP (country code,
 * digits only, e.g. "919876543210") to send it straight to the family.
 */
const FAMILY_WHATSAPP = ''

const field =
  'mt-2 w-full border-0 border-b border-gold-400/60 bg-transparent px-0 py-3 text-lg text-ivory-50 placeholder:text-ivory-50/45 focus:border-gold-400 focus:outline-none focus:ring-0'

export function Rsvp() {
  const { lang } = useLang()
  const ta = lang === 'ta'
  const [name, setName] = useState('')
  const [guests, setGuests] = useState('2')
  const [attending, setAttending] = useState<'both' | 'reception' | 'muhurtham' | 'no'>('both')
  const [message, setMessage] = useState('')

  const options = [
    { id: 'both', en: 'Both celebrations', ta: 'இரண்டு நிகழ்வுகளும்' },
    { id: 'reception', en: 'Reception only', ta: 'வரவேற்பு மட்டும்' },
    { id: 'muhurtham', en: 'Muhurtham only', ta: 'முகூர்த்தம் மட்டும்' },
    { id: 'no', en: 'Sending blessings from afar', ta: 'தொலைவிலிருந்து ஆசீர்வதிக்கிறேன்' },
  ] as const

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const choice = options.find((o) => o.id === attending)?.en ?? ''
    const text = [
      `RSVP for ${wedding.coupleLine.en}`,
      `Name: ${name.trim()}`,
      attending === 'no' ? 'Unable to attend, sending blessings' : `Attending: ${choice} · Guests: ${guests}`,
      message.trim() && `Wishes: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')
    const url = FAMILY_WHATSAPP ? `https://wa.me/${FAMILY_WHATSAPP}?text=${encodeURIComponent(text)}` : whatsappUrl(text)
    window.open(url, '_blank', 'noopener')
  }

  return (
    <Section
      id="rsvp"
      tone="bright"
      garland
      eyebrow={ta ? 'வருகை' : 'RSVP'}
      title={ta ? 'உங்கள் வருகையை உறுதிசெய்யுங்கள்' : 'Will You Join Us?'}
      intro={ta ? 'உங்கள் வருகை எங்களுக்குப் பெருமகிழ்ச்சி.' : 'Kindly let the family know if you can join us.'}
      className="overflow-hidden"
    >
      <Kolam variant="lotus" className="pointer-events-none absolute -right-24 -top-40 w-[28rem] text-gold-400/15" animate={false} />
      <form onSubmit={submit} className="relative mx-auto max-w-xl border border-gold-400/40 bg-vermilion-500/60 p-7 backdrop-blur-sm sm:p-10">
        <label className="block">
          <span className="eyebrow text-gold-400">{ta ? 'பெயர்' : 'Your name'}</span>
          <input required value={name} onChange={(e) => setName(e.target.value)} className={field} placeholder={ta ? 'உங்கள் பெயர்' : 'Full name'} autoComplete="name" />
        </label>
        <fieldset className="mt-8">
          <legend className="eyebrow text-gold-400">{ta ? 'கலந்துகொள்வது' : 'Attending'}</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {options.map((o) => (
              <label key={o.id} className="flex min-h-11 cursor-pointer items-center gap-3 border border-gold-400/30 px-4 py-2 text-ivory-50 has-[:checked]:border-gold-400 has-[:checked]:bg-ivory-50/10">
                <input type="radio" name="attending" value={o.id} checked={attending === o.id} onChange={() => setAttending(o.id)} className="accent-[#dcc38c]" />
                <span className={ta ? 'tamil text-base' : 'text-base'}>{ta ? o.ta : o.en}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {attending !== 'no' && (
          <label className="mt-8 block">
            <span className="eyebrow text-gold-400">{ta ? 'விருந்தினர் எண்ணிக்கை' : 'Number of guests'}</span>
            <select value={guests} onChange={(e) => setGuests(e.target.value)} className={`${field} [&>option]:text-ink-900`}>
              {['1', '2', '3', '4', '5', '6+'].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </label>
        )}
        <label className="mt-8 block">
          <span className="eyebrow text-gold-400">{ta ? 'வாழ்த்துகள்' : 'Your blessings'}</span>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3} className={`${field} resize-none`} placeholder={ta ? 'மணமக்களுக்கு ஒரு வாழ்த்து…' : 'A few words for the couple…'} />
        </label>
        <div className="mt-10 flex justify-center">
          <GoldButton type="submit" variant="night" size="lg" icon={<Send size={16} strokeWidth={1.25} />}>
            {ta ? 'வாட்ஸ்அப்பில் அனுப்பு' : 'Send via WhatsApp'}
          </GoldButton>
        </div>
      </form>
    </Section>
  )
}
