import { motion } from 'framer-motion'
import type { VizKind } from '../../data/content'

const W = 320
const H = 200
const INK = '#e04e39'
const PAPER = '#fbf3ea'
const PENCIL = '#2b2622'

function mix(a: string, b: string, t: number): string {
  const pa = a.match(/\w\w/g)!.map((h) => parseInt(h, 16))
  const pb = b.match(/\w\w/g)!.map((h) => parseInt(h, 16))
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * t)).join(',')})`
}

/** Option value surface V(S, τ): smooth softplus approximation of a call. */
function PdeHeatmap() {
  const cols = 22
  const rows = 12
  const K = 0.5
  const cw = 260 / cols
  const ch = 150 / rows
  const cells = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const S = c / (cols - 1)
      const tau = 0.02 + (r / (rows - 1)) * 0.4
      const s = 0.35 * Math.sqrt(tau)
      const v = s * Math.log1p(Math.exp((S - K) / s))
      cells.push(
        <rect
          key={`${r}-${c}`}
          x={40 + c * cw}
          y={20 + r * ch}
          width={cw + 0.5}
          height={ch + 0.5}
          fill={mix('f4e3cf', 'e04e39', Math.min(1, v / 0.55))}
        />,
      )
    }
  }
  return (
    <>
      <rect width={W} height={H} fill="#1f1d1b" />
      {cells}
      <path d="M40 172 H302 M40 20 V172" stroke={PAPER} strokeWidth="1.2" />
      <path d={`M${40 + 260 * K} 20 V172`} stroke={PENCIL} strokeWidth="1.4" strokeDasharray="4 4" />
      <text x={44 + 260 * K} y="34" fill={PENCIL} fontSize="11" fontFamily="var(--font-mono)">K</text>
      {[0.15, 0.3, 0.45].map((lvl) => (
        <path
          key={lvl}
          d={Array.from({ length: rows }, (_, r) => {
            const tau = 0.02 + (r / (rows - 1)) * 0.4
            const s = 0.35 * Math.sqrt(tau)
            // invert the softplus to find S where V(S, τ) = lvl
            const S = Math.min(1, Math.max(0, K + s * Math.log(Math.expm1(lvl / s))))
            return `${r === 0 ? 'M' : 'L'}${(40 + S * 260).toFixed(1)} ${(20 + (r + 0.5) * ch).toFixed(1)}`
          }).join(' ')}
          fill="none"
          stroke={PAPER}
          strokeWidth="1"
          strokeOpacity="0.8"
        />
      ))}
      <text x="292" y="188" fill={PAPER} fontSize="11" fontFamily="var(--font-mono)">S</text>
      <text x="22" y="30" fill={PAPER} fontSize="11" fontFamily="var(--font-mono)">τ</text>
      <text x="44" y="14" fill={PAPER} fontSize="10" fontFamily="var(--font-mono)" opacity="0.7">∂V/∂t + ½σ²S²∂²V/∂S² + rS∂V/∂S − rV = 0</text>
    </>
  )
}

function AgentGraph() {
  const nodes = [
    { x: 160, y: 100, label: 'orchestrator', main: true },
    { x: 60, y: 46, label: 'inventory' },
    { x: 260, y: 46, label: 'quoting' },
    { x: 60, y: 160, label: 'fulfilment' },
    { x: 260, y: 160, label: 'restock' },
  ]
  return (
    <>
      <rect width={W} height={H} fill={PAPER} />
      {nodes.slice(1).map((n, i) => (
        <motion.line
          key={n.label}
          x1={160}
          y1={100}
          x2={n.x}
          y2={n.y}
          stroke={INK}
          strokeWidth="1.6"
          strokeDasharray="5 5"
          animate={{ strokeDashoffset: [0, -20] }}
          transition={{ repeat: Infinity, duration: 1.2 + i * 0.2, ease: 'linear' }}
        />
      ))}
      {nodes.map((n) => (
        <g key={n.label}>
          <rect
            x={n.x - (n.main ? 52 : 40)}
            y={n.y - 14}
            width={n.main ? 104 : 80}
            height={28}
            rx={8}
            fill={n.main ? INK : PAPER}
            stroke={n.main ? INK : PENCIL}
            strokeWidth="1.6"
          />
          <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontFamily="var(--font-mono)" fill={n.main ? PAPER : PENCIL}>
            {n.label}
          </text>
        </g>
      ))}
      <text x="160" y="140" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill={PENCIL} opacity="0.6">8 typed tools · SQLite ledger</text>
    </>
  )
}

function FusionBars() {
  const bars = [
    { label: 'text only', v: 65 },
    { label: 'parallel', v: 75 },
    { label: 'early fusion', v: 80 },
  ]
  return (
    <>
      <rect width={W} height={H} fill={PAPER} />
      {[50, 60, 70, 80].map((g) => (
        <g key={g}>
          <line x1="40" x2="300" y1={180 - (g - 40) * 3.5} y2={180 - (g - 40) * 3.5} stroke={PENCIL} strokeOpacity="0.12" />
          <text x="34" y={184 - (g - 40) * 3.5} textAnchor="end" fontSize="9" fontFamily="var(--font-mono)" fill={PENCIL} opacity="0.6">{g}</text>
        </g>
      ))}
      {bars.map((b, i) => {
        const h = (b.v - 40) * 3.5
        return (
          <g key={b.label}>
            <motion.rect
              x={62 + i * 82}
              width={56}
              rx={4}
              fill={i === 2 ? INK : PENCIL}
              initial={{ height: 0, y: 180 }}
              whileInView={{ height: h, y: 180 - h }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.15, type: 'spring', stiffness: 80, damping: 14 }}
            />
            <text x={90 + i * 82} y={172 - h} textAnchor="middle" fontSize="14" fontFamily="var(--font-serif)" fill={PENCIL}>{b.v}%</text>
            <text x={90 + i * 82} y={195} textAnchor="middle" fontSize="9" fontFamily="var(--font-mono)" fill={PENCIL}>{b.label}</text>
          </g>
        )
      })}
    </>
  )
}

function RagFunnel() {
  const dots = Array.from({ length: 64 }, (_, i) => ({ x: 24 + (i % 8) * 12, y: 34 + Math.floor(i / 8) * 18 }))
  return (
    <>
      <rect width={W} height={H} fill="#1f1d1b" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="3" fill={PAPER} opacity={0.35 + ((i * 37) % 10) / 20} />
      ))}
      <text x="66" y="20" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill={PAPER}>HNSW top-128</text>
      <path d="M128 30 L208 80 V120 L128 170 Z" fill="none" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <text x="168" y="104" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill={PAPER}>rerank</text>
      {[0, 1, 2].map((i) => (
        <motion.rect
          key={i}
          x={236}
          y={64 + i * 26}
          width={64}
          height={18}
          rx={4}
          fill={INK}
          initial={{ opacity: 0, x: 210 }}
          whileInView={{ opacity: 1, x: 236 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + i * 0.15 }}
        />
      ))}
      <text x="268" y="160" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fill={PAPER}>top 3</text>
      <text x="300" y="190" textAnchor="end" fontSize="12" fontFamily="var(--font-serif)" fill={INK}>10s → 3ms</text>
    </>
  )
}

function SiteThumb() {
  return (
    <>
      <rect width={W} height={H} fill="#1f1d1b" />
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={i} x="8" y={10 + i * 31} width="20" height="24" rx="4" fill={INK} />
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <rect key={`r${i}`} x="292" y={10 + i * 31} width="20" height="24" rx="4" fill={INK} />
      ))}
      <rect x="46" y="26" width="228" height="150" rx="14" fill={INK} />
      <rect x="54" y="34" width="212" height="134" rx="9" fill="#f4e3cf" />
      <text x="70" y="72" fontSize="26" fontFamily="var(--font-script)" fill={INK} fontWeight="700">Hridya</text>
      <text x="70" y="104" fontSize="17" fontFamily="var(--font-serif)" fill={PENCIL}>I make messy data</text>
      <text x="70" y="126" fontSize="20" fontFamily="var(--font-script)" fill={INK} fontWeight="700">behave.</text>
      <circle cx="222" cy="112" r="28" fill={PAPER} stroke={PENCIL} strokeWidth="1.2" />
    </>
  )
}

const VIZ: Record<VizKind, () => React.JSX.Element> = {
  pde: PdeHeatmap,
  agents: AgentGraph,
  fusion: FusionBars,
  rag: RagFunnel,
  site: SiteThumb,
}

export default function ProjectViz({ kind, title }: { kind: VizKind; title: string }) {
  const Viz = VIZ[kind]
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Illustration for ${title}`} className="block w-full">
      <Viz />
    </svg>
  )
}
