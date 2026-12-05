/** A string shown in both languages. */
export interface Bilingual {
  en: string
  ta: string
}

export type Lang = keyof Bilingual

export interface Person {
  name: Bilingual
  /** Short first name used in "Chaaru weds Dhanush". */
  shortName: Bilingual
  qualifications: string
  parents: Bilingual
  grandparents: Bilingual
  nativePlace: Bilingual
  /** e.g. "Daughter of", "Son of" */
  relation: Bilingual
}

export interface WeddingEvent {
  id: 'reception' | 'muhurtham'
  title: Bilingual
  /** ISO-8601 with IST offset. */
  start: string
  /** ISO-8601 with IST offset. Omitted when the card says "onwards". */
  end?: string
  dateLabel: Bilingual
  timeLabel: Bilingual
  note?: Bilingual
}

export interface Venue {
  name: Bilingual
  locality: Bilingual
  city: Bilingual
  /** Google Maps search URL. Replace with the exact link from the card's QR when available. */
  mapsUrl: string
  directionsUrl: string
  embedQuery: string
}

export interface WeddingContent {
  invocation: Bilingual
  title: Bilingual
  coupleLine: Bilingual
  tagline: Bilingual
  journeyLine: Bilingual
  welcome: Bilingual
  newBeginnings: Bilingual
  blessingsRequest: Bilingual
  bride: Person
  groom: Person
  events: readonly [WeddingEvent, WeddingEvent]
  /** The Muhurtham moment the countdown targets. */
  countdownTarget: string
  auspiciousDetails: Bilingual
  venue: Venue
  hosts: {
    invitedBy: Bilingual
    awaitingYou: Bilingual
  }
  tamilInvitation: {
    salutation: string
    muhurthamLine: string
    brideBlock: readonly string[]
    groomBlock: readonly string[]
    closing: string
  }
  monogram: string
  timezone: 'Asia/Kolkata'
}
