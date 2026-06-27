import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

interface Candle {
  o: number
  c: number
  hi: number
  lo: number
  up: boolean
}

const SLOT = 15 // px per candle slot
const SPEED = 0.16 // px per frame leftward drift

/** a faint candlestick stream drifting behind the hero — ambient, never loud */
export function AmbientCandles({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let candles: Candle[] = []
    let seed = 0
    let offset = 0
    let raf = 0

    function make(s: number): Candle {
      const wave = Math.sin(s * 0.22) * 0.34 + Math.sin(s * 0.061) * 0.28 + Math.sin(s * 0.013) * 0.18
      const o = 0.5 + wave * 0.5
      const c = o + Math.sin(s * 0.9 + 1.3) * 0.07
      const hi = Math.max(o, c) + 0.035 + Math.abs(Math.sin(s * 1.7)) * 0.03
      const lo = Math.min(o, c) - 0.035 - Math.abs(Math.cos(s * 1.3)) * 0.03
      return { o, c, hi, lo, up: c >= o }
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas!.width = Math.max(1, Math.floor(w * dpr))
      canvas!.height = Math.max(1, Math.floor(h * dpr))
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.ceil(w / SLOT) + 4
      seed = 0
      candles = Array.from({ length: count }, () => make(seed++))
      offset = 0
    }

    const yOf = (v: number) => h - v * h

    function draw() {
      ctx!.clearRect(0, 0, w, h)
      for (let i = 0; i < candles.length; i++) {
        const cd = candles[i]
        const x = i * SLOT - offset
        const cx = x + SLOT / 2
        const color = cd.up ? '45,212,167' : '90,99,115'
        // wick
        ctx!.strokeStyle = `rgba(${color},0.16)`
        ctx!.lineWidth = 1
        ctx!.beginPath()
        ctx!.moveTo(cx, yOf(cd.hi))
        ctx!.lineTo(cx, yOf(cd.lo))
        ctx!.stroke()
        // body
        const yo = yOf(cd.o)
        const yc = yOf(cd.c)
        const top = Math.min(yo, yc)
        const bh = Math.max(2, Math.abs(yo - yc))
        ctx!.fillStyle = `rgba(${color},${cd.up ? 0.18 : 0.13})`
        ctx!.fillRect(x + SLOT * 0.24, top, SLOT * 0.52, bh)
      }
    }

    function frame() {
      offset += SPEED
      if (offset >= SLOT) {
        offset -= SLOT
        candles.shift()
        candles.push(make(seed++))
      }
      draw()
      raf = requestAnimationFrame(frame)
    }

    resize()
    const onResize = () => resize()
    window.addEventListener('resize', onResize)

    if (reduce) {
      draw()
    } else {
      raf = requestAnimationFrame(frame)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [reduce])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
