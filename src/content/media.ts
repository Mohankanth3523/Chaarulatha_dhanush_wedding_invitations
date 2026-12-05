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

const g = (n: number, alt: string): Photo => img(`gallery/g${String(n).padStart(2, '0')}.jpg`, alt)

/** Gallery photos are used only here, never elsewhere on the page. */
export const gallery: Photo[] = [
  g(7, 'Colourful painted sculptures on a South Indian temple gopuram'),
  g(1, "A bride's hands with intricate mehendi and gold bangles"),
  g(4, 'Rows of brass temple bells on bright orange threads'),
  g(6, 'A stack of silk sarees with gold zari borders'),
  g(8, 'A pookolam made of yellow and red flower petals'),
  g(2, 'A South Indian wedding feast served on a banana leaf'),
  g(10, 'Jasmine and rose garlands hanging at a flower market'),
  g(3, 'A coconut kalash with flowers, bananas, betel leaf and areca nuts'),
  g(5, 'A brass vessel full of floating flower petals'),
  g(9, 'Hands playing the thavil drum'),
  photos.bananaLeaf,
  photos.kolam,
]
