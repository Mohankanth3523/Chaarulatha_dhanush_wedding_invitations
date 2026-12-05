import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { colors } from '@/theme/tokens'

interface PetalsProps {
  /** Seconds to keep spawning petals. */
  duration?: number
  count?: number
  /** Only white jasmine petals. */
  jasmine?: boolean
}

interface Petal {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  rot: number
  vr: number
  color: string
  sway: number
}

const palette = [colors.ivory50, colors.ivory50, colors.saffron500, colors.vermilion500, colors.gold400]

/** A one-time shower of jasmine, marigold and rose petals drawn on a canvas. */
export function Petals({ duration = 7, count = 70, jasmine = false }: PetalsProps) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
    }
    resize()
    window.addEventListener('resize', resize)
    const W = () => canvas.width
    const H = () => canvas.height
    const spawn = (): Petal => ({
      x: Math.random() * W(),
      y: -20 * dpr - Math.random() * H() * 0.6,
      r: (5 + Math.random() * 6) * dpr,
      vy: (0.6 + Math.random() * 1.1) * dpr,
      vx: (Math.random() - 0.5) * 0.4 * dpr,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.04,
      color: jasmine ? (Math.random() < 0.85 ? colors.ivory50 : colors.champagne200) : (palette[Math.floor(Math.random() * palette.length)] ?? colors.ivory50),
      sway: Math.random() * Math.PI * 2,
    })
    const petals: Petal[] = Array.from({ length: count }, spawn)
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const elapsed = (now - start) / 1000
      ctx.clearRect(0, 0, W(), H())
      let alive = 0
      for (const p of petals) {
        p.sway += 0.02
        p.x += p.vx + Math.sin(p.sway) * 0.5 * dpr
        p.y += p.vy
        p.rot += p.vr
        if (p.y > H() + 20 * dpr) {
          if (elapsed < duration) Object.assign(p, spawn(), { y: -20 * dpr })
          else continue
        }
        alive++
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.globalAlpha = 0.92
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.ellipse(0, 0, p.r * 0.55, p.r, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
      if (alive > 0) raf = requestAnimationFrame(tick)
      else ctx.clearRect(0, 0, W(), H())
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [reduce, duration, count, jasmine])

  if (reduce) return null
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[60] h-full w-full" aria-hidden="true" />
}
