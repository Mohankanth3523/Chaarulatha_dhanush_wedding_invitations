import type { Bilingual } from './types'

/**
 * Andal's Nachiyar Thirumozhi 6.2 (from "Vaaranam Aayiram", sung at Tamil weddings).
 * The verse is an ancient public-domain text; the Tamil meaning and the English
 * rendering are our own and can be edited freely.
 */
export const andal = {
  source: { en: 'Nachiyar Thirumozhi 6.2 · Andal', ta: 'நாச்சியார் திருமொழி 6.2 · ஆண்டாள்' } satisfies Bilingual,
  tamil: [
    'மத்தளம் கொட்ட வரி சங்கம் நின்றூத',
    'முத்துடைத் தாமம் நிரை தாழ்ந்த பந்தற்கீழ்',
    'மைத்துனன் நம்பி மதுசூதன் வந்து என்னைக்',
    'கைத்தலம் பற்றக் கனாக் கண்டேன் தோழீ! நான்',
  ],
  meaning:
    'தோழி! மத்தளங்கள் முழங்க, வரிசங்குகள் ஓயாமல் ஒலிக்க, முத்து மாலைகள் வரிசையாகத் தொங்கும் மணப்பந்தலின் கீழ், என் மைத்துனனும் நற்பண்புகள் நிறைந்தவனுமான மதுசூதனன் வந்து என் கரம் பற்றினான். இதை நான் கனவில் கண்டேன்.',
  english: [
    'The maddalam drums were beating,',
    'the spiralled conches sounding without pause;',
    'beneath a pandal hung with rows of pearl garlands,',
    'Madhusudhan, my beloved, came and took my hand.',
    'This, my friend, is the dream I saw.',
  ],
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
