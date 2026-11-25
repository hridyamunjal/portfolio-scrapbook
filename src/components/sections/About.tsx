import { motion } from 'framer-motion'
import { PROFILE } from '../../data/content'
import Polaroid from '../ui/Polaroid'

const FACTS = [
  ['based in', PROFILE.location],
  ['studying', 'PGDM, Big Data Analytics'],
  ['previously', 'IIM Ahmedabad · SRM'],
  ['published', 'ETESM IEEE, 2025'],
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative z-10 px-4 pb-28 sm:px-8">
      <div className="mx-auto grid max-w-[1080px] items-start gap-14 md:grid-cols-[300px_1fr]">
        <div className="-mt-6 h-[340px]">
          <Polaroid />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="pt-14"
        >
          <p className="font-hand text-[22px] text-ink">about me —</p>
          <h2 id="about-title" className="mt-1 font-serif text-[44px] leading-[0.98] text-paper sm:text-[60px]">
            Engineer by training, <em className="text-ink">quant</em> by curiosity.
          </h2>
          <div className="mt-7 max-w-[62ch] space-y-4 text-[16px] leading-relaxed text-paper/75">
            {PROFILE.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-8 grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 border-t border-dashed border-paper/20 pt-6">
            {FACTS.map(([k, v]) => (
              <div key={k}>
                <dt className="font-mono text-[11px] tracking-[0.18em] text-paper/45 uppercase">{k}</dt>
                <dd className="mt-1 font-serif text-[21px] text-paper">{v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  )
}
