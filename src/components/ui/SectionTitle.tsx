import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export default function SectionTitle({
  kicker,
  children,
  aside,
  id,
}: {
  kicker: string
  children: ReactNode
  aside?: ReactNode
  id?: string
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mb-10 flex flex-wrap items-end justify-between gap-4"
    >
      <div>
        <p className="font-hand text-[22px] text-ink">{kicker}</p>
        <h2 id={id} className="mt-1 max-w-2xl font-serif text-[44px] leading-[0.98] text-paper sm:text-[60px]">
          {children}
        </h2>
      </div>
      {aside && <div className="max-w-xs font-mono text-[12px] leading-relaxed text-paper/55">{aside}</div>}
    </motion.header>
  )
}
