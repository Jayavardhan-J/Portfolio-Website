import { motion } from 'framer-motion'
import { useId } from 'react'
import { EASE, inView } from '../../lib/motion'

interface SparklineProps {
  data: number[]
  className?: string
  /** css color string */
  stroke?: string
}

const W = 132
const H = 40

/** a tiny instrument sparkline that draws itself in when scrolled into view */
export function Sparkline({ data, className, stroke = 'var(--color-mint)' }: SparklineProps) {
  const id = useId().replace(/:/g, '')
  const n = data.length
  const pts = data.map((v, i) => {
    const x = (i / (n - 1)) * W
    const y = H - 3 - v * (H - 8)
    return [x, y] as const
  })
  const line = 'M ' + pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L ')
  const area = `${line} L ${W},${H} L 0,${H} Z`
  const last = pts[pts.length - 1]

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sp-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.28" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={area}
        fill={`url(#sp-${id})`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={inView}
        transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke={stroke}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={inView}
        transition={{ duration: 1.2, ease: EASE }}
      />
      <motion.circle
        cx={last[0]}
        cy={last[1]}
        r={2.2}
        fill={stroke}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={inView}
        transition={{ duration: 0.4, ease: EASE, delay: 1.1 }}
      />
    </svg>
  )
}
