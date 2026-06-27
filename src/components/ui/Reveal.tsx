import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE, inView } from '../../lib/motion'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'li' | 'span'
}

/** scroll-triggered fade-up; honors reduced motion automatically via framer */
export function Reveal({ children, className, delay = 0, y = 24, as = 'div' }: RevealProps) {
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Comp>
  )
}
