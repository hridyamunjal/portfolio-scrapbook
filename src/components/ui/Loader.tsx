import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { GREETINGS } from '../../data/content'

const KEY = 'hm-scrapbook-seen'
const STEP_MS = 520

function alreadySeen(): boolean {
  try {
    return window.sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

function markSeen(): void {
  try {
    window.sessionStorage.setItem(KEY, '1')
  } catch {
    // storage blocked (private mode etc.) — the loader just shows again next time
  }
}

/** A quick "hello" in each language Hridya speaks. Once per session. */
export default function Loader() {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(() => !reduce && !alreadySeen())
  const [i, setI] = useState(0)

  useEffect(() => {
    if (!visible) return
    if (i < GREETINGS.length - 1) {
      const id = window.setTimeout(() => setI((n) => n + 1), STEP_MS)
      return () => window.clearTimeout(id)
    }
    const id = window.setTimeout(() => {
      markSeen()
      setVisible(false)
    }, STEP_MS + 250)
    return () => window.clearTimeout(id)
  }, [i, visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          exit={{ y: '-100%', borderBottomLeftRadius: '50%', borderBottomRightRadius: '50%' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] grid place-items-center bg-ink"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={GREETINGS[i].text}
              initial={{ opacity: 0, y: 20, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: -2 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.22 }}
              className="font-script text-[72px] font-bold text-paper-hi sm:text-[104px]"
            >
              {GREETINGS[i].text}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
