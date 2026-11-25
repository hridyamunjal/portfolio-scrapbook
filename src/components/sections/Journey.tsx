import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { EDUCATION, type EducationItem } from '../../data/content'
import SectionTitle from '../ui/SectionTitle'

function Ticket({ leg, index }: { leg: EducationItem; index: number }) {
  const current = index === EDUCATION.length - 1
  return (
    <motion.article
      initial={{ opacity: 0, x: -40, rotate: -4 }}
      whileInView={{ opacity: 1, x: 0, rotate: index % 2 ? 1.2 : -1.2 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ delay: index * 0.15, type: 'spring', stiffness: 90, damping: 14 }}
      whileHover={{ rotate: 0, y: -6 }}
      className="relative flex w-full min-w-0 max-w-[620px] overflow-hidden rounded-[14px] text-pencil shadow-[0_24px_40px_-20px_rgba(0,0,0,0.9)]"
    >
      <div className={`grain flex w-[84px] shrink-0 flex-col justify-between p-3 sm:w-[112px] sm:p-4 ${current ? 'bg-ink text-paper-hi' : 'bg-kraft'}`}>
        <p className="relative z-10 font-mono text-[10px] tracking-[0.2em] uppercase opacity-70">leg 0{index + 1}</p>
        <p className="relative z-10 font-serif text-[26px] leading-none sm:text-[34px]">{leg.code}</p>
        <p className="relative z-10 font-mono text-[10px] opacity-70">{leg.period}</p>
      </div>
      <div className="perforated w-[6px] shrink-0 bg-paper-hi" aria-hidden="true" />
      <div className="grain min-w-0 flex-1 bg-paper-hi p-4 sm:p-5">
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-3">
            <p className="font-mono text-[10px] tracking-[0.2em] text-ink uppercase">{leg.city}</p>
            <span
              className={`-rotate-6 rounded border-2 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase ${
                current ? 'border-ink text-ink' : 'border-pencil/60 text-pencil/70'
              }`}
            >
              {current ? 'boarding' : 'completed'}
            </span>
          </div>
          <h3 className="mt-2 font-serif text-[21px] leading-tight sm:text-[25px]">{leg.degree}</h3>
          <p className="mt-1 text-[14px] text-pencil-soft">{leg.institution}</p>
          <p className="mt-3 inline-block bg-highlight/60 px-1.5 font-hand text-[17px]">{leg.detail}</p>
        </div>
      </div>
    </motion.article>
  )
}

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 40%'] })
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1])
  const planeY = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="education" aria-labelledby="edu-title" className="relative px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-[1080px]">
        <SectionTitle id="edu-title" kicker="the route so far —" aside="three stops, one direction: closer to the numbers.">
          Education, boarding pass by boarding pass.
        </SectionTitle>
        <div ref={ref} className="relative grid gap-8 pl-8 sm:pl-16">
          <svg className="absolute top-4 bottom-4 left-3 h-[calc(100%-2rem)] w-6 sm:left-6" viewBox="0 0 24 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M12 0 V100" stroke="var(--color-paper)" strokeOpacity="0.18" strokeWidth="2" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
            <motion.path d="M12 0 V100" stroke="var(--color-ink)" strokeWidth="2.5" style={{ pathLength }} vectorEffect="non-scaling-stroke" />
          </svg>
          <motion.span
            aria-hidden="true"
            style={{ top: planeY }}
            className="absolute left-[3px] -mt-2 text-[22px] text-ink sm:left-[15px]"
          >
            ✈︎
          </motion.span>
          {EDUCATION.map((leg, i) => (
            <Ticket key={leg.code} leg={leg} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
