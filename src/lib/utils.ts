/** Deterministic pseudo-random in [0, 1) from an integer seed (mulberry32). */
export function seeded(seed: number): number {
  let t = (seed + 0x6d2b79f5) | 0
  t = Math.imul(t ^ (t >>> 15), t | 1)
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

/** A stable "hand-placed" tilt in degrees for item `i`, within ±max. */
export function tilt(i: number, max = 4): number {
  return Number(((seeded(i * 7919 + 13) * 2 - 1) * max).toFixed(2))
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

/** HH:MM in the given IANA zone, 24h. Returns '--:--' if the zone is invalid. */
export function formatClock(date: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone,
    }).format(date)
  } catch {
    return '--:--'
  }
}

/** Fraction of checklist items ticked, 0..1. Empty list counts as 0. */
export function progress(checked: readonly boolean[]): number {
  if (checked.length === 0) return 0
  return checked.filter(Boolean).length / checked.length
}

/** Returns a new array with index `i` flipped; never mutates the input. */
export function toggleAt(list: readonly boolean[], i: number): boolean[] {
  if (i < 0 || i >= list.length) return [...list]
  return list.map((v, idx) => (idx === i ? !v : v))
}

/**
 * Maps a scroll progress value into a 0..1 window [start, end].
 * Used to choreograph several elements off one scroll timeline.
 */
export function windowed(p: number, start: number, end: number): number {
  if (end <= start) return p >= end ? 1 : 0
  return clamp((p - start) / (end - start), 0, 1)
}
