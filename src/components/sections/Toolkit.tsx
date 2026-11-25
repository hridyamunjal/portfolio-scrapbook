import { motion } from 'framer-motion'
import { ACHIEVEMENTS, SKILLS } from '../../data/content'
import { tilt } from '../../lib/utils'
import SectionTitle from '../ui/SectionTitle'

/** Embossed label-maker tape. */
function Label({ text, i }: { text: string; i: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: (i % 8) * 0.04 }}
      whileHover={{ rotate: 0, y: -3 }}
      style={{ rotate: tilt(i, 2.5) }}
      className="rounded-[3px] bg-pencil px-3 py-1.5 font-mono text-[12px] font-semibold tracking-[0.14em] text-paper-hi uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_6px_10px_-6px_rgba(0,0,0,0.9)] [text-shadow:0_1px_0_rgba(0,0,0,0.6)]"
    >
      {text}
    </motion.li>
  )
}

/** Running index offset per group so label tilts vary across the whole drawer. */
const GROUP_SIZES = Object.values(SKILLS).map((items) => items.length)
const GROUP_OFFSETS = GROUP_SIZES.map((_, i) => GROUP_SIZES.slice(0, i).reduce((a, b) => a + b, 0))

export default function Toolkit() {
  return (
    <section id="toolkit" aria-labelledby="tool-title" className="relative px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-[1080px]">
        <SectionTitle id="tool-title" kicker="the toolkit —">
          What’s in the drawer.
        </SectionTitle>

        <div className="grain rounded-[22px] bg-kraft p-6 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] sm:p-10">
          <div className="relative z-10 grid gap-8 md:grid-cols-2">
            {Object.entries(SKILLS).map(([group, items], g) => (
              <div key={group}>
                <p className="mb-3 font-hand text-[21px] text-ink-dark">{group}</p>
                <ul className="flex flex-wrap gap-2.5">
                  {items.map((s, j) => (
                    <Label key={s} text={s} i={GROUP_OFFSETS[g] + j} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <h3 className="mt-20 mb-8 font-hand text-[22px] text-ink">pinned to the corkboard —</h3>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a, i) => (
            <motion.li
              key={a.title}
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: tilt(i + 20, 3) }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ delay: i * 0.08, type: 'spring', stiffness: 120, damping: 14 }}
              whileHover={{ rotate: 0, scale: 1.03 }}
              className={`grain relative p-6 pt-8 text-pencil shadow-[0_20px_30px_-18px_rgba(0,0,0,0.9)] ${
                i % 3 === 0 ? 'bg-paper' : i % 3 === 1 ? 'bg-kraft' : 'bg-paper-hi'
              }`}
            >
              <span aria-hidden="true" className="absolute -top-2 left-1/2 z-10 size-5 -translate-x-1/2 rounded-full bg-ink shadow-[0_3px_4px_rgba(0,0,0,0.5),inset_-2px_-2px_0_rgba(0,0,0,0.2)]" />
              <p className="relative z-10 font-serif text-[27px] leading-none">{a.title}</p>
              <p className="relative z-10 mt-3 text-[14px] leading-relaxed text-pencil/75">{a.detail}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
