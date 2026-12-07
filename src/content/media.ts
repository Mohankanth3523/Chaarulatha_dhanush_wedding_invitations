/**
 * Photographs used on the site. Files live in public/images/ and are credited
 * in public/images/credits.json. Replace any of them by keeping the same file name.
 */
export interface Photo {
  src: string
  alt: string
}

const img = (file: string, alt: string): Photo => ({ src: `${import.meta.env.BASE_URL}images/${file}`, alt })

export const photos = {
  heroGopuram: img('hero-gopuram.jpg', 'A colourful South Indian temple gopuram glowing in the morning light'),
  gopuramPortrait: img('gopuram-portrait.jpg', 'A painted temple tower rising against the sky'),
  templePillars: img('temple-pillars.jpg', 'Carved stone pillars of a temple mandapam in warm light'),
  brassLamp: img('brass-lamp.jpg', 'Lit brass oil lamps glowing in the dark'),
  jasmine: img('jasmine.jpg', 'Fresh jasmine flowers'),
  marigold: img('marigold.jpg', 'Bright marigold garlands'),
  bananaLeaf: img('banana-leaf.jpg', 'Fresh green banana leaves'),
  kolam: img('kolam.jpg', 'A colourful kolam drawn on the floor'),
  silk: img('silk.jpg', 'Kanjeevaram silk with a gold zari border'),
  weddingDecor: img('wedding-decor.jpg', 'A South Indian wedding mandap decorated with flowers'),
  thali: img('thali-rings.jpg', 'Traditional gold wedding jewellery'),
  eveningLights: img('evening-lights.jpg', 'Festive evening lights and lamps'),
} as const

export const music = `${import.meta.env.BASE_URL}audio/bgm.mp3`
