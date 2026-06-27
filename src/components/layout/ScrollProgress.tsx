import { motion, useScroll, useSpring } from 'framer-motion'

/** thin P&L-colored progress line pinned to the very top edge */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  return (
    <motion.div
      style={{
        scaleX,
        background: 'linear-gradient(90deg, var(--color-mint), var(--color-amber))',
      }}
      className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left"
      aria-hidden="true"
    />
  )
}
