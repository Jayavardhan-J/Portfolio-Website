import { SectionHeader } from '../ui/SectionHeader'
import { Reveal } from '../ui/Reveal'
import { skillGroups } from '../../data/skills'

export function Skills() {
  const total = skillGroups.reduce((n, g) => n + g.items.length, 0)

  return (
    <section id="skills" className="relative border-t border-hair bg-void-2">
      <div
        className="pointer-events-none absolute inset-0 terminal-grid-sm opacity-40"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-10">
        <SectionHeader
          index="02"
          label="Skills"
          title="The toolchain behind the trades."
          description="Java 21 and Python through reactive Spring Boot, React 19, and the quant stack — VectorBT, Nautilus, DXFeed, options Greeks — grouped the way the work actually splits."
        />

        <div className="mb-6 font-mono text-[0.7rem] tracking-[0.14em] text-ink-faint">
          <span className="text-mint">modules.loaded</span> // {skillGroups.length} groups · {total}{' '}
          tools
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.code} delay={(i % 3) * 0.06}>
              <div className="group h-full overflow-hidden rounded-xl border border-hair bg-panel/40 transition-colors hover:border-mint/25">
                <div className="flex items-center justify-between border-b border-hair px-4 py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[0.65rem] tracking-[0.16em] text-mint">
                      {g.code}
                    </span>
                    <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-dim">
                      {g.title}
                    </span>
                  </div>
                  <span className="font-mono text-[0.65rem] text-ink-faint">
                    {g.items.length.toString().padStart(2, '0')}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 p-4">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-hair bg-white/[0.015] px-2 py-1 font-mono text-[0.7rem] text-ink-dim transition-colors hover:border-mint/30 hover:text-mint"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
