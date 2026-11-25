import type { NotePaper } from '../../data/content'

const PAPER: Record<NotePaper, string> = {
  ruled: 'ruled torn-top text-pencil',
  graph: 'graph-paper torn-bottom text-pencil [background-size:22px_22px]',
  kraft: 'bg-kraft torn-top text-pencil',
}

const FONT: Record<'hand' | 'mono' | 'serif', string> = {
  hand: 'font-hand text-[30px] leading-[28px] pt-[18px] pl-12 md:text-[34px]',
  mono: 'font-mono text-[22px] leading-[1.3] tracking-tight md:text-[27px]',
  serif: 'font-serif italic text-[40px] leading-[1] md:text-[54px]',
}

export default function TornNote({
  text,
  paper,
  font,
}: {
  text: string
  paper: NotePaper
  font: 'hand' | 'mono' | 'serif'
}) {
  return (
    <div className="relative">
      {paper === 'kraft' && (
        <svg viewBox="0 0 24 60" aria-hidden="true" className="absolute -top-6 left-8 z-10 h-14 w-6">
          <path
            d="M7 40 V12 a5 5 0 0 1 10 0 V46 a8 8 0 0 1 -16 0 V20"
            fill="none"
            stroke="#9a948c"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      )}
      {paper === 'graph' && <span aria-hidden="true" className="tape absolute -top-3 left-1/2 z-10 h-6 w-24 -translate-x-1/2 -rotate-3" />}
      <div
        className={`grain w-[min(78vw,330px)] px-7 py-7 md:w-[420px] md:px-9 md:py-9 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)] ${PAPER[paper]} ${FONT[font]}`}
      >
        <p className="relative z-10">{text}</p>
      </div>
    </div>
  )
}
