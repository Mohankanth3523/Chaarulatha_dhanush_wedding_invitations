import { extendTailwindMerge } from 'tailwind-merge'

/** tailwind-merge taught about our custom font-size tokens, so `text-display-md` and `text-gold-700` don't collide. */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [{ text: ['names', 'script-xl', 'script-lg', 'display-xl', 'display-lg', 'display-md', 'eyebrow'] }],
    },
  },
})

/** Join class names, skipping falsy values; later classes win over conflicting earlier ones. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return twMerge(parts.filter(Boolean).join(' '))
}
