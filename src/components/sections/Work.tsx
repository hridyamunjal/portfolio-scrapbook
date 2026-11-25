import { useCallback, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { PROJECTS, type Project } from '../../data/content'
import { tilt } from '../../lib/utils'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import ProjectViz from '../doodles/ProjectViz'
import ProjectModal from '../ui/ProjectModal'
import SectionTitle from '../ui/SectionTitle'

const RULER = Array.from({ length: 18 }, (_, i) => i + 1)

function MatCard({
  project,
  index,
  z,
  canDrag,
  bounds,
  onLift,
  onOpen,
}: {
  project: Project
  index: number
  z: number
  canDrag: boolean
  bounds: React.RefObject<HTMLDivElement | null>
  onLift: () => void
  onOpen: () => void
}) {
  const dragged = useRef(false)
  return (
    <motion.div
      drag={canDrag}
      dragConstraints={bounds}
      dragElastic={0.12}
      dragMomentum={false}
      onPointerDown={onLift}
      onDragStart={() => {
        dragged.current = true
      }}
      onDragEnd={() => {
        // let the click that follows a drag be swallowed
        window.setTimeout(() => (dragged.current = false), 0)
      }}
      onClick={() => !dragged.current && onOpen()}
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt(index, 3) }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.08, type: 'spring', stiffness: 120, damping: 16 }}
      whileHover={{ rotate: 0, scale: 1.02 }}
      whileDrag={{ scale: 1.05, rotate: 0, cursor: 'grabbing', boxShadow: '0 40px 60px -20px rgba(0,0,0,.8)' }}
      style={{ zIndex: z }}
      className={`group relative rounded-2xl bg-paper-hi p-1.5 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.85)] ${
        canDrag ? 'cursor-grab touch-none' : 'cursor-pointer'
      } ${index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`}
    >
      <div className="pointer-events-none overflow-hidden rounded-xl">
        <ProjectViz kind={project.viz} title={project.title} />
      </div>
      <div className="flex items-end justify-between gap-3 px-3 pt-3 pb-2 text-pencil">
        <div>
          <p className="font-mono text-[10px] tracking-[0.18em] text-ink uppercase">{project.tag}</p>
          <h3 className="font-serif text-[24px] leading-tight">{project.title}</h3>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onOpen()
          }}
          onPointerDown={(e) => e.stopPropagation()}
          className="shrink-0 rounded-full border-2 border-pencil px-3 py-1 font-hand text-[15px] transition-colors hover:border-ink hover:bg-ink hover:text-paper-hi"
        >
          open ↗
        </button>
      </div>
    </motion.div>
  )
}

export default function Work() {
  const matRef = useRef<HTMLDivElement>(null)
  const canDrag = useMediaQuery('(pointer: fine) and (min-width: 768px)')
  const [order, setOrder] = useState<string[]>(() => PROJECTS.map((p) => p.slug))
  const [open, setOpen] = useState<Project | null>(null)
  const close = useCallback(() => setOpen(null), [])

  const lift = (slug: string) => setOrder((prev) => [...prev.filter((s) => s !== slug), slug])

  return (
    <section id="work" aria-labelledby="work-title" className="relative z-20 px-4 pt-10 pb-6 sm:px-8">
      <div className="mx-auto max-w-[1080px]">
        <SectionTitle
          id="work-title"
          kicker="the work —"
          aside={canDrag ? 'drag things around. it’s a cutting mat, it can take it. click a card to open the case file.' : 'tap a card to open the case file.'}
        >
          Things I’ve built, pinned to the mat.
        </SectionTitle>

        <div className="cutting-mat relative rounded-[28px] p-3 shadow-[0_50px_100px_-40px_rgba(0,0,0,0.9)] sm:p-4">
          {/* rulers */}
          <div aria-hidden="true" className="pointer-events-none absolute top-1.5 right-10 left-10 hidden justify-between font-mono text-[10px] text-paper/45 sm:flex">
            {RULER.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute top-10 bottom-14 left-2 hidden flex-col justify-between font-mono text-[10px] text-paper/45 sm:flex">
            {RULER.slice(0, 12).map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full opacity-30" preserveAspectRatio="none" viewBox="0 0 100 100">
            <line x1="0" y1="100" x2="100" y2="0" stroke="var(--color-paper)" strokeWidth="0.15" vectorEffect="non-scaling-stroke" />
            <line x1="0" y1="60" x2="60" y2="0" stroke="var(--color-paper)" strokeWidth="0.15" vectorEffect="non-scaling-stroke" strokeDasharray="4 4" />
          </svg>

          <div ref={matRef} className="relative grid gap-6 p-4 pt-8 sm:p-10 md:grid-cols-2 lg:grid-cols-6 lg:gap-8">
            {PROJECTS.map((p, i) => (
              <MatCard
                key={p.slug}
                project={p}
                index={i}
                z={10 + order.indexOf(p.slug)}
                canDrag={canDrag}
                bounds={matRef}
                onLift={() => lift(p.slug)}
                onOpen={() => setOpen(p)}
              />
            ))}
          </div>
          <p className="px-6 pb-3 text-right font-hand text-[19px] text-paper/80">measure twice, ship once.</p>
        </div>
      </div>
      <ProjectModal project={open} onClose={close} />
    </section>
  )
}
