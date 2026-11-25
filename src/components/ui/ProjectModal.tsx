import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import type { Project } from '../../data/content'
import ProjectViz from '../doodles/ProjectViz'

export default function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!project) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  // Portal to <body> so the dialog escapes the Work section's stacking context.
  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
        >
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            initial={{ y: 80, rotate: -3, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: 60, rotate: 3, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 160, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="grain relative my-10 w-full max-w-2xl rounded-[18px] bg-paper p-6 text-pencil shadow-2xl sm:p-9"
          >
            <span aria-hidden="true" className="tape absolute -top-3 left-10 h-7 w-28 -rotate-6" />
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close case file"
              className="absolute top-4 right-4 z-10 grid size-10 place-items-center rounded-full font-hand text-2xl text-ink hover:bg-paper-2"
            >
              ✕
            </button>
            <div className="relative z-10">
              <p className="font-mono text-[11px] tracking-[0.2em] text-ink uppercase">
                case file · {project.tag}
              </p>
              <h3 id="case-title" className="mt-2 font-serif text-[40px] leading-none sm:text-[52px]">
                {project.title}
              </h3>
              <p className="mt-1 font-hand text-[18px] text-pencil-soft">{project.period}</p>
              <div className="mt-5 overflow-hidden rounded-xl border-[6px] border-paper-hi shadow-md">
                <ProjectViz kind={project.viz} title={project.title} />
              </div>
              <p className="mt-5 text-[16px] leading-relaxed">{project.summary}</p>
              <ul className="mt-4 space-y-2.5">
                {project.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-[14.5px] leading-relaxed text-pencil/85">
                    <span aria-hidden="true" className="mt-0.5 font-hand text-ink">✓</span>
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="rounded-sm bg-pencil px-2.5 py-1 font-mono text-[11px] tracking-wider text-paper uppercase">
                    {s}
                  </span>
                ))}
              </div>
              {project.href && (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-block font-hand text-[20px] text-ink hand-underline"
                >
                  view the source ↗
                </a>
              )}
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
