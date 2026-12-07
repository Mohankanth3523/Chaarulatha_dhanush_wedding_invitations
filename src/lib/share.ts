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

/** The invitation banner, also used as the link-preview (Open Graph) image. */
export const ogImage = `${import.meta.env.BASE_URL}og-image-v2.jpg`

async function bannerFile(): Promise<File | null> {
  try {
    const res = await fetch(ogImage)
    if (!res.ok) return null
    return new File([await res.blob()], 'chaaru-weds-dhanush.jpg', { type: 'image/jpeg' })
  } catch {
    return null
  }
}

/**
 * Native share sheet on phones (with the invitation banner attached where the
 * browser allows it), WhatsApp link otherwise. The WhatsApp link shows the same
 * banner through the page's Open Graph preview. Returns true if the native sheet was used.
 */
export async function shareInvitation(pageUrl: string): Promise<boolean> {
  // Always share the public address, so the WhatsApp preview shows the banner.
  const site = (import.meta.env.VITE_SITE_URL as string | undefined) ?? 'https://chaarulatha-dhanush-wedding-invitations.pages.dev'
  const url = site ? `${site.replace(/\/$/, '')}/` : pageUrl
  const text = shareMessage(url)
  if (typeof navigator !== 'undefined' && 'share' in navigator) {
    const file = await bannerFile()
    const withImage: ShareData | null = file ? { title: wedding.coupleLine.en, text, files: [file] } : null
    try {
      if (withImage && navigator.canShare?.(withImage)) await navigator.share(withImage)
      else await navigator.share({ title: wedding.coupleLine.en, text, url })
      return true
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return true
      /* fall through to WhatsApp */
    }
  }
  window.open(whatsappUrl(text), '_blank', 'noopener')
  return false
}
