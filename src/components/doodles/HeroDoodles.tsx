import Draw from './Draw'

/** Margin doodles around the avatar sticker. Drawn in a 520×460 box. */
export default function HeroDoodles() {
  const base = 0.9
  return (
    <svg viewBox="0 0 520 460" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
      {/* candlestick chart, top left */}
      <g>
        <Draw d="M30 40 V150 H170" delay={base} width={2} />
        {[
          { x: 52, hi: 70, lo: 132, o: 118, c: 92, up: true },
          { x: 78, hi: 84, lo: 136, o: 96, c: 120, up: false },
          { x: 104, hi: 60, lo: 120, o: 112, c: 78, up: true },
          { x: 130, hi: 42, lo: 96, o: 84, c: 52, up: true },
          { x: 156, hi: 30, lo: 70, o: 56, c: 38, up: true },
        ].map((k, i) => (
          <g key={k.x}>
            <Draw d={`M${k.x} ${k.hi} V${k.lo}`} delay={base + 0.3 + i * 0.1} duration={0.3} width={1.8} />
            <Draw
              d={`M${k.x - 7} ${Math.min(k.o, k.c)} h14 v${Math.abs(k.o - k.c)} h-14 Z`}
              delay={base + 0.35 + i * 0.1}
              duration={0.35}
              width={1.8}
              fill={k.up ? 'var(--color-paper)' : 'var(--color-ink)'}
            />
          </g>
        ))}
      </g>

      {/* "that's me" arrow, right */}
      <Draw d="M470 118 C 470 160, 440 182, 400 188" delay={base + 1.2} width={2.2} />
      <Draw d="M410 178 L 398 189 L 412 197" delay={base + 1.6} duration={0.25} width={2.2} />
      <text x="430" y="104" fontFamily="var(--font-hand)" fontSize="22" fill="var(--color-ink)" transform="rotate(8 430 104)">
        that’s me
      </text>

      {/* bell curve, bottom left */}
      <Draw d="M22 430 C 70 430, 82 330, 122 330 S 174 430, 222 430" delay={base + 0.6} duration={1.1} width={2.2} />
      <Draw d="M122 330 V430" delay={base + 1.5} duration={0.3} width={1.4} strokeDasharray="4 5" />
      <text x="114" y="452" fontFamily="var(--font-mono)" fontSize="13" fill="var(--color-pencil-soft)">μ</text>
      <text x="150" y="350" fontFamily="var(--font-hand)" fontSize="17" fill="var(--color-pencil-soft)">68.2%</text>

      {/* chai cup, bottom right */}
      <g transform="translate(410 350)">
        <Draw d="M0 22 H56 L50 78 H6 Z" delay={base + 1.0} width={2.2} fill="var(--color-paper-hi)" />
        <Draw d="M56 32 C 76 32, 76 58, 52 58" delay={base + 1.3} duration={0.4} width={2.2} />
        <Draw d="M18 12 C 14 4, 24 0, 20 -10" delay={base + 1.6} duration={0.5} width={1.8} />
        <Draw d="M34 12 C 30 4, 40 0, 36 -10" delay={base + 1.75} duration={0.5} width={1.8} />
        <text x="10" y="58" fontFamily="var(--font-hand)" fontSize="15" fill="var(--color-ink)">chai</text>
      </g>

      {/* sparkles */}
      <Draw d="M380 40 V70 M365 55 H395" delay={base + 2} duration={0.3} width={2} />
      <Draw d="M222 22 V38 M214 30 H230" delay={base + 2.1} duration={0.3} width={1.6} />
      <Draw d="M300 420 l8 8 m0 -8 l-8 8" delay={base + 2.2} duration={0.3} width={1.6} />
    </svg>
  )
}
