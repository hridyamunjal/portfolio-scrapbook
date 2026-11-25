import { motion } from 'framer-motion'
import { EXPERIENCE, type ExperienceItem } from '../../data/content'
import { seeded } from '../../lib/utils'
import SectionTitle from '../ui/SectionTitle'

/** Deterministic barcode bars from the transaction id. */
function Barcode({ seed }: { seed: string }) {
  const n = [...seed].reduce((acc, ch) => acc + ch.charCodeAt(0), 0)
  const bars = Array.from({ length: 46 }, (_, i) => 1 + Math.floor(seeded(n + i) * 3))
  let x = 0
  return (
    <svg viewBox="0 0 200 40" className="mt-4 h-10 w-full" aria-hidden="true" preserveAspectRatio="none">
      {bars.map((w, i) => {
        const rect = i % 2 === 0 ? <rect key={i} x={x} y={0} width={w} height={40} fill="currentColor" /> : null
        x += w + 1.4
        return rect
      })}
    </svg>
  )
}

function Receipt({ job, index }: { job: ExperienceItem; index: number }) {
  return (
    // The in-view trigger lives on an unclipped wrapper: a fully clipped
    // element never registers as intersecting.
    <motion.div
      initial="hidden"
      whileInView="printed"
      viewport={{ once: true, amount: 0.2 }}
      className="w-full max-w-[400px]"
    >
    <motion.article
      variants={{
        hidden: { y: -60, opacity: 0, clipPath: 'inset(0 0 100% 0)' },
        printed: { y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)' },
      }}
      transition={{ delay: index * 0.2, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ rotate: 0, y: -4 }}
      style={{ rotate: index % 2 ? 1.6 : -1.4 }}
      className="torn-bottom grain relative w-full bg-paper-hi px-6 pt-7 pb-9 font-mono text-[12.5px] text-pencil shadow-[0_30px_50px_-25px_rgba(0,0,0,0.9)]"
    >
      <div className="relative z-10">
        <header className="text-center">
          <p className="font-serif text-[30px] leading-none tracking-tight">{job.company}</p>
          <p className="mt-2 text-[11px] tracking-[0.25em] uppercase">{job.team}</p>
          <p className="mt-1 text-[11px] opacity-60">
            TXN {job.txn} · {job.period}
          </p>
        </header>
        <p className="my-4 overflow-hidden whitespace-nowrap opacity-40">{'-'.repeat(80)}</p>
        <p className="mb-3 flex justify-between text-[11px] tracking-[0.2em] uppercase">
          <span>{job.role}</span>
          <span>qty</span>
        </p>
        <ul className="space-y-2.5">
          {job.lines.map((l) => (
            <li key={l.item} className="flex items-baseline gap-2">
              <span className="leading-snug">{l.item}</span>
              <span aria-hidden="true" className="min-w-4 flex-1 translate-y-[-3px] border-b border-dotted border-pencil/40" />
              <span className="font-semibold whitespace-nowrap text-ink-dark">{l.value}</span>
            </li>
          ))}
        </ul>
        <p className="my-4 overflow-hidden whitespace-nowrap opacity-40">{'='.repeat(80)}</p>
        <p className="flex items-baseline justify-between text-[15px] font-semibold uppercase">
          <span>{job.total.item}</span>
          <span className="text-ink normal-case">{job.total.value}</span>
        </p>
        <p className="mt-5 text-center text-[11px] tracking-[0.2em] uppercase opacity-60">*** thank you, come again ***</p>
        <Barcode seed={job.txn} />
      </div>
    </motion.article>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title" className="relative px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-[1080px]">
        <SectionTitle id="exp-title" kicker="experience —" aside="itemised, because impact should come with a receipt.">
          Where I’ve shipped, line by line.
        </SectionTitle>
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:justify-center md:gap-14">
          {EXPERIENCE.map((job, i) => (
            <Receipt key={job.company} job={job} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
