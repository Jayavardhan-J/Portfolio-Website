/**
 * Two stock-ticker tapes — one per discipline. Every symbol is a DISTINCT
 * facet of the work: no two entries restate the same idea. Genuine and
 * grounded in the résumé (a competency board, not a logo wall).
 */

/**
 * Software / engineering lane.
 * Named stacks + the distinct techniques they were used for. Deduped so no two
 * items overlap (e.g. one of Kafka / event-streaming, one of exactly-once /
 * idempotency, one of reactive-streams / backpressure).
 */
export const softwareTicker: string[] = [
  'JAVA·21',
  'SPRING·BOOT·4',
  'REACTOR·NETTY',
  'REACTIVE·STREAMS',
  'KAFKA',
  'EXACTLY·ONCE',
  'WEBSOCKET·FANOUT',
  'MICROSERVICES',
  'REST·API·DESIGN',
  'PYTHON',
  'FASTAPI',
  'TYPESCRIPT',
  'REACT·19',
  'ZUSTAND',
  'ZOD·VALIDATION',
  'WEB·WORKERS',
  '60FPS·RENDER',
  'POSTGRES',
  'TIMESCALEDB',
  'CLICKHOUSE',
  'REDIS',
  'JWT·RBAC',
  'RATE·LIMITING',
  'OBSERVABILITY',
  'AIRFLOW',
  'JENKINS·CI',
  'DOCKER',
  'AWS·EC2',
]

/**
 * Quantitative lane — each item a distinct concept area, weighted toward the
 * institutional options analytics actually built in TradePro Terminal V2.
 *   robustness  → Monte Carlo · Backtesting · Walk-Forward
 *   risk        → Sharpe · Max Drawdown · Value-at-Risk
 *   strategies  → Mean Reversion · Momentum · Basket Strategies
 *   vol/options → Black-Scholes · SVI · Heston · Vol Skew · GEX · Delta-Hedge · Vanna-Charm
 *   prob/edge   → Implied PDF (Breeden-Litzenberger) · Variance Premium · Implied Correl · Max Pain
 *   microstruct → Order Flow · Dark Pool · Block Prints · OI-Herfindahl · HMM Regime
 *   tooling     → VectorBT · Nautilus · TA-Lib · DXFeed
 * No greek / vol / metric is restated twice.
 */
export const quantTicker: string[] = [
  'MONTE·CARLO',
  'BACKTESTING',
  'WALK·FORWARD',
  'SHARPE·RATIO',
  'MAX·DRAWDOWN',
  'VALUE·AT·RISK',
  'MEAN·REVERSION',
  'MOMENTUM',
  'BASKET·STRATEGIES',
  'BLACK·SCHOLES',
  'SVI·CALIBRATION',
  'HESTON·MODEL',
  'VOL·SKEW',
  'GAMMA·EXPOSURE',
  'DELTA·HEDGING',
  'VANNA·CHARM',
  'IMPLIED·PDF',
  'VARIANCE·PREMIUM',
  'IMPLIED·CORREL',
  'MAX·PAIN',
  'ORDER·FLOW',
  'DARK·POOL',
  'BLOCK·PRINTS',
  'OI·HERFINDAHL',
  'HMM·REGIME',
  'VECTORBT',
  'NAUTILUS·TRADER',
  'TA·LIB',
  'DXFEED',
]

/**
 * Deterministic pseudo-delta for a ticker row so each tape looks like a live
 * market without Math.random (stable across renders, intentional-looking).
 * `salt` lets the two lanes show different numbers from the same index.
 */
export function tickerDelta(index: number, salt = 0): { up: boolean; value: string } {
  const seed = (index * 37 + 11 + salt * 13) % 100
  const up = seed % 6 !== 0 // ~83% green, like a good session
  const pct = (((seed * 7) % 380) / 100 + 0.12).toFixed(2)
  return { up, value: `${up ? '+' : '-'}${pct}%` }
}
