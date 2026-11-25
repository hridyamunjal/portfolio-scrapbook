import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from 'framer-motion'
import { MANIFESTO, SNIPPETS, type SnippetTone } from '../../data/content'
import { tilt } from '../../lib/utils'
import TornNote from '../ui/TornNote'

const TONE: Record<SnippetTone, string> = {
  paper: 'bg-paper-hi text-pencil',
  ink: 'bg-ink text-paper-hi',
  mat: 'bg-mat text-paper border border-mat-line',
}

const GATHER = 0.14 // notes fan out at the notebook's edge, then stack by this point
const SPREAD = ['-27vw', '0vw', '27vw']
const FAN_TILT = [-9, 3, 8]

/**
 * Notes start fanned out under the hero notebook, gather into a stack in the
 * centre, then get peeled off one by one as you scroll. Note 0 is on top.
 */
function useNoteMotion(progress: MotionValue<number>, i: number, total: number) {
  const isLast = i === total - 1
  const peel = GATHER + ((1 - GATHER) / total) * (i + 1)
  const x = useTransform(progress, [0, GATHER], [SPREAD[i % SPREAD.length], '0vw'])
  const y = useTransform(
    progress,
    [0, GATHER, peel - 0.06, peel + 0.06],
    ['-34vh', '0vh', '0vh', isLast ? '0vh' : '-120vh'],
  )
  const rotate = useTransform(
    progress,
    [0, GATHER, peel - 0.06, peel + 0.06],
    [FAN_TILT[i % FAN_TILT.length], tilt(i + 3, 4), tilt(i + 3, 4), isLast ? tilt(i + 3, 4) : -18],
  )
  return { x, y, rotate }
}

function Note({ progress, i }: { progress: MotionValue<number>; i: number }) {
  const note = MANIFESTO[i]
  const style = useNoteMotion(progress, i, MANIFESTO.length)
  return (
    <motion.div style={{ ...style, zIndex: 30 - i }} className="absolute">
      <TornNote text={note.text} paper={note.paper} font={note.font} />
    </motion.div>
  )
}

function Snippet({ progress, i }: { progress: MotionValue<number>; i: number }) {
  const s = SNIPPETS[i]
  const left = i % 2 === 0
  // each card crosses the viewport bottom→top in its own staggered window
  const start = 0.04 + i * 0.085
  const y = useTransform(progress, [start, start + 0.36], ['105vh', '-45vh'])
  const col = Math.floor(i / 2) % 2
  return (
    <motion.figure
      style={{ y, rotate: tilt(i, 6) }}
      className={`absolute top-0 w-[150px] rounded-xl p-4 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.9)] sm:w-[190px] ${TONE[s.tone]} ${
        left ? (col ? 'left-[4%] lg:left-[14%]' : 'left-[2%] lg:left-[7%]') : col ? 'right-[4%] lg:right-[14%]' : 'right-[2%] lg:right-[7%]'
      }`}
    >
      <p className="font-serif text-[32px] leading-none sm:text-[40px]">{s.value}</p>
      <figcaption className="mt-2 font-mono text-[11px] leading-snug opacity-80">{s.label}</figcaption>
    </motion.figure>
  )
}

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const hint = useTransform(scrollYProgress, [0, 0.08], [1, 0])

  if (reduce) {
    return (
      <section aria-label="Principles" className="mx-auto flex max-w-5xl flex-wrap justify-center gap-10 px-6 py-24">
        {MANIFESTO.map((n) => (
          <TornNote key={n.text} text={n.text} paper={n.paper} font={n.font} />
        ))}
      </section>
    )
  }

  return (
    <section ref={ref} aria-label="Principles" className="relative z-20 h-[300vh]">
      <div className="sticky top-0 h-screen overflow-x-clip">
        <div className="absolute inset-0 overflow-hidden">
          {SNIPPETS.map((s, i) => (
            <Snippet key={s.label} progress={scrollYProgress} i={i} />
          ))}
        </div>
        <div className="absolute inset-0 grid place-items-center">
          {MANIFESTO.map((n, i) => (
            <Note key={n.text} progress={scrollYProgress} i={i} />
          ))}
        </div>
        <motion.p
          style={{ opacity: hint }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 font-hand text-[18px] text-paper/60"
        >
          keep scrolling, it’s a whole thing ↓
        </motion.p>
      </div>
    </section>
  )
}
