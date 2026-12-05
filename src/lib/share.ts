import { wedding } from '@/content/wedding'

export function shareMessage(url: string): string {
  return [
    `${wedding.invocation.en} 🙏`,
    `You are warmly invited to the wedding of ${wedding.bride.name.en} & ${wedding.groom.name.en}.`,
    `Muhurtham: ${wedding.events[1].dateLabel.en}, ${wedding.events[1].timeLabel.en}`,
    `Reception: ${wedding.events[0].dateLabel.en}, ${wedding.events[0].timeLabel.en}`,
    `${wedding.venue.name.en}, ${wedding.venue.locality.en}, ${wedding.venue.city.en}`,
    url,
  ].join('\n')
}

export function whatsappUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}

/** Native share sheet on phones, WhatsApp link otherwise. Returns true if the native sheet was used. */
export async function shareInvitation(url: string): Promise<boolean> {
  const text = shareMessage(url)
  if (typeof navigator !== 'undefined' && 'share' in navigator) {
    try {
      await navigator.share({ title: wedding.coupleLine.en, text, url })
      return true
    } catch {
      /* fall through to WhatsApp */
    }
  }
  window.open(whatsappUrl(text), '_blank', 'noopener')
  return false
}
