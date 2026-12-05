import type { WeddingEvent } from '@/content/types'
import { wedding } from '@/content/wedding'

const stamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

/** Events marked "onwards" get a 4-hour block in calendars. */
function endOf(e: WeddingEvent): string {
  return e.end ?? new Date(new Date(e.start).getTime() + 4 * 3600 * 1000).toISOString()
}

const location = () => `${wedding.venue.name.en}, ${wedding.venue.locality.en}, ${wedding.venue.city.en}`

export function googleCalendarUrl(e: WeddingEvent): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${e.title.en} · ${wedding.coupleLine.en}`,
    dates: `${stamp(e.start)}/${stamp(endOf(e))}`,
    details: `${wedding.coupleLine.en} · ${wedding.tagline.en}`,
    location: location(),
    ctz: wedding.timezone,
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

/** A data: URL for an .ics file (Apple Calendar, Outlook). */
export function icsDataUrl(e: WeddingEvent): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Chaaru weds Dhanush//EN',
    'BEGIN:VEVENT',
    `UID:${e.id}-2027@chaaru-dhanush`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    `DTSTART:${stamp(e.start)}`,
    `DTEND:${stamp(endOf(e))}`,
    `SUMMARY:${e.title.en} · ${wedding.coupleLine.en}`,
    `LOCATION:${location().replace(/,/g, '\\,')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`
}
