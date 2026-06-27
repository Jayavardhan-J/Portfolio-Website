import { SectionHeader } from '../ui/SectionHeader'
import { InstrumentCard } from '../ui/InstrumentCard'
import { projects } from '../../data/projects'

export function Projects() {
  const [featured, ...rest] = projects

  return (
    <section id="work" className="relative border-t border-hair">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-10">
        <SectionHeader
          index="03"
          label="Projects"
          title="Systems in production."
          description="Four builds — from a 70-panel real-time US-market options terminal to the five-channel backend powering an analyst desk for 1M+ users. Each carries a headline metric."
        />

        <div className="space-y-4">
          <InstrumentCard project={featured} index={0} featured />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <InstrumentCard key={p.symbol} project={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
