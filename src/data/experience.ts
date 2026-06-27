export const role = {
  company: 'Samco Securities Limited',
  title: 'Quantitative / Software Developer',
  period: 'Oct 2023 — Present',
  context: '1M+ registered users · Samco mobile app',
}

/** the research-to-live alpha pipeline — the spine of the role */
export interface PipelineStage {
  code: string
  name: string
  detail: string
}

export const pipeline: PipelineStage[] = [
  {
    code: '01',
    name: 'Research',
    detail:
      'Source hypotheses across Equity, F&O, ETFs, and US Markets; shape candidate signals worth the cost of a full backtest.',
  },
  {
    code: '02',
    name: 'Backtest',
    detail:
      'Vectorized backtests over large historical OHLCV with pandas, NumPy, VectorBT & Nautilus Trader — equity curves, drawdown profiles, per-parameter tables. ~60% faster turnaround.',
  },
  {
    code: '03',
    name: 'Optimise',
    detail:
      'Parameter sweeps & sensitivity analysis across 100+ configurations per strategy — targeting robust regions, not overfit local optima.',
  },
  {
    code: '04',
    name: 'Forward test',
    detail:
      'Validate against live market data — signal quality, timing, and behaviour around macro events — before any promotion.',
  },
  {
    code: '05',
    name: 'Go live',
    detail:
      'Promote to production; every signal publishes into the Samco app as a trade recommendation. Post-deploy monitoring tracks signal health, accuracy, and strategy P&L.',
  },
]

export const roleHighlights: string[] = [
  '20+ trading models and 5+ basket strategies currently live in the Samco mobile app, serving 1M+ registered users.',
  'Designed 5+ basket strategies — multi-instrument groupings with correlation logic and coordinated signal generation.',
  'Vectorized backtests over large historical OHLCV with pandas, NumPy, VectorBT, and Nautilus Trader — equity curves, drawdown profiles, and per-parameter tables that cut analysis turnaround ~60% versus manual.',
  'Parameter sweeps and sensitivity analysis across 100+ configurations per strategy, targeting robust regions over overfit local optima.',
  'Forward-tested every candidate against live data — including behaviour around macro events — before any promotion; every promoted signal publishes into the Samco app with post-deploy monitoring of signal health, accuracy, and P&L.',
  'Built across Equity, F&O (Futures & Options), ETFs, and US Markets.',
]

export const achievement = {
  title: 'Employee of the Month',
  when: 'January 2025 · Samco Securities',
  detail:
    'Recognised for end-to-end delivery on trading-strategy productionisation and analyst tooling (RLab + Kyatrade) — directly impacting the live recommendation experience for all Samco users.',
}

export const education = {
  degree: 'B.E., Electrical & Electronics',
  school: 'Sapthagiri College of Engineering, Bengaluru',
  year: '2022',
  cgpa: '7.14 / 10',
}

export const certifications: string[] = [
  'Object-Oriented Design (Coursera)',
  'Design Patterns (Coursera)',
  'Software Architecture (Coursera)',
  'SOA (Coursera)',
  'Agile (Cognizant)',
]

export const languages: string[] = ['English', 'Hindi', 'Kannada', 'Tulu']
