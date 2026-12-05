/**
 * Colour tokens mirrored from src/index.css for use in SVG code.
 * Keep these in sync with the @theme block. No other colours are allowed.
 */
export const colors = {
  ivory50: '#FBF4E6',
  ivory100: '#F6EAD2',
  champagne200: '#ECD9B0',
  gold400: '#E6C46B',
  gold600: '#B8892B',
  gold700: '#85601A',
  vermilion500: '#D1262B',
  vermilion700: '#A3121C',
  saffron500: '#E8561E',
  maroon900: '#5E0B12',
  leaf700: '#2F5A2E',
  ink900: '#2E1A14',
} as const

export type ColorToken = keyof typeof colors

export interface SwatchInfo {
  token: string
  hex: string
  role: string
  tailwind: string
  textOn: 'light' | 'dark'
}

export const palette: { primary: SwatchInfo[]; secondary: SwatchInfo[] } = {
  primary: [
    { token: 'vermilion-700', hex: colors.vermilion700, role: 'Vermilion: the card red, main festive sections', tailwind: 'bg-vermilion-700', textOn: 'light' },
    { token: 'vermilion-500', hex: colors.vermilion500, role: 'Bright vermilion: highlights, RSVP', tailwind: 'bg-vermilion-500', textOn: 'light' },
    { token: 'saffron-500', hex: colors.saffron500, role: 'Saffron: marigold accents, ornaments', tailwind: 'bg-saffron-500', textOn: 'dark' },
    { token: 'maroon-900', hex: colors.maroon900, role: 'Deep maroon: night sections, buttons', tailwind: 'bg-maroon-900', textOn: 'light' },
  ],
  secondary: [
    { token: 'gold-400', hex: colors.gold400, role: 'Antique gold: lettering and lines on red', tailwind: 'bg-gold-400', textOn: 'dark' },
    { token: 'gold-600', hex: colors.gold600, role: 'Gold accent: ornaments on ivory', tailwind: 'bg-gold-600', textOn: 'dark' },
    { token: 'gold-700', hex: colors.gold700, role: 'Deep gold: small gold text on ivory', tailwind: 'bg-gold-700', textOn: 'light' },
    { token: 'ivory-50', hex: colors.ivory50, role: 'Ivory: selected content sections', tailwind: 'bg-ivory-50', textOn: 'dark' },
    { token: 'champagne-200', hex: colors.champagne200, role: 'Champagne: borders, soft fills', tailwind: 'bg-champagne-200', textOn: 'dark' },
    { token: 'leaf-700', hex: colors.leaf700, role: 'Banana leaf green: foliage only', tailwind: 'bg-leaf-700', textOn: 'light' },
    { token: 'ink-900', hex: colors.ink900, role: 'Warm ink: body text', tailwind: 'bg-ink-900', textOn: 'light' },
  ],
}
