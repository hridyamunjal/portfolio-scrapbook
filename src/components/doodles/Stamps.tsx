import type { ReactNode } from 'react'

/**
 * Rubber-stamp icon set for the side rails. Each glyph is drawn in a 40×40
 * box with round caps so it reads as hand-carved at small sizes.
 */
const GLYPHS: Record<string, ReactNode> = {
  sigma: <path d="M28 10 H12 L21 20 L12 30 H28" />,
  integral: (
    <path d="M24 8 C 20 6, 18 10, 19 16 L 21 24 C 22 30, 20 34, 15 32" />
  ),
  candles: (
    <>
      <path d="M12 9 V31 M20 6 V26 M28 13 V34" />
      <rect x="9.5" y="14" width="5" height="10" rx="1" />
      <rect x="17.5" y="10" width="5" height="9" rx="1" fill="currentColor" />
      <rect x="25.5" y="18" width="5" height="10" rx="1" />
    </>
  ),
  bell: <path d="M6 31 C 14 31, 15 9, 20 9 S 26 31, 34 31 M6 33 H34" />,
  palm: (
    <path d="M20 34 C 20 26, 21 20, 22 15 M22 15 C 16 11, 10 13, 8 17 M22 15 C 20 9, 14 7, 11 8 M22 15 C 26 9, 31 9, 33 11 M22 15 C 28 14, 32 18, 32 22" />
  ),
  chai: (
    <>
      <path d="M10 17 H28 L26 31 H12 Z M28 20 C 33 20, 33 27, 27 27" />
      <path d="M15 13 C 14 10, 17 9, 16 6 M21 13 C 20 10, 23 9, 22 6" />
    </>
  ),
  terminal: (
    <>
      <rect x="6" y="9" width="28" height="22" rx="3" />
      <path d="M11 17 L15 20 L11 23 M18 24 H25" />
    </>
  ),
  network: (
    <>
      <circle cx="10" cy="12" r="2.5" />
      <circle cx="10" cy="28" r="2.5" />
      <circle cx="20" cy="20" r="2.5" />
      <circle cx="30" cy="12" r="2.5" />
      <circle cx="30" cy="28" r="2.5" />
      <path d="M12 13 L18 19 M12 27 L18 21 M22 19 L28 13 M22 21 L28 27" />
    </>
  ),
  rupee: <path d="M12 9 H28 M12 15 H28 M14 9 C 26 9, 26 21, 14 21 L 27 32" />,
  dice: (
    <>
      <rect x="8" y="8" width="24" height="24" rx="5" />
      <circle cx="14" cy="14" r="1.6" fill="currentColor" />
      <circle cx="20" cy="20" r="1.6" fill="currentColor" />
      <circle cx="26" cy="26" r="1.6" fill="currentColor" />
    </>
  ),
  cursor: <path d="M12 8 L12 30 L18 24 L22 33 L26 31 L22 22 L30 22 Z" />,
  star: (
    <path d="M20 7 L23.5 15.5 L32.5 16 L25.5 22 L28 31 L20 26 L12 31 L14.5 22 L7.5 16 L16.5 15.5 Z" />
  ),
}

export const STAMP_NAMES = Object.keys(GLYPHS)

export function Stamp({ name, size = 44 }: { name: string; size?: number }) {
  const glyph = GLYPHS[name] ?? GLYPHS.star
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      className="shrink-0 rounded-[7px] bg-ink text-paper"
    >
      <rect x="2.5" y="2.5" width="35" height="35" rx="5" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.45" strokeDasharray="2 2.5" />
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        {glyph}
      </g>
    </svg>
  )
}
