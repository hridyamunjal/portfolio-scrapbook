import { useState } from 'react'
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import cartoon from '../../assets/avatar.jpg'
import real from '../../assets/avatar-real.png'

const PHOTO = 216 // px — inner photo width/height
const TUCK = -250 // px — how far the polaroid starts tucked under the mat

/**
 * A polaroid that starts tucked under the cutting mat. Pull it down (or
 * click it) to slide it out; then drag the tape strip to wipe from the
 * illustration to the real photo.
 */
export default function Polaroid() {
  const reduce = useReducedMotion()
  const y = useMotionValue(reduce ? 0 : TUCK)
  const [out, setOut] = useState(Boolean(reduce))
  const wipe = useMotionValue(PHOTO * 0.18)
  const clip = useTransform(wipe, (x) => `inset(0 ${PHOTO - x}px 0 0)`)
  const hintOpacity = useTransform(y, [TUCK, TUCK / 2], [1, 0])

  const pullOut = () => {
    setOut(true)
    animate(y, 0, { type: 'spring', stiffness: 140, damping: 16 })
  }

  return (
    <div className="relative mx-auto w-[240px]">
      <motion.p
        style={{ opacity: hintOpacity }}
        aria-hidden="true"
        className="pointer-events-none absolute top-[110px] left-1/2 w-max -translate-x-1/2 text-center font-hand text-[20px] text-paper/70"
      >
        psst — pull me out ↓
        <br />
        <span className="text-[16px] text-paper/45">(it’s me, under the mat)</span>
      </motion.p>
      <motion.div
        drag={out ? false : 'y'}
        dragConstraints={{ top: TUCK, bottom: 0 }}
        dragElastic={0.08}
        style={{ y, rotate: out ? -3 : 2 }}
        onDragEnd={() => (y.get() > TUCK * 0.65 ? pullOut() : animate(y, TUCK, { type: 'spring', stiffness: 200, damping: 20 }))}
        onClick={() => !out && pullOut()}
        role={out ? undefined : 'button'}
        tabIndex={out ? undefined : 0}
        aria-label={out ? undefined : 'Pull the polaroid out from under the mat'}
        onKeyDown={(e) => !out && (e.key === 'Enter' || e.key === ' ') && pullOut()}
        className={`relative z-10 rounded-[4px] bg-paper-hi p-3 pb-14 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.85)] ${
          out ? '' : 'cursor-grab touch-none active:cursor-grabbing'
        }`}
      >
        <div className="relative overflow-hidden bg-desk" style={{ width: PHOTO, height: PHOTO }}>
          <img src={cartoon} alt="Hridya Munjal, illustrated" className="absolute inset-0 size-full object-cover" draggable={false} />
          <motion.img
            src={real}
            alt="Hridya Munjal, photo"
            style={{ clipPath: clip }}
            className="absolute inset-0 size-full scale-[1.16] object-cover object-[50%_30%]"
            draggable={false}
          />
          {out && (
            <motion.button
              type="button"
              aria-label="Drag to reveal the real photo"
              drag="x"
              dragConstraints={{ left: 0, right: PHOTO }}
              dragElastic={0}
              dragMomentum={false}
              style={{ x: wipe }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') wipe.set(Math.min(PHOTO, wipe.get() + 24))
                if (e.key === 'ArrowLeft') wipe.set(Math.max(0, wipe.get() - 24))
              }}
              className="tape absolute top-[-6px] left-[-13px] h-[calc(100%+12px)] w-[26px] cursor-ew-resize touch-none"
            />
          )}
        </div>
        <p className="mt-3 text-center font-script text-[28px] leading-none font-bold text-ink">
          Hridya, ’26
        </p>
        {out && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute -bottom-9 left-0 w-full rotate-2 text-center font-hand text-[16px] leading-tight text-paper/70"
          >
            ↑ drag the tape for the real me
          </motion.p>
        )}
      </motion.div>
    </div>
  )
}
