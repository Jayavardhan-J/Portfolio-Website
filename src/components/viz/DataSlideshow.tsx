import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { EASE } from '../../lib/motion'

/**
 * Auto-advancing reel of popular institutional options data points — picked to
 * complement (not repeat) the static terminal mockup. Each slide is a focused,
 * procedurally-drawn panel with a one-line read-through. Pauses on hover;
 * autoplay disabled under reduced motion (manual controls remain).
 */

const line = (pts: [number, number][]) =>
  pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')

// ── G7 · 0DTE charm / vanna intraday flow ──────────────────────────────
function Slide0DTE() {
  const buckets = [0.92, 0.74, 0.58, 0.42, 0.28, 0.16, 0.12, 0.22, 0.36, 0.52, 0.72, 0.9, 1]
  const W = 240
  const H = 124
  const pad = 14
  const bw = (W - pad * 2) / buckets.length
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full max-h-[260px] w-full">
      <text x={pad} y={12} fill="var(--color-amber)" fontFamily="var(--font-mono)" fontSize="7.5">
        CHARM · AM
      </text>
      <text x={W - pad} y={12} textAnchor="end" fill="var(--color-mint)" fontFamily="var(--font-mono)" fontSize="7.5">
        VANNA · PM
      </text>
      <line x1={pad} y1={H - 18} x2={W - pad} y2={H - 18} stroke="var(--color-grid)" strokeWidth="1" />
      {buckets.map((v, i) => {
        const bh = (H - 40) * v
        const x = pad + i * bw
        const am = i < 6
        return (
          <rect
            key={i}
            x={x + 1.2}
            y={H - 18 - bh}
            width={bw - 2.4}
            height={bh}
            rx={1}
            fill={am ? 'var(--color-amber)' : 'var(--color-mint)'}
            opacity={0.78}
          />
        )
      })}
      <text x={pad} y={H - 6} fill="var(--color-ink-faint)" fontFamily="var(--font-mono)" fontSize="7">
        09:30
      </text>
      <text x={W / 2} y={H - 6} textAnchor="middle" fill="var(--color-ink-faint)" fontFamily="var(--font-mono)" fontSize="7">
        12:00
      </text>
      <text x={W - pad} y={H - 6} textAnchor="end" fill="var(--color-ink-faint)" fontFamily="var(--font-mono)" fontSize="7">
        16:00
      </text>
    </svg>
  )
}

// ── D1 · Breeden-Litzenberger implied PDF ──────────────────────────────
function SlidePDF() {
  const W = 240
  const H = 124
  const mu = 106 // downside-skewed
  const raw: [number, number][] = []
  for (let x = 10; x <= 230; x += 4) {
    const s = x < mu ? 34 : 26
    raw.push([x, Math.exp(-((x - mu) ** 2) / (2 * s * s))])
  }
  const maxY = Math.max(...raw.map((p) => p[1]))
  const pts = raw.map(([x, y]) => [x, H - 22 - (y / maxY) * (H - 40)] as [number, number])
  const path = line(pts)
  const area = `${path} L ${pts[pts.length - 1][0]},${H - 22} L ${pts[0][0]},${H - 22} Z`
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full max-h-[260px] w-full">
      <defs>
        <linearGradient id="pdf-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-mint)" stopOpacity="0.3" />
          <stop offset="100%" stopColor="var(--color-mint)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x={84} y={6} width={64} height={H - 28} fill="var(--color-mint)" opacity={0.05} />
      <path d={area} fill="url(#pdf-fill)" />
      <path d={path} fill="none" stroke="var(--color-mint)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      <line x1={120} y1={6} x2={120} y2={H - 18} stroke="var(--color-amber)" strokeWidth="1" strokeDasharray="3 3" />
      <text x={120} y={H - 6} textAnchor="middle" fill="var(--color-amber)" fontFamily="var(--font-mono)" fontSize="7">
        SPOT
      </text>
      <text x={12} y={H - 6} fill="var(--color-ink-faint)" fontFamily="var(--font-mono)" fontSize="7">
        −5%
      </text>
      <text x={W - 12} y={H - 6} textAnchor="end" fill="var(--color-ink-faint)" fontFamily="var(--font-mono)" fontSize="7">
        +5%
      </text>
    </svg>
  )
}

// ── E2 · variance risk premium (IV vs RV) ──────────────────────────────
function SlideVRP() {
  const N = 26
  const W = 240
  const H = 124
  const pad = 12
  const X = (i: number) => pad + (i / (N - 1)) * (W - pad * 2)
  const Y = (v: number) => H - 16 - v * (H - 34)
  const iv: [number, number][] = []
  const rv: [number, number][] = []
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1)
    iv.push([X(i), Y(0.64 + 0.12 * Math.sin(t * 7) + 0.05 * Math.sin(t * 13))])
    rv.push([X(i), Y(0.4 + 0.1 * Math.sin(t * 6 + 1) + 0.04 * Math.sin(t * 11))])
  }
  const band = `${line(iv)} L ${rv
    .slice()
    .reverse()
    .map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`)
    .join(' L ')} Z`
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full max-h-[260px] w-full">
      <text x={pad} y={12} fill="var(--color-amber)" fontFamily="var(--font-mono)" fontSize="7.5">
        IV
      </text>
      <text x={pad + 22} y={12} fill="var(--color-mint)" fontFamily="var(--font-mono)" fontSize="7.5">
        RV
      </text>
      <path d={band} fill="var(--color-amber)" opacity={0.1} />
      <path d={line(rv)} fill="none" stroke="var(--color-mint)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
      <path d={line(iv)} fill="none" stroke="var(--color-amber)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

// ── H4 · max-pain valley ───────────────────────────────────────────────
function SlideMaxPain() {
  const strikes = [20900, 21000, 21100, 21200, 21300, 21400, 21500, 21600, 21700, 21800, 21900]
  const pain = strikes.map((s) => ((s - 21400) / 100) ** 2)
  const maxP = Math.max(...pain)
  const W = 240
  const H = 124
  const pad = 14
  const X = (i: number) => pad + (i / (strikes.length - 1)) * (W - pad * 2)
  const Y = (p: number) => 14 + (1 - p / maxP) * (H - 40)
  const pts = pain.map((p, i) => [X(i), Y(p)] as [number, number])
  const area = `${line(pts)} L ${X(strikes.length - 1)},${H - 18} L ${X(0)},${H - 18} Z`
  const minI = 5
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full max-h-[260px] w-full">
      <defs>
        <linearGradient id="mp-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--color-amber)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--color-amber)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#mp-fill)" />
      <path d={line(pts)} fill="none" stroke="var(--color-amber)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      <circle cx={X(minI)} cy={Y(pain[minI])} r={3} fill="var(--color-amber)" />
      <text x={X(minI)} y={Y(pain[minI]) - 7} textAnchor="middle" fill="var(--color-amber)" fontFamily="var(--font-mono)" fontSize="7.5">
        MAX PAIN 21,400
      </text>
      <text x={pad} y={H - 5} fill="var(--color-ink-faint)" fontFamily="var(--font-mono)" fontSize="7">
        20,900
      </text>
      <text x={W - pad} y={H - 5} textAnchor="end" fill="var(--color-ink-faint)" fontFamily="var(--font-mono)" fontSize="7">
        21,900
      </text>
    </svg>
  )
}

// ── N1 · dark-pool levels (off-exchange notional by price) ──────────────
function SlideDarkPool() {
  const levels = [
    { p: '21,900', v: 0.38 },
    { p: '21,800', v: 0.62 },
    { p: '21,750', v: 1.0, big: true },
    { p: '21,700', v: 0.5 },
    { p: '21,600', v: 0.72 },
    { p: '21,500', v: 0.44 },
    { p: '21,400', v: 0.58 },
    { p: '21,300', v: 0.3 },
  ]
  return (
    <div className="flex h-full flex-col justify-center gap-1.5 px-0.5">
      {levels.map((l) => (
        <div key={l.p} className="flex items-center gap-2">
          <span className="w-11 shrink-0 text-right font-mono text-[0.5rem] text-ink-faint tabular-nums">
            {l.p}
          </span>
          <div className="h-3 flex-1 overflow-hidden rounded-sm bg-white/[0.05]">
            <div
              className="h-full rounded-sm"
              style={{
                width: `${l.v * 100}%`,
                background: l.big ? 'var(--color-mint)' : 'rgba(45,212,167,0.55)',
                boxShadow: l.big ? '0 0 10px -2px rgba(45,212,167,0.7)' : 'none',
              }}
            />
          </div>
          <span
            className={`w-11 font-mono text-[0.5rem] tabular-nums ${l.big ? 'text-mint' : 'text-ink-faint'}`}
          >
            ${(l.v * 1.2).toFixed(1)}Bn
          </span>
        </div>
      ))}
    </div>
  )
}

// ── J5 · regime tape + HMM 3-state ─────────────────────────────────────
function SlideRegime() {
  const days = 34
  const tape = Array.from({ length: days }, (_, i) => {
    const seed = (i * 37 + 5) % 100
    return seed / 100 < 0.62 - (i / days) * 0.55 // greener early, redder lately
  })
  return (
    <div className="flex h-full flex-col justify-center gap-3.5">
      <div>
        <div className="font-mono text-[0.5rem] tracking-[0.12em] text-ink-faint">
          60D DEALER-γ SIGN
        </div>
        <div className="mt-1.5 flex gap-[2px]">
          {tape.map((g, i) => (
            <span
              key={i}
              className="h-4 flex-1 rounded-[1px]"
              style={{ background: g ? 'rgba(45,212,167,0.7)' : 'rgba(255,84,112,0.7)' }}
            />
          ))}
        </div>
      </div>
      <div>
        <div className="font-mono text-[0.5rem] tracking-[0.12em] text-ink-faint">
          HMM REGIME PROBABILITY
        </div>
        <div className="mt-1.5 flex h-5 overflow-hidden rounded-sm">
          <div className="flex items-center justify-center" style={{ width: '78%', background: 'var(--color-down)' }}>
            <span className="font-mono text-[0.5rem] text-void">SHORT-γ 78%</span>
          </div>
          <div style={{ width: '14%', background: 'var(--color-amber)' }} />
          <div style={{ width: '8%', background: 'var(--color-mint)' }} />
        </div>
        <div className="mt-1.5 flex justify-between font-mono text-[0.45rem] text-ink-faint">
          <span className="text-down">SHORT-γ</span>
          <span className="text-amber">TRANSITION 14%</span>
          <span className="text-mint">LONG-γ 8%</span>
        </div>
      </div>
    </div>
  )
}

// ── A0 · GEX key levels (dealer price ladder) ──────────────────────────
function SlideGexLevels() {
  const W = 240
  const H = 128
  const pHigh = 21960
  const pLow = 20840
  const y = (p: number) => 10 + ((pHigh - p) / (pHigh - pLow)) * (H - 26)
  const levels = [
    { p: 21800, label: 'CALL WALL', color: 'var(--color-mint)', w: 2.2, dash: false },
    { p: 21650, label: 'VOL TRIGGER', color: 'var(--color-amber)', w: 1.4, dash: false },
    { p: 21520, label: 'GAMMA FLIP', color: 'var(--color-ink-dim)', w: 1.2, dash: true },
    { p: 21000, label: 'PUT WALL', color: 'var(--color-down)', w: 2.2, dash: false },
  ]
  const spot = 21450
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full max-h-[260px] w-full">
      <line x1={34} y1={6} x2={34} y2={H - 10} stroke="var(--color-grid)" strokeWidth="1" />
      {levels.map((l) => (
        <g key={l.p}>
          <line
            x1={34}
            y1={y(l.p)}
            x2={W - 6}
            y2={y(l.p)}
            stroke={l.color}
            strokeWidth={l.w}
            strokeDasharray={l.dash ? '4 3' : undefined}
            opacity={0.85}
          />
          <text x={W - 6} y={y(l.p) - 3} textAnchor="end" fill={l.color} fontFamily="var(--font-mono)" fontSize="7.5">
            {l.label} · {l.p.toLocaleString('en-US')}
          </text>
        </g>
      ))}
      <line x1={34} y1={y(spot)} x2={W - 6} y2={y(spot)} stroke="var(--color-amber)" strokeWidth="1" strokeDasharray="1 2" />
      <rect x={1} y={y(spot) - 7} width={33} height={14} rx={2} fill="var(--color-amber)" />
      <text x={17.5} y={y(spot) + 2.5} textAnchor="middle" fill="#05070a" fontFamily="var(--font-mono)" fontSize="6.6" fontWeight="600">
        {spot.toLocaleString('en-US')}
      </text>
    </svg>
  )
}

// ── C1 · 3D implied-volatility surface (wireframe) ─────────────────────
function Slide3DSurface() {
  const R = 5
  const C = 8
  const iv = (r: number, c: number) => {
    const wing = Math.abs(c / (C - 1) - 0.5) * 2
    const term = 1 - r / (R - 1)
    return 0.32 + wing * 0.5 + term * 0.34
  }
  const ox = 20
  const oy = 84
  const dxc = 18
  const dyc = 6
  const dxr = 12
  const dyr = -7
  const hs = 32
  const P = (r: number, c: number): [number, number] => [
    ox + c * dxc + r * dxr,
    oy + c * dyc + r * dyr - iv(r, c) * hs,
  ]
  const rows: [number, number][][] = []
  const cols: [number, number][][] = []
  for (let r = 0; r < R; r++) {
    const p: [number, number][] = []
    for (let c = 0; c < C; c++) p.push(P(r, c))
    rows.push(p)
  }
  for (let c = 0; c < C; c++) {
    const p: [number, number][] = []
    for (let r = 0; r < R; r++) p.push(P(r, c))
    cols.push(p)
  }
  return (
    <svg viewBox="0 0 240 128" className="h-full max-h-[260px] w-full">
      {cols.map((p, i) => (
        <path key={`c${i}`} d={line(p)} fill="none" stroke="var(--color-amber)" strokeWidth="0.7" opacity={0.28} />
      ))}
      {rows.map((p, i) => (
        <path key={`r${i}`} d={line(p)} fill="none" stroke="var(--color-amber)" strokeWidth="1.1" opacity={0.45 + i * 0.12} />
      ))}
      <text x={6} y={120} fill="var(--color-ink-faint)" fontFamily="var(--font-mono)" fontSize="7">
        STRIKE →
      </text>
      <text x={196} y={26} fill="var(--color-ink-faint)" fontFamily="var(--font-mono)" fontSize="7">
        ↑ IV
      </text>
      <text x={188} y={118} fill="var(--color-ink-faint)" fontFamily="var(--font-mono)" fontSize="7">
        DTE ↗
      </text>
    </svg>
  )
}

// ── A5 · open-interest map (strike × expiry) ───────────────────────────
function SlideOIMap() {
  const expiries = ['Wk1', 'Wk2', 'Wk3', 'M1', 'M2']
  const strikes = ['21.0k', '21.2k', '21.4k', '21.6k', '21.8k', '22.0k']
  const grid = [
    [0.5, 0.72, 0.4, 0.58, 0.92, 0.32],
    [0.42, 0.55, 0.62, 0.5, 0.7, 0.36],
    [0.3, 0.46, 0.86, 0.42, 0.5, 0.6],
    [0.62, 0.4, 0.5, 1.0, 0.46, 0.3],
    [0.36, 0.52, 0.42, 0.56, 0.66, 0.5],
  ]
  return (
    <div className="w-full">
      <div className="flex">
        <span className="w-7 shrink-0" />
        <div className="grid flex-1 grid-cols-6 gap-px">
          {strikes.map((s) => (
            <span key={s} className="text-center font-mono text-[0.42rem] text-ink-faint">
              {s}
            </span>
          ))}
        </div>
      </div>
      {grid.map((row, r) => (
        <div key={expiries[r]} className="mt-px flex items-center">
          <span className="w-7 shrink-0 font-mono text-[0.45rem] text-ink-faint">{expiries[r]}</span>
          <div className="grid flex-1 grid-cols-6 gap-px">
            {row.map((v, c) => (
              <div
                key={c}
                className="flex h-3.5 items-center justify-center rounded-[2px] font-mono text-[0.4rem]"
                style={{
                  background: `rgba(45,212,167,${(0.05 + v * 0.62).toFixed(3)})`,
                  color: v > 0.6 ? '#05070a' : 'var(--color-ink-faint)',
                }}
              >
                {v >= 0.85 ? '●' : ''}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

// ── A3 · GEX map — dealer gamma by strike × time interval ──────────────
// Faithful to the dashboard's gexmap panel: dots sized by |GEX|, green above
// the gamma flip (call walls), red below (put walls); blue price path breaks
// the flip and accelerates into negative gamma.
function SlideGexMap() {
  const cols = 15
  const rows = 13
  const flip = 6.4
  const W = 252
  const H = 128
  const padL = 16
  const padR = 10
  const padT = 8
  const padB = 16
  const X = (j: number) => padL + (j / (cols - 1)) * (W - padL - padR)
  const Y = (i: number) => H - padB - (i / (rows - 1)) * (H - padT - padB)
  const rnd = (i: number, j: number) => {
    const s = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453
    return s - Math.floor(s)
  }
  const dots: { x: number; y: number; r: number; pos: boolean }[] = []
  for (let j = 0; j < cols; j++) {
    for (let i = 0; i < rows; i++) {
      const wall = Math.exp(-(((i - 10) / 1.7) ** 2)) + Math.exp(-(((i - 2.5) / 1.7) ** 2))
      const mag = Math.min(1.25, (0.18 + wall) * (0.5 + 0.85 * rnd(i, j)))
      dots.push({ x: X(j), y: Y(i), r: 1 + mag * 2.9, pos: i >= flip })
    }
  }
  const target = [7.5, 7, 6.6, 7.6, 8.4, 8, 8.3, 7.8, 7.6, 6.8, 5.8, 5.2, 5.6, 5.4, 5.5]
  const price = target.map(
    (v, j) => [X(j), Y(v + (rnd(j, 99) - 0.5) * 0.25)] as [number, number],
  )
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full max-h-[260px] w-full">
      <line
        x1={padL}
        y1={Y(flip)}
        x2={W - padR}
        y2={Y(flip)}
        stroke="var(--color-amber)"
        strokeWidth="1"
        strokeDasharray="4 3"
        opacity={0.8}
      />
      <text x={W - padR} y={Y(flip) - 3} textAnchor="end" fill="var(--color-amber)" fontFamily="var(--font-mono)" fontSize="7">
        γ-FLIP
      </text>
      {dots.map((d, k) => (
        <circle
          key={k}
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill={d.pos ? 'var(--color-mint)' : 'var(--color-down)'}
          opacity={0.82}
        />
      ))}
      <path d={line(price)} fill="none" stroke="#60a5fa" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      <text x={2} y={Y(rows - 1) + 14} fill="var(--color-ink-faint)" fontFamily="var(--font-mono)" fontSize="6.5" transform={`rotate(-90 6 ${Y(6)})`}>
        strike
      </text>
      <text x={padL} y={H - 4} fill="var(--color-ink-faint)" fontFamily="var(--font-mono)" fontSize="7">
        9:30
      </text>
      <text x={W - padR} y={H - 4} textAnchor="end" fill="var(--color-ink-faint)" fontFamily="var(--font-mono)" fontSize="7">
        16:00
      </text>
    </svg>
  )
}

interface Slide {
  code: string
  title: string
  caption: string
  render: () => React.ReactNode
}

const SLIDES: Slide[] = [
  {
    code: 'A0',
    title: 'GEX Levels',
    caption: 'Key dealer levels — spot pinned between the vol trigger and gamma flip.',
    render: () => <SlideGexLevels />,
  },
  {
    code: 'A3',
    title: 'GEX Interval Map',
    caption: 'Dealer gamma per 5-min interval — green call walls above the flip, red put walls below; blue price breaks lower into negative gamma.',
    render: () => <SlideGexMap />,
  },
  {
    code: 'C1',
    title: '3D IV Surface',
    caption: 'Strike × DTE × IV — wings bid, front-month elevated (term inverted).',
    render: () => <Slide3DSurface />,
  },
  {
    code: 'A5',
    title: 'OI Map',
    caption: 'Open-interest by strike × expiry — buildup concentrating at the M1 21.6k wall.',
    render: () => <SlideOIMap />,
  },
  {
    code: 'G7',
    title: '0DTE Charm / Vanna',
    caption: 'Charm AM-push fades; vanna squeeze builds into the close.',
    render: () => <Slide0DTE />,
  },
  {
    code: 'D1',
    title: 'Implied PDF · 30D',
    caption: 'Breeden-Litzenberger risk-neutral density — left tail fatter than log-normal.',
    render: () => <SlidePDF />,
  },
  {
    code: 'E2',
    title: 'Variance Risk Premium',
    caption: 'Implied richer than realized by ~+3 vol — premium to harvest.',
    render: () => <SlideVRP />,
  },
  {
    code: 'H4',
    title: 'Max-Pain Pin',
    caption: 'Option-holder loss minimised at 21,400 — pin risk into OPEX.',
    render: () => <SlideMaxPain />,
  },
  {
    code: 'N1',
    title: 'Dark-Pool Levels',
    caption: 'Largest off-exchange print parked at 21,750 (~$1.2Bn).',
    render: () => <SlideDarkPool />,
  },
  {
    code: 'J5',
    title: 'Regime · HMM',
    caption: 'Dealer gamma negative — HMM in the short-γ state 78%.',
    render: () => <SlideRegime />,
  },
]

export function DataSlideshow() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = SLIDES.length

  useEffect(() => {
    if (reduce || paused) return
    const id = setInterval(() => setI((p) => (p + 1) % n), 5200)
    return () => clearInterval(id)
  }, [reduce, paused, n])

  const go = (d: number) => setI((p) => (p + d + n) % n)
  const s = SLIDES[i]

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-hair bg-panel/40"
    >
      <div className="flex items-center justify-between border-b border-hair px-3 py-2">
        <span className="flex items-center gap-2 font-mono text-[0.6rem] tracking-[0.14em] text-ink-dim">
          <span className="live-dot h-1.5 w-1.5 rounded-full bg-mint" />
          POPULAR SIGNALS
        </span>
        <span className="font-mono text-[0.6rem] tabular-nums text-ink-faint">
          {String(i + 1).padStart(2, '0')}/{String(n).padStart(2, '0')}
        </span>
      </div>

      <div className="relative min-h-[212px] flex-1 px-3 py-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={reduce ? false : { opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: -14 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="flex h-full flex-col"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-[0.55rem] tracking-[0.14em] text-mint">{s.code}</span>
              <span className="font-display text-sm text-ink">{s.title}</span>
            </div>
            <div className="mt-2 flex flex-1 flex-col justify-center">{s.render()}</div>
            <p className="mt-1 font-mono text-[0.6rem] leading-snug text-ink-dim">{s.caption}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between border-t border-hair px-3 py-2">
        <div className="flex items-center gap-1.5">
          {SLIDES.map((_, k) => (
            <button
              key={k}
              onClick={() => setI(k)}
              aria-label={`Go to signal ${k + 1}`}
              aria-current={k === i ? 'true' : undefined}
              className={`h-1.5 rounded-full transition-all ${
                k === i ? 'w-4 bg-mint' : 'w-1.5 bg-ink-faint hover:bg-ink-dim'
              }`}
            />
          ))}
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => go(-1)}
            aria-label="Previous signal"
            className="grid h-6 w-6 place-items-center rounded border border-hair text-ink-dim transition-colors hover:border-mint/40 hover:text-mint"
          >
            <ChevronLeft size={13} />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next signal"
            className="grid h-6 w-6 place-items-center rounded border border-hair text-ink-dim transition-colors hover:border-mint/40 hover:text-mint"
          >
            <ChevronRight size={13} />
          </button>
        </div>
      </div>
    </div>
  )
}
