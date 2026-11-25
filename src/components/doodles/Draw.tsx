import { motion, useReducedMotion } from 'framer-motion'

type DrawProps = {
  d: string
  delay?: number
  duration?: number
  width?: number
  color?: string
  fill?: string
  strokeDasharray?: string
  /** Draw when scrolled into view instead of on mount. */
  inView?: boolean
}

/** A single pen stroke that draws itself in. */
export default function Draw({
  d,
  delay = 0,
  duration = 0.9,
  width = 2.4,
  color = 'var(--color-ink)',
  fill = 'none',
  strokeDasharray,
  inView = false,
}: DrawProps) {
  const reduce = useReducedMotion()
  const target = { pathLength: 1, opacity: 1 }
  const transition = { pathLength: { delay, duration, ease: [0.65, 0, 0.35, 1] as const }, opacity: { delay, duration: 0.01 } }
  return (
    <motion.path
      d={d}
      fill={fill}
      strokeDasharray={strokeDasharray}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={reduce ? false : { pathLength: 0, opacity: 0 }}
      animate={inView ? undefined : target}
      whileInView={inView ? target : undefined}
      viewport={{ once: true, amount: 0.4 }}
      transition={transition}
    />
  )
}
