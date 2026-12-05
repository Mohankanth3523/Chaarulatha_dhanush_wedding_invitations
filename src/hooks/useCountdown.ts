import { useEffect, useState } from 'react'

export interface Countdown {
  days: number
  hours: number
  minutes: number
  seconds: number
  done: boolean
}

function diff(target: number): Countdown {
  const ms = Math.max(0, target - Date.now())
  const s = Math.floor(ms / 1000)
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    done: ms === 0,
  }
}

/** Live countdown to an ISO date-time (with offset). Updates every second. */
export function useCountdown(iso: string): Countdown {
  const target = new Date(iso).getTime()
  const [value, setValue] = useState(() => diff(target))
  useEffect(() => {
    const id = window.setInterval(() => setValue(diff(target)), 1000)
    return () => window.clearInterval(id)
  }, [target])
  return value
}
