import { useEffect, useState } from 'react'
import { formatClock } from '../lib/utils'

/** Live HH:MM for a timezone, refreshed every 20s. */
export function useClock(timeZone: string): string {
  const [now, setNow] = useState(() => formatClock(new Date(), timeZone))
  useEffect(() => {
    const id = window.setInterval(() => setNow(formatClock(new Date(), timeZone)), 20_000)
    return () => window.clearInterval(id)
  }, [timeZone])
  return now
}
