import { useState } from 'react'
import { motion } from 'framer-motion'
import cartoon from '../../assets/avatar.jpg'
import real from '../../assets/avatar-real.png'

/**
 * Die-cut avatar sticker. Hover / touch peels the illustration back to the
 * real photo, with the blush overlay carried over from the previous site.
 */
export default function Sticker({ className = '' }: { className?: string }) {
  const [peeled, setPeeled] = useState(false)
  return (
    <motion.button
      type="button"
      aria-label="Avatar sticker — hover to see the real photo"
      onMouseEnter={() => setPeeled(true)}
      onMouseLeave={() => setPeeled(false)}
      onTouchStart={() => setPeeled(true)}
      onTouchEnd={() => setPeeled(false)}
      onFocus={() => setPeeled(true)}
      onBlur={() => setPeeled(false)}
      initial={{ rotate: -6, scale: 0.6, opacity: 0 }}
      animate={{ rotate: peeled ? 2 : -6, scale: peeled ? 1.04 : 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      className={`relative aspect-square rounded-full bg-paper-hi p-[7px] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45),0_2px_0_rgba(0,0,0,0.12)] ${className}`}
    >
      <span className="relative block size-full overflow-hidden rounded-full">
        <img src={cartoon} alt="" className="absolute inset-0 size-full object-cover" draggable={false} />
        <motion.img
          src={real}
          alt="Hridya Munjal"
          animate={{ opacity: peeled ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 size-full scale-[1.16] object-cover object-[50%_30%]"
          draggable={false}
        />
        <motion.span
          aria-hidden="true"
          animate={{ opacity: peeled ? 1 : 0 }}
          transition={{ duration: 0.35, delay: 0.08 }}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 33% 58%, rgba(224,78,57,.45), transparent 12%), radial-gradient(circle at 67% 58%, rgba(224,78,57,.45), transparent 12%)',
          }}
        />
      </span>
    </motion.button>
  )
}
