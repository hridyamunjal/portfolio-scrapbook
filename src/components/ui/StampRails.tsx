import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { Stamp, STAMP_NAMES } from '../doodles/Stamps'

/** Rotated copy of the stamp list so the two rails never line up. */
function railOrder(offset: number): string[] {
  const names = [...STAMP_NAMES.slice(offset), ...STAMP_NAMES.slice(0, offset)]
  return [...names, ...names, ...names]
}

function Rail({ side }: { side: 'left' | 'right' }) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const direction = side === 'left' ? -1 : 1
  const y = useTransform(scrollYProgress, [0, 1], [0, direction * 700])
  const names = railOrder(side === 'left' ? 0 : 5)

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 bottom-0 z-0 hidden w-[60px] overflow-hidden lg:block ${
        side === 'left' ? 'left-3' : 'right-3'
      }`}
    >
      <motion.div
        style={{ y: reduce ? 0 : y }}
        className={`flex flex-col items-center gap-3 ${side === 'right' ? '-translate-y-[900px]' : '-translate-y-[300px]'}`}
      >
        {names.map((name, i) => (
          <div key={`${name}-${i}`} style={{ transform: `rotate(${(i % 3) - 1}deg)` }}>
            <Stamp name={name} />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default function StampRails() {
  return (
    <>
      <Rail side="left" />
      <Rail side="right" />
    </>
  )
}
