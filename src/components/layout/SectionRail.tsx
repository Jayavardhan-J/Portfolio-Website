import { useActiveSection } from '../../hooks/useActiveSection'
import { scrollToId } from '../../lib/scroll'
import { SECTIONS, SECTION_IDS } from '../../lib/sections'

/** fixed left index rail (desktop) — highlights the active section */
export function SectionRail() {
  const active = useActiveSection(SECTION_IDS)

  return (
    <nav
      className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 xl:block 2xl:left-8"
      aria-label="Section index"
    >
      <ul className="flex flex-col gap-4">
        {SECTIONS.map((s) => {
          const on = active === s.id
          return (
            <li key={s.id}>
              <button
                onClick={() => scrollToId(s.id)}
                className="group flex items-center gap-3"
                aria-label={`Go to ${s.label}`}
                aria-current={on ? 'true' : undefined}
              >
                <span
                  className={`font-mono text-[0.65rem] tabular-nums transition-colors ${
                    on ? 'text-mint' : 'text-ink-faint group-hover:text-ink-dim'
                  }`}
                >
                  {s.index}
                </span>
                <span
                  className={`h-px transition-all duration-300 ${
                    on ? 'w-8 bg-mint' : 'w-4 bg-hair group-hover:w-6'
                  }`}
                />
                <span
                  className={`-translate-x-1 font-mono text-[0.65rem] uppercase tracking-[0.16em] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 ${
                    on ? 'text-mint' : 'text-ink-dim'
                  }`}
                >
                  {s.label}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
