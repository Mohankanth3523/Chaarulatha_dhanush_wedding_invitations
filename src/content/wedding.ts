import type { WeddingContent } from './types'

/**
 * Single source of truth for every wedding detail on the site.
 * Names, dates, places and the Tamil invitation text are transcribed from the
 * four printed invitation cards. Tamil versions of the English taglines
 * (coupleLine, tagline, journeyLine, newBeginnings) are new translations and
 * should be reviewed by the family.
 * Components must read from here; never hard-code names, dates or places.
 *
 * Open item: the host's name is printed "S. Chanthosh" on the English card and
 * "S. சந்தோஷ்" (Santhosh) on the Tamil card. "Santhosh" is used until confirmed.
 */
export const wedding = {
  invocation: { en: 'Sri Ramajeyam', ta: 'ஸ்ரீ ராமஜெயம்' },
  title: { en: 'Wedding Invitation', ta: 'திருமண அழைப்பிதழ்' },
  coupleLine: { en: 'Chaaru weds Dhanush', ta: 'சாரு – தனுஷ்' },
  tagline: { en: 'Celebrating Love & Happiness', ta: 'அன்பும் மகிழ்ச்சியும் கொண்டாடுவோம்' },
  journeyLine: {
    en: 'A Journey of Love and a Lifetime of Togetherness',
    ta: 'அன்பின் பயணம், வாழ்நாள் இணைப்பு',
  },
  welcome: {
    en: 'With immense happiness and gratitude, we warmly invite you and your family to celebrate the wedding of',
    ta: 'அன்புடையீர்,',
  },
  newBeginnings: {
    en: 'As they begin their beautiful journey, embracing new beginnings.',
    ta: 'புதிய தொடக்கத்தை நோக்கி அவர்களின் அழகிய பயணம்.',
  },
  blessingsRequest: {
    en: 'Your presence and blessings will make this celebration even more special.',
    ta: 'தாங்கள் சுற்றமும் நட்பும் சூழ வருகை தந்து மணமக்களை ஆசீர்வதிக்குமாறு அன்புடன் கேட்டுக்கொள்கிறோம்.',
  },

  bride: {
    name: { en: 'S. Chaaru Latha', ta: 'S. சாருலதா' },
    shortName: { en: 'Chaaru', ta: 'சாரு' },
    qualifications: 'B.Des (Fashion), M.Mgt.',
    relation: { en: 'Daughter of', ta: 'குமாரத்தி' },
    parents: { en: 'S. Sridhar and S. Kokila', ta: 'திரு. S. ஸ்ரீதர் – திருமதி. S. கோகிலா' },
    grandparents: { en: 'G. Santhanam and S. Anusuya', ta: 'திரு. G. சந்தானம் – திருமதி. S. அனுசுயா' },
    nativePlace: { en: 'Melpettai, Tindivanam · Chromepet, Chennai', ta: 'திண்டிவனம், மேல்பேட்டை · சென்னை குரோம்பேட்டை' },
  },

  groom: {
    name: { en: 'R. Dhanush', ta: 'R. தனுஷ்' },
    shortName: { en: 'Dhanush', ta: 'தனுஷ்' },
    qualifications: 'B.Tech (Aero), M.Mgt.',
    relation: { en: 'Son of', ta: 'குமாரன்' },
    parents: { en: 'K. Rajavel and R. Geetha', ta: 'திரு. K. ராஜவேல் – திருமதி. R. கீதா' },
    grandparents: {
      en: '(Late) V. Kannan and K. Bakyalakshmi',
      ta: 'லேட் திரு. V. கண்ணன் – திருமதி. K. பாக்கியலட்சுமி',
    },
    nativePlace: { en: 'Kottur, Thiruvarur · Valasaravakkam, Chennai', ta: 'திருவாரூர், கோட்டூர் · சென்னை வளசரவாக்கம்' },
  },

  events: [
    {
      id: 'reception',
      title: { en: 'Reception', ta: 'வரவேற்பு' },
      start: '2027-01-31T18:00:00+05:30',
      dateLabel: { en: 'Sunday, 31 January 2027', ta: '31.01.2027, ஞாயிறு' },
      timeLabel: { en: '6:00 PM onwards', ta: 'மாலை 6 மணிக்குமேல்' },
    },
    {
      id: 'muhurtham',
      title: { en: 'Muhurtham', ta: 'முகூர்த்தம்' },
      start: '2027-02-01T06:00:00+05:30',
      end: '2027-02-01T07:30:00+05:30',
      dateLabel: { en: 'Monday, 1 February 2027', ta: '01.02.2027, திங்கள்கிழமை' },
      timeLabel: { en: '6:00 AM to 7:30 AM', ta: 'காலை 6.00 – 7.30 மணி' },
      note: { en: 'Kumbha Lagnam', ta: 'கும்ப லக்னம்' },
    },
  ],
  countdownTarget: '2027-02-01T06:00:00+05:30',
  auspiciousDetails: {
    en: 'Parabhava year, Thai 18 · Anusham Nakshatram · Siddha Yogam · Kumbha Lagnam',
    ta: 'பராபவ வருடம் தை 18 · அனுஷம் நட்சத்திரம் · சித்தயோகம் · கும்ப லக்னம்',
  },

  venue: {
    name: { en: 'Sree Varaaham Marriage Hall', ta: 'ஸ்ரீ வராஹம் ஹால்' },
    locality: { en: 'Koyambedu', ta: 'கோயம்பேடு' },
    city: { en: 'Chennai', ta: 'சென்னை' },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sree+Varaaham+Hall+Koyambedu+Chennai',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Sree+Varaaham+Hall+Koyambedu+Chennai',
    embedQuery: 'Sree Varaaham Hall, Koyambedu, Chennai',
  },

  hosts: {
    invitedBy: { en: 'S. Sridhar and S. Kokila', ta: 'S. ஸ்ரீதர் – S. கோகிலா' },
    awaitingYou: { en: 'S. Santhosh, B.Tech, M.Sc.', ta: 'S. சந்தோஷ் B.Tech. M.Sc.' },
  },

  tamilInvitation: {
    salutation: 'அன்புடையீர்,',
    muhurthamLine:
      'நிகழும் பராபவ வருடம் தை மாதம் 18ம் தேதி (01.02.2027) திங்கள்கிழமை, அனுஷம் நட்சத்திரம், சித்தயோகம் கூடிய சுபதினத்தில் காலை 6.00 மணிக்குமேல் 7.30 மணிக்குள் கும்ப லக்னத்தில்',
    brideBlock: [
      'திண்டிவனம், மேல்பேட்டை',
      'திரு. G. சந்தானம் – திருமதி. S. அனுசுயா',
      'அவர்களின் பௌத்திரியும் சென்னை குரோம்பேட்டை',
      'திரு. S. ஸ்ரீதர் – திருமதி. S. கோகிலா இவர்களின்',
      'குமாரத்தியுமான திருவளர்செல்வி',
      'S. சாருலதா',
      'என்கிற கன்னிகைக்கும்',
    ],
    groomBlock: [
      'திருவாரூர், கோட்டூர்',
      'லேட் திரு. V. கண்ணன் – திருமதி. K. பாக்கியலட்சுமி',
      'அவர்களின் பௌத்திரனும் சென்னை வளசரவாக்கம்',
      'திரு. K. ராஜவேல் – திருமதி. R. கீதா இவர்களின்',
      'குமாரனுமான திருவளர்செல்வன்',
      'R. தனுஷ்',
      'என்கிற வரனுக்கும்',
    ],
    closing:
      'பெரியோர்களால் நிச்சயிக்கப்பட்டு மேற்படி திருமணம் சென்னை கோயம்பேடு ஸ்ரீ வராஹம் ஹாலில் நடைபெறவுள்ளதால் தாங்கள் சுற்றமும் நட்பும் சூழ வருகை தந்து மணமக்களை ஆசீர்வதிக்குமாறு அன்புடன் கேட்டுக்கொள்கிறோம்.',
  },

  monogram: 'cd',
  timezone: 'Asia/Kolkata',
} as const satisfies WeddingContent

export type Wedding = typeof wedding
