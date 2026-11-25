import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LOOKING_FOR, PROFILE } from '../../data/content'
import { progress, toggleAt } from '../../lib/utils'

const STROKE = {
  fill: 'none',
  stroke: 'var(--color-ink)',
  strokeWidth: 3.2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

/** Sketch parts — one per checklist item, drawn in a 300×300 box. */
const SKETCH: Record<(typeof LOOKING_FOR)[number]['sketch'], string[]> = {
  axes: [
    'M40 250 C 120 252, 200 248, 268 251',
    'M42 252 C 40 180, 44 110, 41 40',
    'M30 52 L41 38 L52 52',
    'M256 240 L270 251 L256 262',
    'M70 252 v8 M110 252 v8 M150 252 v8 M190 252 v8 M230 252 v8',
  ],
  line: [
    'M48 228 C 70 220, 80 196, 100 204 S 126 180, 140 176 S 166 196, 182 158 S 210 120, 226 112 S 244 84, 256 70',
    'M100 204 v28 M140 176 v40 M182 158 v30 M226 112 v36',
  ],
  flag: [
    'M256 70 V20',
    'M256 22 C 270 18, 280 30, 294 24 L 292 48 C 280 54, 270 42, 256 46',
    'M110 92 l7 -16 l7 16 l17 1 l-13 11 l5 17 l-16 -9 l-15 9 l5 -17 l-13 -11 Z',
  ],
}

function Sketch({ checked }: { checked: boolean[] }) {
  return (
    <svg viewBox="0 0 300 300" className="size-full" aria-hidden="true">
      {LOOKING_FOR.map((item, i) =>
        SKETCH[item.sketch].map((d, j) => (
          <motion.path
            key={`${item.sketch}-${j}`}
            d={d}
            {...STROKE}
            initial={false}
            animate={{ pathLength: checked[i] ? 1 : 0, opacity: checked[i] ? 1 : 0 }}
            transition={{
              pathLength: { duration: 0.6, delay: checked[i] ? j * 0.18 : 0, ease: [0.65, 0, 0.35, 1] },
              opacity: { duration: 0.01, delay: checked[i] ? j * 0.18 : 0.6 },
            }}
          />
        )),
      )}
      <AnimatePresence>
        {checked[1] && checked[2] && (
          <motion.text
            x="150"
            y="96"
            fontFamily="var(--font-hand)"
            fontSize="20"
            fill="var(--color-pencil)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.6 }}
            transform="rotate(-10 150 96)"
          >
            ← us, probably
          </motion.text>
        )}
      </AnimatePresence>
    </svg>
  )
}

function CheckRow({ label, checked, onToggle }: { label: string; checked: boolean; onToggle: () => void }) {
  return (
    <li className="border-b border-dashed border-ink/40 last:border-none">
      <label className="flex cursor-pointer items-center gap-4 py-4 font-hand text-[20px] text-ink sm:text-[22px]">
        <input type="checkbox" checked={checked} onChange={onToggle} className="peer sr-only" />
        <span className="relative grid size-7 shrink-0 place-items-center rounded-[5px] border-2 border-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink peer-focus-visible:outline-dashed">
          <svg viewBox="0 0 28 28" className="absolute -top-2 -right-2 size-9 overflow-visible" aria-hidden="true">
            <motion.path
              d="M6 14 L12 21 L28 2"
              fill="none"
              stroke="var(--color-pencil)"
              strokeWidth="3.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={false}
              animate={{ pathLength: checked ? 1 : 0 }}
              transition={{ duration: 0.3 }}
            />
          </svg>
        </span>
        <span className={checked ? 'line-through decoration-pencil/50 decoration-2' : ''}>{label}</span>
      </label>
    </li>
  )
}

export default function Connect() {
  const [checked, setChecked] = useState<boolean[]>(() => LOOKING_FOR.map(() => false))
  const [copied, setCopied] = useState(false)
  const done = progress(checked) === 1

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch (err) {
      console.error('Clipboard unavailable', err)
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <section id="connect" aria-labelledby="connect-title" className="relative px-4 py-24 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: 'spring', stiffness: 70, damping: 16 }}
        className="grain relative mx-auto grid max-w-[920px] gap-8 rounded-[28px] bg-paper p-7 text-pencil shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] sm:p-10 md:grid-cols-[1.1fr_1fr]"
      >
        <div className="relative z-10">
          <h2 id="connect-title" className="border-y-2 border-ink/50 py-3 font-serif text-[38px] leading-none text-ink sm:text-[46px]">
            What I’m looking for
          </h2>
          <ul className="mt-2">
            {LOOKING_FOR.map((item, i) => (
              <CheckRow key={item.label} label={item.label} checked={checked[i]} onToggle={() => setChecked((c) => toggleAt(c, i))} />
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <motion.a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('Saw the scrapbook — let’s talk')}`}
              animate={done ? { rotate: [0, -4, 4, -2, 0], scale: [1, 1.08, 1] } : { rotate: 0, scale: 1 }}
              transition={{ duration: 0.6 }}
              className={`rounded-[10px] border-2 px-5 py-2 font-hand text-[20px] transition-colors ${
                done ? 'border-ink bg-ink text-paper-hi' : 'border-ink text-ink hover:bg-ink/10'
              }`}
            >
              let’s chat!
            </motion.a>
            <button type="button" onClick={copyEmail} className="font-mono text-[13px] text-pencil-soft underline decoration-dashed underline-offset-4 hover:text-ink">
              {copied ? 'copied ✓' : PROFILE.email}
            </button>
          </div>
          <div className="mt-6 flex gap-5 font-hand text-[18px]">
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hand-underline">linkedin ↗</a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hand-underline">github ↗</a>
            <a href={PROFILE.resumeHref} target="_blank" rel="noreferrer" className="hand-underline">résumé ↗</a>
          </div>
        </div>

        <div className="relative z-10 aspect-square rounded-[22px] border-[5px] border-ink p-4 [border-radius:22px_30px_18px_26px]">
          <Sketch checked={checked} />
          <AnimatePresence>
            {!checked.some(Boolean) && (
              <motion.p
                exit={{ opacity: 0 }}
                className="absolute inset-0 grid place-items-center p-8 text-center font-hand text-[18px] text-ink/60"
              >
                tick a box — this sketches itself
              </motion.p>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {done && (
              <motion.span
                initial={{ scale: 2.4, opacity: 0, rotate: -30 }}
                animate={{ scale: 1, opacity: 1, rotate: -12 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.9 }}
                className="absolute right-5 bottom-[22%] rounded-md bg-paper/80 border-[3px] border-ink px-3 py-1 font-mono text-[15px] font-semibold tracking-[0.2em] text-ink uppercase"
              >
                it’s a match
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  )
}
