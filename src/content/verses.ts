import type { Bilingual } from './types'

/**
 * Classical Tamil verses on love and married life. Both are ancient public-domain
 * texts; the English renderings are our own and can be edited freely.
 */
export const kurunthokai = {
  source: { en: 'Kurunthokai 40 · Sembulappeyaneeraar', ta: 'குறுந்தொகை 40 · செம்புலப்பெயனீரார்' } satisfies Bilingual,
  tamil: [
    'யாயும் ஞாயும் யாரா கியரோ',
    'எந்தையும் நுந்தையும் எம்முறைக் கேளிர்',
    'யானும் நீயும் எவ்வழி யறிதும்',
    'செம்புலப் பெயனீர் போல',
    'அன்புடை நெஞ்சம் தாம்கலந் தனவே',
  ],
  english: [
    'Who is your mother to mine?',
    'How is your father kin to mine?',
    'By what path did you and I come to know each other?',
    'Yet like rain upon the red earth,',
    'our loving hearts have flowed into one.',
  ],
}

export const kural = {
  source: { en: 'Thirukkural 45', ta: 'திருக்குறள் 45' } satisfies Bilingual,
  tamil: ['அன்பும் அறனும் உடைத்தாயின் இல்வாழ்க்கை', 'பண்பும் பயனும் அது'],
  english: 'When a home holds both love and virtue, that is its grace and its reward.',
}

export const promises: Array<{ title: Bilingual; text: Bilingual }> = [
  {
    title: { en: 'Love', ta: 'அன்பு' },
    text: { en: 'To cherish one another every day of this new life.', ta: 'ஒவ்வொரு நாளும் ஒருவரையொருவர் போற்றுவோம்.' },
  },
  {
    title: { en: 'Family', ta: 'குடும்பம்' },
    text: { en: 'To honour both families as one, with respect and care.', ta: 'இரு குடும்பங்களையும் ஒன்றாக மதிப்போம்.' },
  },
  {
    title: { en: 'Togetherness', ta: 'இணைவு' },
    text: { en: 'To walk side by side through joy and every challenge.', ta: 'இன்பத்திலும் துன்பத்திலும் இணைந்து நடப்போம்.' },
  },
]
