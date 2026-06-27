import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { milestones } from '../../data/profile'
import { EASE } from '../../lib/motion'

const VB_W = 1000
const VB_H = 440
const PAD = { l: 60, r: 92, t: 60, b: 70 }
const PLOT_W = VB_W - PAD.l - PAD.r
const PLOT_H = VB_H - PAD.t - PAD.b
const BASE_Y = PAD.t + PLOT_H
const N = milestones.length

const xAt = (i: number) => PAD.l + (i / (N - 1)) * PLOT_W
const yAt = (v: number) => BASE_Y - (v / 100) * PLOT_H

/**
 * THE SIGNATURE — a career rendered as a live equity curve.
 * Hover or focus any marker to read the milestone in the quote panel.
 */
export function EquityCurve() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(N - 1)

  const pts = milestones.map((m, i) => [xAt(i), yAt(m.y)] as const)
  const line = 'M ' + pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' L ')
  const area = `${line} L ${xAt(N - 1).toFixed(1)},${BASE_Y} L ${PAD.l},${BASE_Y} Z`
  const levels = [0, 25, 50, 75, 100]

  const m = milestones[active]
  const prev = milestones[Math.max(0, active - 1)]
  const delta = (m.y - prev.y).toFixed(1)
  const isNow = active === N - 1

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        className="block h-auto w-full"
        role="img"
        aria-label="Jayavardhan's career trajectory plotted as an equity curve, climbing from graduation in 2022 to present."
      >
        <defs>
          <linearGradient id="eq-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-mint)" stopOpacity="0.20" />
            <stop offset="100%" stopColor="var(--color-mint)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* horizontal grid + right-side index axis */}
        {levels.map((lv) => {
          const y = yAt(lv)
          return (
            <g key={lv}>
              <line
                x1={PAD.l}
                y1={y}
                x2={PAD.l + PLOT_W}
                y2={y}
                stroke="var(--color-grid)"
                strokeWidth={1}
              />
              <text
                x={PAD.l + PLOT_W + 14}
                y={y + 4}
                fill="var(--color-ink-faint)"
                fontFamily="var(--font-mono)"
                fontSize="12"
              >
                {lv}
              </text>
            </g>
          )
        })}

        {/* area under curve */}
        <motion.path
          d={area}
          fill="url(#eq-area)"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: EASE, delay: reduce ? 0 : 0.9 }}
        />

        {/* the curve, drawing in */}
        <motion.path
          d={line}
          fill="none"
          stroke="var(--color-mint)"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          style={{ filter: 'drop-shadow(0 0 7px rgba(45,212,167,0.45))' }}
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.9, ease: EASE }}
        />

        {/* active vertical guide */}
        <line
          x1={pts[active][0]}
          y1={pts[active][1]}
          x2={pts[active][0]}
          y2={BASE_Y}
          stroke="var(--color-amber)"
          strokeWidth={1}
          strokeDasharray="3 4"
          opacity={0.55}
        />

        {/* markers + year ticks */}
        {milestones.map((mil, i) => {
          const [x, y] = pts[i]
          const isActive = i === active
          const isLast = i === N - 1
          return (
            <g key={mil.t}>
              {isLast && !reduce && (
                <circle cx={x} cy={y} r={7} fill="none" stroke="var(--color-mint)" strokeWidth={1.5}>
                  <animate attributeName="r" values="6;17;6" dur="2.6s" repeatCount="indefinite" />
                  <animate
                    attributeName="opacity"
                    values="0.7;0;0.7"
                    dur="2.6s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}
              <motion.circle
                cx={x}
                cy={y}
                r={isActive ? 7 : 4.5}
                fill={isLast ? 'var(--color-mint)' : 'var(--color-void)'}
                stroke="var(--color-mint)"
                strokeWidth={2}
                tabIndex={0}
                role="button"
                aria-label={`${mil.t}: ${mil.label}. ${mil.detail}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                style={{ cursor: 'pointer', outlineOffset: '3px' }}
                initial={reduce ? false : { scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4, ease: EASE, delay: reduce ? 0 : 0.95 + i * 0.14 }}
              />
              <text
                x={x}
                y={BASE_Y + 26}
                textAnchor="middle"
                fill={isActive ? 'var(--color-mint)' : 'var(--color-ink-faint)'}
                fontFamily="var(--font-mono)"
                fontSize="12.5"
                letterSpacing="0.04em"
              >
                {mil.t}
              </text>
            </g>
          )
        })}

        {/* invisible full-height hit-bands — hover anywhere in a milestone's
            column (including its year label) activates it, not just the dot */}
        {milestones.map((mil, i) => {
          const spacing = PLOT_W / (N - 1)
          const left = i === 0 ? PAD.l : xAt(i) - spacing / 2
          const right = i === N - 1 ? PAD.l + PLOT_W : xAt(i) + spacing / 2
          return (
            <rect
              key={`hit-${mil.t}`}
              x={left}
              y={PAD.t - 8}
              width={right - left}
              height={BASE_Y + 40 - (PAD.t - 8)}
              fill="transparent"
              style={{ pointerEvents: 'all', cursor: 'pointer' }}
              onMouseEnter={() => setActive(i)}
              aria-hidden="true"
            />
          )
        })}
      </svg>

      {/* live quote readout — sits below the chart so it never overlaps the curve */}
      <motion.div
        key={active}
        initial={reduce ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-hair bg-void/40 px-3 py-2.5"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.16em]">
            <span className="text-amber">{m.t}</span>
            <span className="flex items-center gap-1.5 text-mint">
              <span className={`h-1.5 w-1.5 rounded-full bg-mint ${isNow ? 'live-dot' : ''}`} />
              {isNow ? 'LIVE' : 'PLOTTED'}
            </span>
          </div>
          <div className="mt-1 truncate font-display text-sm text-ink">{m.label}</div>
          <div className="truncate text-[0.72rem] text-ink-dim">{m.detail}</div>
        </div>
        <div className="shrink-0 text-right font-mono text-[0.7rem]">
          <div className="text-ink-dim">
            IDX <span className="text-ink">{m.y.toFixed(1)}</span>
          </div>
          <div className="mt-1 text-mint">▲ +{delta}</div>
        </div>
      </motion.div>
    </div>
  )
}
