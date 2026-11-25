import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { PROFILE } from '../../data/content'
import { useClock } from '../../hooks/useClock'
import HeroDoodles from '../doodles/HeroDoodles'
import Sticker from '../ui/Sticker'
import Draw from '../doodles/Draw'

const RINGS = Array.from({ length: 14 })

function SpiralBinding() {
  return (
    <div aria-hidden="true" className="absolute -top-5 inset-x-10 z-20 flex justify-between sm:inset-x-16">
      {RINGS.map((_, i) => (
        <span key={i} className={`relative h-10 w-3 ${i > 7 ? 'hidden sm:block' : ''}`}>
          <span className="absolute bottom-0 left-1/2 size-3 -translate-x-1/2 rounded-full bg-desk" />
          <span className="absolute inset-x-0 top-0 h-7 rounded-full border-[3px] border-[#8d8780] border-b-transparent bg-gradient-to-b from-[#d8d3cc] to-transparent" />
        </span>
      ))}
    </div>
  )
}

function CyclingWord() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setI((n) => (n + 1) % PROFILE.heroWords.length), 2600)
    return () => window.clearInterval(id)
  }, [reduce])
  const word = PROFILE.heroWords[i]
  return (
    <span className="relative inline-grid align-baseline">
      {/* reserve the width of the longest word so the line never reflows */}
      <span className="invisible col-start-1 row-start-1 font-script">{[...PROFILE.heroWords].sort((a, b) => b.length - a.length)[0]}</span>
      <AnimatePresence mode="wait">
        <motion.span
          key={word}
          initial={{ opacity: 0, y: 18, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          exit={{ opacity: 0, y: -14, rotate: 2 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="col-start-1 row-start-1 font-script font-bold text-ink"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function Hero() {
  const clock = useClock(PROFILE.timezone)
  return (
    <section id="top" className="relative px-4 pt-28 sm:px-8 sm:pt-32">
      <motion.div
        initial={{ y: 60, opacity: 0, rotate: -1.5 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 70, damping: 16 }}
        className="relative mx-auto max-w-[1080px] rounded-[34px] bg-ink p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] sm:p-4"
      >
        <SpiralBinding />
        <div className="graph-paper grain relative overflow-hidden rounded-[24px] px-6 pt-14 pb-10 text-pencil sm:px-12 sm:pt-16 sm:pb-14">
          <div className="relative z-10 grid items-center gap-8 md:grid-cols-[1.05fr_1fr]">
            <div>
              <div className="flex items-end gap-3">
                <h1 className="font-script text-[64px] leading-[0.8] font-bold text-ink sm:text-[84px]">
                  {PROFILE.firstName}
                </h1>
                <svg viewBox="0 0 60 40" className="mb-2 w-12" aria-hidden="true">
                  <Draw d="M6 30 C 18 34, 40 34, 54 22" delay={0.6} width={3} />
                  <Draw d="M24 10 v6 M38 8 v6" delay={0.9} duration={0.2} width={3} />
                </svg>
              </div>
              <p className="mt-3 font-serif text-[26px] tracking-wide text-ink-dark sm:text-[30px]">{PROFILE.role}</p>
              <p className="mt-5 font-serif text-[54px] leading-[0.95] text-pencil sm:text-[76px]">
                {PROFILE.heroLead} <CyclingWord />
              </p>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-pencil-soft">{PROFILE.blurb}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[13px] text-ink-dark">
                <span>{PROFILE.location}</span>
                <span aria-hidden="true">•</span>
                <span>
                  {PROFILE.tzLabel} · <time>{clock}</time>
                  <span className="animate-blink">_</span>
                </span>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full bg-pencil px-5 py-2.5 font-hand text-[18px] text-paper transition-transform hover:-translate-y-0.5"
                >
                  see the work
                  <span className="transition-transform group-hover:translate-y-0.5">↓</span>
                </a>
                <a
                  href={PROFILE.resumeHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-ink px-5 py-2 font-hand text-[18px] text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  résumé ↗
                </a>
              </div>
            </div>

            <div className="relative mx-auto aspect-[520/460] w-full max-w-[520px]">
              <HeroDoodles />
              <div className="absolute top-[22%] left-[27%] w-[46%]">
                <Sticker className="w-full" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
