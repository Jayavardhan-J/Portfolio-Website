import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion } from 'framer-motion'

/** a chart-style crosshair that tracks the cursor — fine pointers only */
export function Crosshair() {
  const reduce = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)

  useEffect(() => {
    if (reduce) return
    const mq = window.matchMedia('(pointer: fine)')
    if (!mq.matches) return
    setEnabled(true)

    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [reduce, x, y])

  if (!enabled) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] hidden lg:block" aria-hidden="true">
      <motion.div style={{ y }} className="absolute inset-x-0 top-0 h-px bg-amber/15" />
      <motion.div style={{ x }} className="absolute inset-y-0 left-0 w-px bg-amber/15" />
      <motion.div
        style={{ x, y }}
        className="absolute left-0 top-0 -ml-2 -mt-2 grid h-4 w-4 place-items-center rounded-[3px] border border-amber/40"
      >
        <span className="h-[3px] w-[3px] rounded-full bg-amber/70" />
      </motion.div>
    </div>
  )
}
