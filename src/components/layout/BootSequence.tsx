import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { EASE } from '../../lib/motion'

const LINES = [
  'initializing quant.terminal',
  'mounting market-data feed',
  'loading strategy models',
  'calibrating volatility surface',
  'wiring dealer-gamma engine',
  'establishing session · jayavardhan',
]

interface BootSequenceProps {
  onDone: () => void
}

/**
 * One-time terminal boot overlay shown on page load. Types boot lines with a
 * progress bar, then signals completion (App lifts it to reveal the hero).
 * Skipped under reduced motion by the parent.
 */
export function BootSequence({ onDone }: BootSequenceProps) {
  const [shown, setShown] = useState(0)
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const timers: number[] = []
    const step = 240
    LINES.forEach((_, i) => {
      timers.push(
        window.setTimeout(() => {
          setShown(i + 1)
          setProgress(Math.round(((i + 1) / LINES.length) * 100))
        }, step * (i + 1)),
      )
    })
    const total = step * (LINES.length + 1)
    timers.push(window.setTimeout(() => setReady(true), total))
    timers.push(window.setTimeout(() => onDoneRef.current(), total + 680))

    return () => {
      timers.forEach((t) => clearTimeout(t))
      document.body.style.overflow = prevOverflow
    }
  }, [])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-void px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: EASE } }}
    >
      <div className="terminal-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-[100px]"
        style={{ background: 'radial-gradient(circle, rgba(45,212,167,0.16), transparent 70%)' }}
        aria-hidden="true"
      />

      <motion.div
        className="relative w-full max-w-md font-mono text-xs"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        exit={{ opacity: 0, y: -10, transition: { duration: 0.4, ease: EASE } }}
      >
        {/* header */}
        <div className="mb-6 flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-md border border-mint/40 bg-mint/5 font-bold text-mint">
            JJ
          </span>
          <span className="tracking-[0.18em] text-ink-dim">QUANT.TERMINAL</span>
          <span className="ml-auto text-[0.65rem] tracking-[0.1em] text-ink-faint">v2 // boot</span>
        </div>

        {/* boot lines */}
        <div className="space-y-1.5">
          {LINES.map((line, i) => {
            const done = i < shown
            return (
              <div
                key={line}
                className="flex items-center justify-between gap-3 transition-opacity duration-300"
                style={{ opacity: done ? 1 : 0.22 }}
              >
                <span className="truncate text-ink-dim">
                  <span className="text-mint">›</span> {line}
                  <span className="text-ink-faint"> ·············</span>
                </span>
                <span className={`shrink-0 ${done ? 'text-mint' : 'text-ink-faint'}`}>
                  {done ? 'OK' : '··'}
                </span>
              </div>
            )
          })}
        </div>

        {/* progress */}
        <div className="mt-6">
          <div className="h-px w-full overflow-hidden bg-hair">
            <div
              className="h-full bg-mint transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%`, boxShadow: '0 0 8px rgba(45,212,167,0.6)' }}
            />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[0.65rem] tracking-[0.1em]">
            <span className={ready ? 'text-mint' : 'text-ink-faint'}>
              {ready ? '▲ READY · JJ:IN' : 'loading'}
              {!ready && <span className="caret ml-1" />}
            </span>
            <span className="tabular-nums text-mint">{progress}%</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}
