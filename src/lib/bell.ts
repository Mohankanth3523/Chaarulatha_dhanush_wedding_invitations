/**
 * A soft temple bell, synthesised with the Web Audio API (no sound file needed).
 * Brass bells ring with a few inharmonic partials that fade at different rates.
 * Only call this from a user gesture: browsers block audio before one.
 */
export function ringTempleBell(volume = 0.32): void {
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctx) return
  const ctx = new Ctx()
  const master = ctx.createGain()
  master.gain.value = volume
  master.connect(ctx.destination)

  const strike = (at: number, base: number, level: number) => {
    const partials: Array<[ratio: number, amp: number, decay: number]> = [
      [0.5, 0.35, 5.5], // hum
      [1, 1, 4.2], // fundamental
      [2.01, 0.45, 2.8],
      [2.76, 0.32, 2.2],
      [5.4, 0.16, 1.2],
      [8.93, 0.08, 0.7],
    ]
    for (const [ratio, amp, decay] of partials) {
      const osc = ctx.createOscillator()
      const g = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = base * ratio
      // slight beating, as in a real bell
      osc.detune.value = (Math.random() - 0.5) * 6
      g.gain.setValueAtTime(0.0001, at)
      g.gain.exponentialRampToValueAtTime(amp * level, at + 0.006)
      g.gain.exponentialRampToValueAtTime(0.0001, at + decay)
      osc.connect(g).connect(master)
      osc.start(at)
      osc.stop(at + decay + 0.1)
    }
  }
  const now = ctx.currentTime
  strike(now + 0.02, 523, 1)
  strike(now + 1.15, 523, 0.55)
  window.setTimeout(() => void ctx.close(), 7500)
}
