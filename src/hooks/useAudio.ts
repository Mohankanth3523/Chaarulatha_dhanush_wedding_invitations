import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Background music that only starts after a tap (browsers block autoplay).
 * Fades in and out; remembers if the guest muted it.
 */
export function useAudio(src: string) {
  const ref = useRef<HTMLAudioElement | null>(null)
  const [playing, setPlaying] = useState(false)
  const [available, setAvailable] = useState(true)

  useEffect(() => {
    const audio = new Audio(src)
    audio.loop = true
    audio.preload = 'none'
    audio.volume = 0
    audio.addEventListener('error', () => setAvailable(false))
    ref.current = audio
    return () => {
      audio.pause()
      ref.current = null
    }
  }, [src])

  const fade = (audio: HTMLAudioElement, to: number, done?: () => void) => {
    const step = (to - audio.volume) / 20
    let n = 0
    const id = window.setInterval(() => {
      n++
      audio.volume = Math.min(1, Math.max(0, audio.volume + step))
      if (n >= 20) {
        window.clearInterval(id)
        done?.()
      }
    }, 60)
  }

  const play = useCallback(async () => {
    const audio = ref.current
    if (!audio) return
    try {
      await audio.play()
      setPlaying(true)
      fade(audio, 0.55)
    } catch {
      setAvailable(false)
    }
  }, [])

  const pause = useCallback(() => {
    const audio = ref.current
    if (!audio) return
    fade(audio, 0, () => audio.pause())
    setPlaying(false)
  }, [])

  const toggle = useCallback(() => (playing ? pause() : void play()), [playing, pause, play])

  return { playing, available, play, pause, toggle }
}
