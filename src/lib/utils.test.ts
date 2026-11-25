import { describe, expect, it } from 'vitest'
import { clamp, formatClock, progress, seeded, tilt, toggleAt, windowed } from './utils'

describe('seeded', () => {
  it('is deterministic and in [0, 1)', () => {
    for (let i = 0; i < 50; i++) {
      const v = seeded(i)
      expect(v).toBe(seeded(i))
      expect(v).toBeGreaterThanOrEqual(0)
      expect(v).toBeLessThan(1)
    }
  })
})

describe('tilt', () => {
  it('stays within ±max', () => {
    for (let i = 0; i < 50; i++) expect(Math.abs(tilt(i, 3))).toBeLessThanOrEqual(3)
  })
})

describe('clamp', () => {
  it('clamps both ends', () => {
    expect(clamp(-1, 0, 1)).toBe(0)
    expect(clamp(2, 0, 1)).toBe(1)
    expect(clamp(0.5, 0, 1)).toBe(0.5)
  })
})

describe('formatClock', () => {
  it('formats a fixed instant in IST', () => {
    expect(formatClock(new Date('2026-01-01T00:00:00Z'), 'Asia/Kolkata')).toBe('05:30')
  })
  it('falls back on an invalid zone', () => {
    expect(formatClock(new Date(), 'Not/AZone')).toBe('--:--')
  })
})

describe('progress', () => {
  it('handles empty and partial lists', () => {
    expect(progress([])).toBe(0)
    expect(progress([true, false, false, true])).toBe(0.5)
  })
})

describe('toggleAt', () => {
  it('returns a new array and leaves the input untouched', () => {
    const input = [false, false]
    const out = toggleAt(input, 1)
    expect(out).toEqual([false, true])
    expect(input).toEqual([false, false])
    expect(out).not.toBe(input)
  })
  it('ignores out-of-range indices', () => {
    expect(toggleAt([true], 5)).toEqual([true])
  })
})

describe('windowed', () => {
  it('maps into the window', () => {
    expect(windowed(0.5, 0, 1)).toBe(0.5)
    expect(windowed(0.1, 0.2, 0.4)).toBe(0)
    expect(windowed(0.3, 0.2, 0.4)).toBeCloseTo(0.5)
    expect(windowed(0.9, 0.2, 0.4)).toBe(1)
  })
  it('handles a degenerate window', () => {
    expect(windowed(0.5, 0.5, 0.5)).toBe(1)
    expect(windowed(0.4, 0.5, 0.5)).toBe(0)
  })
})
