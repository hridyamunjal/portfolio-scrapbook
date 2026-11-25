import { useState } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { NAV, type Scribble } from '../../data/content'

/** Hand-drawn hover marks, each drawn in a 120×44 box around the label. */
const SCRIBBLES: Record<Scribble, string> = {
  circle: 'M60 5 C 20 4, 4 14, 8 26 C 13 40, 92 42, 112 28 C 122 18, 104 4, 62 6 C 44 7, 34 9, 30 12',
  underline: 'M8 36 C 30 31, 58 39, 82 33 S 108 31, 114 35',
  zigzag: 'M6 34 L 18 28 L 28 36 L 40 28 L 52 36 L 64 28 L 76 36 L 88 28 L 100 36 L 114 30',
  box: 'M10 8 L 112 6 L 110 38 L 8 37 Z M14 4 L 10 40',
}

function NavLink({ item }: { item: (typeof NAV)[number] }) {
  const [hover, setHover] = useState(false)
  const external = 'external' in item && item.external
  return (
    <a
      href={item.href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      className="relative px-2.5 py-2 font-hand text-[17px] text-paper transition-colors hover:text-paper-hi sm:px-4 sm:text-[19px]"
    >
      <span className="relative z-10">{item.label}</span>
      <svg
        viewBox="0 0 120 44"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full overflow-visible"
      >
        <AnimatePresence>
          {hover && (
            <motion.path
              d={SCRIBBLES[item.scribble]}
              fill="none"
              stroke="var(--color-ink)"
              strokeWidth={2.4}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1, opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              transition={{ duration: 0.38, ease: [0.65, 0, 0.35, 1] }}
            />
          )}
        </AnimatePresence>
      </svg>
    </a>
  )
}

export default function Nav() {
  const { scrollY } = useScroll()
  const [compact, setCompact] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setCompact(y > 160))

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center pt-4">
      <motion.nav
        aria-label="Main"
        animate={{
          backgroundColor: compact ? 'rgba(30,28,26,0.86)' : 'rgba(30,28,26,0)',
          borderColor: compact ? 'rgba(244,227,207,0.12)' : 'rgba(244,227,207,0)',
        }}
        className="pointer-events-auto flex items-center gap-0 rounded-full border px-1.5 py-1 backdrop-blur-md sm:gap-3 sm:px-3"
      >
        <a href="#top" aria-label="Back to top" className="grid size-9 place-items-center rounded-full sm:mr-1">
          <motion.svg viewBox="0 0 32 32" className="size-7" whileHover={{ rotate: -12, scale: 1.1 }}>
            <circle cx="11" cy="12" r="1.8" fill="var(--color-paper)" />
            <circle cx="21" cy="12" r="1.8" fill="var(--color-paper)" />
            <path d="M9 19 C 13 24, 19 24, 23 19" fill="none" stroke="var(--color-ink)" strokeWidth="2.4" strokeLinecap="round" />
          </motion.svg>
        </a>
        {NAV.map((item) => (
          <NavLink key={item.label} item={item} />
        ))}
      </motion.nav>
    </header>
  )
}
