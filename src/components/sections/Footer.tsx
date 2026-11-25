import { useState } from 'react'
import { motion } from 'framer-motion'
import { FOOTER_MARQUEE, PROFILE, TERMINAL_EGG } from '../../data/content'
import Draw from '../doodles/Draw'

function Computer() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(TERMINAL_EGG.command)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch (err) {
      console.error('Clipboard unavailable', err)
    }
  }
  return (
    <div className="flex flex-col items-center">
      <motion.button
        type="button"
        onClick={copy}
        whileHover={{ rotate: -4, y: -4 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Copy a secret terminal command"
        className="relative"
      >
        <svg viewBox="0 0 140 120" className="w-[150px]" aria-hidden="true">
          <g fill="none" stroke="var(--color-paper)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <Draw inView color="var(--color-paper)" d="M22 14 L112 8 L118 78 L26 84 Z" />
            <Draw inView color="var(--color-paper)" delay={0.3} d="M34 22 L104 18 L108 68 L36 72 Z" />
            <Draw inView color="var(--color-paper)" delay={0.6} d="M26 84 L18 104 L128 100 L118 78" />
            <Draw inView color="var(--color-paper)" delay={0.8} d="M96 92 h14" />
          </g>
          <text x="48" y="50" fontFamily="var(--font-mono)" fontSize="13" fill="var(--color-highlight)">
            {copied ? 'copied!' : '>_'}
          </text>
        </svg>
      </motion.button>
      <p className="mt-2 font-mono text-[11px] text-paper/40">{copied ? 'paste it in a terminal 👀' : 'click the computer'}</p>
    </div>
  )
}

export default function Footer() {
  const items = [...FOOTER_MARQUEE, ...FOOTER_MARQUEE]
  return (
    <footer className="relative overflow-hidden pt-16 pb-12">
      <Computer />
      <div className="mt-14 overflow-hidden border-y border-dashed border-paper/15 py-4" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-hand text-[22px] text-paper/80">
          {items.map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t}
              <span className="text-ink">✶</span>
            </span>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1080px] flex-col items-center gap-4 px-6 text-center">
        <p className="font-script text-[56px] leading-none font-bold text-ink">{PROFILE.firstName}</p>
        <p className="font-mono text-[11px] tracking-[0.2em] text-paper/40 uppercase">
          © {new Date().getFullYear()} {PROFILE.name} · hand-made in Goa
        </p>
      </div>
    </footer>
  )
}
