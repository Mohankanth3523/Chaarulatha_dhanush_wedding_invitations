# Chaaru & Dhanush · Wedding Invitation

"The Temple Courtyard at Dawn": a luxury South Indian wedding invitation site.
React + TypeScript (strict) + Vite + Tailwind CSS v4 + Framer Motion + Lucide.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173  (design system preview)
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
npm run lint
```

Requires Node.js 20.19+ (22 LTS recommended).

## Where things live

| Path | What |
| --- | --- |
| `src/content/wedding.ts` | Every name, date, venue and invitation line (English + Tamil). Edit content here only. |
| `src/content/types.ts` | Types for the content file. |
| `src/index.css` | Design tokens (`@theme`): the 9 colours, 4 fonts, fluid type scale, easings. |
| `src/theme/tokens.ts` | The same colours for SVG code, plus palette metadata. |
| `src/theme/motion.ts` | Framer Motion presets: fadeIn, riseIn, scaleIn, float, sway, sectionReveal, drawLine. |
| `src/theme/fonts.ts` | Self-hosted fonts (Great Vibes, Cormorant Garamond, Lora, Noto Serif Tamil). |
| `src/components/ornaments/` | SVG kit: GoldDivider, Kolam, BrassLamp, TraditionalBorder, TempleFrame, MonogramWreath, BananaLeaf, Jasmine, JasmineGarland, PillaiyarSuzhi. |
| `src/components/ui/` | GoldButton, LanguageToggle, SectionHeading. |
| `src/components/layout/Reveal.tsx` | Scroll reveal that respects reduced motion. |
| `src/pages/DesignPreview.tsx` | Phase 1 design system preview page. |

## Rules

- Only the nine colour tokens are allowed. No raw hex in components.
- Text on red uses `ivory-50` or `gold-400`; long text sits on ivory panels.
- Animate only opacity and transform; nothing bounces; `prefers-reduced-motion` is respected.
- Touch targets are at least 44px; SVG icons only.

## Deploy (Cloudflare Pages)

Build command `npm run build`, output directory `dist`. `public/_headers` sets long caching for hashed assets.
