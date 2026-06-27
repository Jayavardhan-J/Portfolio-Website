export interface QuoteStat {
  /** machine label, e.g. EXP, MODELS */
  key: string
  value: string
  suffix?: string
  label: string
  trend: 'up' | 'flat'
}

export const profile = {
  name: 'Jayavardhan Jogottu',
  ticker: 'JJ',
  roles: ['Quantitative Developer', 'Backend Engineer', 'Full-Stack Developer'],
  /** the hero thesis line — his voice, grounded in the work */
  thesis: 'I build the systems that turn raw market data into live trade decisions.',
  sub: 'Backend & quant engineering at Samco Securities — research to backtest to optimisation to live, plus the reactive Java middleware and real-time terminals that carry the signal.',
  location: 'Mumbai / Bengaluru · India',
  availability: 'Open to mid–senior Quant · Backend · Full-Stack roles',
  email: 'Jayavardhanjj1884@gmail.com',
  phone: '+91 93265 31350',
  links: {
    github: 'https://github.com/Jayavardhan-J',
    githubLabel: 'github.com/Jayavardhan-J',
    linkedin: 'https://www.linkedin.com/in/jayavardhan-j-jogottu',
    linkedinLabel: 'linkedin.com/in/jayavardhan-j-jogottu',
  },
  summary:
    'Quantitative Developer and Backend Engineer with ~3 years at Samco Securities. I own the end-to-end trading-strategy lifecycle — research, vectorized backtesting on large historical OHLCV, parameter sweeps across 100+ configurations, forward testing around macro events, and live deployment — with 20+ models and 5+ basket strategies in production across Equity, F&O, ETFs, and US Markets for 1M+ users. Alongside the alpha pipeline I build the plumbing it rides on: the Kyatrade recommendation backend (Java / Spring Boot, five-channel broadcast), the RLab analyst platform (React / FastAPI), and TradePro Terminal — a Bloomberg-style real-time quant trading terminal with reactive Java market-data middleware over Kafka and TimescaleDB.',
} as const

export const quoteStats: QuoteStat[] = [
  { key: 'EXP', value: '3', suffix: 'yrs', label: 'Quant / backend at Samco', trend: 'up' },
  { key: 'MODELS', value: '20', suffix: '+', label: 'Trading models live', trend: 'up' },
  { key: 'BASKETS', value: '5', suffix: '+', label: 'Basket strategies', trend: 'up' },
  { key: 'REACH', value: '1M', suffix: '+', label: 'Registered users served', trend: 'up' },
  { key: 'CHANNELS', value: '5', suffix: 'x', label: 'Broadcast channels wired', trend: 'flat' },
  { key: 'TURNAROUND', value: '60', suffix: '%', label: 'Faster analysis turnaround', trend: 'up' },
]

/** career trajectory plotted as a P&L / equity curve (y = 0..100) */
export interface Milestone {
  t: string
  label: string
  detail: string
  y: number
}

export const milestones: Milestone[] = [
  { t: '2022', label: 'B.E. Graduation', detail: 'EEE · Sapthagiri, Bengaluru · 7.14 CGPA', y: 9 },
  { t: 'OCT 2023', label: 'Joined Samco Securities', detail: 'Quant / Software Developer · 1M+ users', y: 27 },
  { t: '2024', label: 'RLab + Kyatrade shipped', detail: '20+ models · 5+ baskets · 5-channel broadcast', y: 55 },
  { t: 'JAN 2025', label: 'Employee of the Month', detail: 'Strategy productionisation + analyst tooling', y: 72 },
  { t: '2025', label: 'TradePro Terminal V2', detail: 'Institutional US-market options terminal', y: 90 },
  { t: 'NOW', label: 'Open to senior roles', detail: 'Quant · Backend · Full-Stack', y: 100 },
]
