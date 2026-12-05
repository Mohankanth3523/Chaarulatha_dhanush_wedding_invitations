import type { Transition, Variants } from 'framer-motion'

/**
 * Motion presets · slow, graceful, never bouncy.
 * Durations are chosen by distance and importance, not one value for all.
 * Only opacity and transform are animated. Reduced-motion users get
 * opacity-only versions automatically via <MotionConfig reducedMotion="user">
 * and the `reduced` helpers below.
 */

type Bezier = [number, number, number, number]

export const ease: { temple: Bezier; silk: Bezier } = {
  /** Long, soft deceleration for entrances. */
  temple: [0.22, 1, 0.36, 1],
  /** Symmetric ease for loops and section changes. */
  silk: [0.45, 0, 0.2, 1],
}

export const duration = {
  tap: 0.15,
  quick: 0.35,
  reveal: 0.8,
  slow: 1.2,
  cinematic: 1.8,
} as const

const t = (d: number, delay = 0, e: Bezier = ease.temple): Transition => ({
  duration: d,
  delay,
  ease: e,
})

/** 1. Slow fade-in */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: t(duration.slow) },
}

/** 2. Gentle upward reveal (24px) */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: t(duration.reveal) },
}

/** 3. Elegant scale transition (from 96%) */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: t(duration.slow) },
}

/** Parent that reveals children one after another. */
export const stagger = (gap = 0.12, delayChildren = 0.1): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren } },
})

/** 4. Soft floating decoration (lamps, petals, ornaments). Use with animate="float". */
export const float = (distance = 6, seconds = 6): Variants => ({
  rest: { y: 0, rotate: 0 },
  float: {
    y: [0, -distance, 0],
    rotate: [0, 0.6, 0],
    transition: { duration: seconds, ease: ease.silk, repeat: Infinity },
  },
})

/** Gentle sway for foliage at the frame edges. */
export const sway = (degrees = 1.5, seconds = 8): Variants => ({
  rest: { rotate: 0 },
  float: {
    rotate: [0, degrees, 0, -degrees * 0.6, 0],
    transition: { duration: seconds, ease: 'easeInOut', repeat: Infinity },
  },
})

/** 5. Smooth section transition (whole section fades and settles). */
export const sectionReveal: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { ...t(duration.slow), when: 'beforeChildren', staggerChildren: 0.12 },
  },
}

/** Draw an SVG stroke (kolam lines, dividers). Apply to <motion.path>. */
export const drawLine = (seconds = 2.4, delay = 0): Variants => ({
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { pathLength: t(seconds, delay, ease.silk), opacity: t(0.4, delay) },
  },
})

/** Reduced-motion fallback: opacity only, quicker. */
export const reducedFade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: t(duration.quick) },
}

/** Default viewport settings for scroll reveals. */
export const inView = { once: true, amount: 'some', margin: '0px 0px -12% 0px' } as const

/** Tap / hover feedback for interactive elements (no layout shift). */
export const pressable = {
  whileHover: { y: -1 },
  whileTap: { scale: 0.98 },
  transition: t(duration.tap),
} as const
