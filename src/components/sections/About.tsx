import { Activity, LineChart, Server } from 'lucide-react'
import { SectionHeader } from '../ui/SectionHeader'
import { Panel } from '../ui/Panel'
import { Reveal } from '../ui/Reveal'

const specRows: [string, string][] = [
  ['ROLE', 'Quant / Software Developer'],
  ['DESK', 'Samco Securities · Oct 2023'],
  ['COVERAGE', 'Equity · F&O · ETFs · US'],
  ['BUILDS', 'Strategies · Backends · Terminals'],
  ['STATUS', 'Open to mid–senior roles'],
  ['BASED', 'Mumbai / Bengaluru, IN'],
]

const capabilities = [
  {
    icon: LineChart,
    title: 'Strategy R&D',
    body: 'Vectorized backtests over large historical OHLCV (pandas, NumPy, VectorBT, Nautilus), 100+ config sweeps, and macro-event forward testing — 20+ models and 5+ basket strategies promoted to live recommendations, ~60% faster than manual.',
  },
  {
    icon: Server,
    title: 'Backend Systems',
    body: 'Reactive Java 21 / Spring Boot 4, Reactor Netty, Kafka, TimescaleDB. Effectively exactly-once pipelines, JWT-secured REST, and a five-channel broadcast backend serving the whole analyst desk.',
  },
  {
    icon: Activity,
    title: 'Real-time Frontends',
    body: 'React 19 terminals holding 60 fps under tick load — 70+ institutional options panels across a 160-metric catalogue: dealer-gamma positioning, full vol surfaces, risk-neutral densities, and a dxFeed dark-flow tape.',
  },
]

export function About() {
  return (
    <section id="about" className="relative border-t border-hair">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-10">
        <SectionHeader
          index="01"
          label="About"
          title="Not just the strategy — the systems it runs on."
          description="A quant developer who moves an idea from research to a live signal, then builds the backend and the frontends that carry it the rest of the way."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <Reveal>
              <p className="text-pretty text-base leading-relaxed text-ink-dim sm:text-lg">
                I&apos;m a quantitative developer at{' '}
                <span className="text-ink">Samco Securities</span>, where I own trading strategies
                end to end — from a research hypothesis, through vectorized backtesting over historical
                OHLCV and 100+ config parameter sweeps, to a live recommendation in the hands of{' '}
                <span className="text-mint">1M+ users</span>. 20+ models and 5+ basket strategies run
                in production today.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="text-pretty text-base leading-relaxed text-ink-dim sm:text-lg">
                But a signal is only as good as the rails it rides. So I build those rails too:
                reactive Java 21 market-data middleware over Kafka and TimescaleDB, a Spring Boot
                recommendation backend fanning the full publish-to-performance lifecycle across five
                channels — Email, WhatsApp, SMS, Telegram, and the Samco app — and analyst tooling
                that replaced a fragmented spreadsheet workflow with one audited source of truth.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-pretty text-base leading-relaxed text-ink-dim sm:text-lg">
                Most recently I built <span className="text-ink">TradePro Terminal</span> — a
                Bloomberg-grade US-market options &amp; dealer-positioning terminal, 70+ panels recomputed
                in-house on the live tick from a 160-metric catalogue — to find out how much
                institutional market intelligence a single screen can hold without dropping a frame.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <Panel code="ID" title="profile.json">
              <dl className="divide-y divide-hair">
                {specRows.map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-4 px-4 py-3">
                    <dt className="font-mono text-[0.65rem] tracking-[0.16em] text-ink-faint">{k}</dt>
                    <dd className="text-right font-mono text-xs text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            </Panel>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {capabilities.map((c, i) => {
            const Icon = c.icon
            return (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="group h-full rounded-xl border border-hair bg-panel/40 p-5 transition-colors hover:border-mint/30">
                  <div className="grid h-10 w-10 place-items-center rounded-lg border border-mint/30 bg-mint/5 text-mint">
                    <Icon size={18} />
                  </div>
                  <h3 className="mt-4 font-display text-lg text-ink">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-dim">{c.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
