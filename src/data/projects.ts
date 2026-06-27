export interface Project {
  symbol: string
  name: string
  tag: string
  status: 'LIVE' | 'PROD' | 'SHIPPED'
  year: string
  blurb: string
  metric: { value: string; label: string }
  highlights: string[]
  stack: string[]
  link?: { label: string; href: string }
  /** quick-facts grid, shown on the featured card */
  facts?: { k: string; v: string }[]
  /** normalized 0..1 series for the card sparkline */
  spark: number[]
}

export const projects: Project[] = [
  {
    symbol: 'TPRO',
    name: 'TradePro Terminal V2',
    tag: 'Personal · Institutional US-market options & dealer-positioning terminal',
    status: 'LIVE',
    year: '2025',
    blurb:
      'A Bloomberg-grade web terminal for US-market options — a multi-tab, drag-and-drop workspace of 70+ panels spanning dealer-gamma positioning, the full volatility surface, risk-neutral densities, and a dxFeed order-flow tape. Every panel is recomputed in-house on the live spot tick from a 160-metric catalogue, held at 60 fps.',
    metric: { value: '60', label: 'fps held under continuous tick load' },
    highlights: [
      'Dealer-positioning map: signed gamma-by-strike with Net GEX, call/put walls, the gamma-flip level, and four dollar-Greeks (GEX/DEX/VEX/CHEX) per expiry, plus OI concentration via Herfindahl.',
      'Full volatility stack: 3D Strike×DTE×IV surface with SVI/SABR/Heston EOD calibration, RR25/BF25 skew, ATM term structure, and Breeden-Litzenberger risk-neutral density (implied PDF/CDF).',
      'Statistical edge & regime: IV-vs-RV variance-risk-premium cones (Yang-Zhang · Garman-Klass · Parkinson estimators), an HMM 3-state regime gauge, and 0DTE charm/vanna intraday timing.',
      'dxFeed order-flow tape — off-exchange dark-flow notional, dark-pool levels, and large-block prints — plus a sandboxed Monaco formula engine running custom indicators in an isolated Web Worker.',
      'Reactive Spring Boot 4 / Java 21 / Reactor Netty buffers vendor + dxFeed feeds through Kafka into TimescaleDB (effectively exactly-once); a Zod-validated, feed-agnostic store holds 60 fps under continuous tick load.',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Zustand',
      'Web Workers',
      'Spring Boot 4',
      'Java 21',
      'Reactor Netty',
      'Kafka',
      'TimescaleDB',
      'dxFeed',
    ],
    link: { label: 'analysis.tradepro-simulator.in', href: 'https://analysis.tradepro-simulator.in' },
    facts: [
      { k: 'ANALYTICS PANELS', v: '70+' },
      { k: 'METRIC CATALOGUE', v: '160' },
      { k: 'VOL CALIBRATION', v: 'SVI · SABR · Heston' },
      { k: 'DEALER $-GREEKS', v: 'GEX · DEX · VEX · CHEX' },
    ],
    spark: [0.18, 0.22, 0.2, 0.34, 0.3, 0.46, 0.52, 0.48, 0.66, 0.72, 0.69, 0.84, 0.92, 1],
  },
  {
    symbol: 'RLAB',
    name: 'RLab',
    tag: 'Samco · Analyst recommendation & audit platform',
    status: 'PROD',
    year: '2024',
    blurb:
      'The analyst desk operating system — a React + FastAPI platform surfacing every manual and algorithmic recommendation across all categories, each with 20+ performance data points, full audit trails, and TradingView charts driven by custom indicators and bespoke stock-data pages.',
    metric: { value: '20+', label: 'performance data points per recommendation' },
    highlights: [
      'Adopted as the daily operational platform by the Samco research analyst team — replacing a fragmented spreadsheet workflow with one audited source of truth.',
      'Recommendation management, performance tracking, and audit compliance unified in a single surface across all categories.',
      'TradingView integration with custom indicators and bespoke stock-data pages driving the chart layer.',
      'Surfaces both manual and algorithmic recommendations side by side — 20+ performance data points per rec, with full audit views.',
    ],
    stack: ['React', 'FastAPI', 'Python', 'TradingView', 'PostgreSQL'],
    facts: [
      { k: 'DATA POINTS', v: '20+ / rec' },
      { k: 'COVERAGE', v: 'all categories' },
      { k: 'SOURCES', v: 'manual + algo' },
      { k: 'REPLACED', v: 'spreadsheets' },
    ],
    spark: [0.3, 0.28, 0.4, 0.38, 0.5, 0.55, 0.52, 0.66, 0.7, 0.8, 0.78, 0.9, 0.95, 1],
  },
  {
    symbol: 'KYAT',
    name: 'Kyatrade',
    tag: 'Samco · Analyst-to-app recommendation backend',
    status: 'PROD',
    year: '2024',
    blurb:
      'The Java / Spring Boot microservice backend driving the full recommendation lifecycle — publish, update, close, view, report, and performance tracking — for the entire Samco research analyst desk, fanned out near-real-time across five channels.',
    metric: { value: '5', label: 'channels — near-real-time broadcast' },
    highlights: [
      'Multi-channel broadcasting across Email, WhatsApp, SMS, Telegram, and the Samco app — near-real-time reach on all five.',
      'Scalable, secure REST APIs with JWT authentication and robust data modelling for real-time updates and audit trails.',
      'Built cross-functionally with the Managing Director, App team, and Product team on API contracts, system design, and rollout sequencing.',
      'Covers the whole lifecycle — publish, update, close, view, report, and performance tracking — for every analyst on the desk.',
      'Microservice architecture serving the entire research team, with audit trails spanning every signal from publish to performance.',
    ],
    stack: ['Java', 'Spring Boot', 'REST', 'JWT', 'MySQL'],
    facts: [
      { k: 'CHANNELS', v: '5 · near-real-time' },
      { k: 'LIFECYCLE', v: 'publish→perf' },
      { k: 'AUTH', v: 'JWT + REST' },
      { k: 'SCOPE', v: 'whole desk' },
    ],
    spark: [0.25, 0.3, 0.27, 0.42, 0.48, 0.44, 0.58, 0.62, 0.6, 0.74, 0.82, 0.86, 0.94, 1],
  },
  {
    symbol: 'DXFD',
    name: 'DXFeed Market-Data Streamer',
    tag: 'Real-time tick / quote / order-book streaming',
    status: 'SHIPPED',
    year: '2024',
    blurb:
      'A real-time integration with DXFeed — the HFT-grade market-data backbone — streaming ticks, quotes, and order-book depth at sub-second latency into both downstream backtesting and live-strategy consumers from a single pipeline.',
    metric: { value: '<1s', label: 'tick-to-consumer latency' },
    highlights: [
      'Tick, quote, and order-book depth streaming at sub-second tick-to-consumer latency.',
      'One pipeline fans out to both the backtesting engine and live-strategy consumers — no duplicate plumbing.',
      'Integrated directly against DXFeed, the HFT-grade market-data backbone, for institutional-quality feeds.',
      'Order-book depth alongside ticks and quotes — the same feed shape backtests trust in production.',
    ],
    stack: ['Python', 'DXFeed', 'WebSocket', 'Redis'],
    facts: [
      { k: 'LATENCY', v: '<1s tick→consumer' },
      { k: 'FEED', v: 'tick · quote · book' },
      { k: 'BACKBONE', v: 'DXFeed · HFT-grade' },
      { k: 'CONSUMERS', v: 'backtest + live' },
    ],
    spark: [0.2, 0.26, 0.24, 0.36, 0.4, 0.52, 0.5, 0.62, 0.68, 0.72, 0.82, 0.88, 0.93, 1],
  },
]
