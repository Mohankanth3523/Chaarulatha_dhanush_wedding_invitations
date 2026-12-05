import type { Bilingual } from './types'
import { photos, type Photo } from './media'

export interface Ritual {
  title: Bilingual
  text: Bilingual
  photo: Photo
}

/**
 * Traditions many Tamil families observe on the wedding morning.
 * Families' customs differ; edit this list to match the ceremony.
 */
export const rituals: Ritual[] = [
  {
    title: { en: 'Kasi Yatra', ta: 'காசி யாத்திரை' },
    text: {
      en: 'The groom playfully sets out for a life of study in Kasi, until the bride’s father persuades him to stay and marry his daughter.',
      ta: 'மணமகன் காசிக்குப் புறப்படுவதுபோல் நடிக்க, மணமகளின் தந்தை அவரைத் தடுத்து தன் மகளை மணக்க அழைக்கிறார்.',
    },
    photo: photos.templePillars,
  },
  {
    title: { en: 'Maalai Maatral', ta: 'மாலை மாற்றல்' },
    text: {
      en: 'Bride and groom exchange flower garlands three times, lifted high by their families amid laughter.',
      ta: 'மணமக்கள் மூன்று முறை மலர் மாலைகளை மாற்றிக்கொள்கிறார்கள்; உறவினர்கள் அவர்களைத் தூக்கி மகிழ்கிறார்கள்.',
    },
    photo: photos.marigold,
  },
  {
    title: { en: 'Oonjal', ta: 'ஊஞ்சல்' },
    text: {
      en: 'The couple sit together on a swing while women of the family sing and circle coloured rice balls to ward off the evil eye.',
      ta: 'மணமக்கள் ஊஞ்சலில் அமர, பெண்கள் பாடல் பாடி வண்ணச் சாதம் சுற்றி திருஷ்டி கழிக்கிறார்கள்.',
    },
    photo: photos.jasmine,
  },
  {
    title: { en: 'Kanyadaanam', ta: 'கன்னிகாதானம்' },
    text: {
      en: 'Seated on her father’s lap, the bride is given in marriage with blessings, as the families become one.',
      ta: 'தந்தையின் மடியில் அமர்ந்த மணமகளை ஆசீர்வாதத்துடன் கன்னிகாதானம் செய்து இரு குடும்பங்களும் இணைகின்றன.',
    },
    photo: photos.silk,
  },
  {
    title: { en: 'Mangalya Dharanam', ta: 'மாங்கல்ய தாரணம்' },
    text: {
      en: 'At the auspicious moment, in Kumbha Lagnam, the groom ties the sacred thali to the sound of the nadaswaram and the blessings of all.',
      ta: 'கும்ப லக்ன சுப முகூர்த்தத்தில், நாதஸ்வர இசையுடன், அனைவரின் ஆசீர்வாதத்தில் மணமகன் திருமாங்கல்யம் அணிவிக்கிறார்.',
    },
    photo: photos.thali,
  },
  {
    title: { en: 'Saptapadi', ta: 'சப்தபதி' },
    text: {
      en: 'Hand in hand, the couple take seven steps around the sacred fire, each step a promise for their life together.',
      ta: 'அக்னியைச் சுற்றி கைகோர்த்து ஏழு அடிகள்; ஒவ்வொரு அடியும் வாழ்நாள் வாக்குறுதி.',
    },
    photo: photos.brassLamp,
  },
]
