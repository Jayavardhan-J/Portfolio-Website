import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useClock, useMarketOpen } from '../../hooks/useClock'
import { scrollToId } from '../../lib/scroll'
import { EASE } from '../../lib/motion'
import { SECTIONS, SECTION_IDS } from '../../lib/sections'

export function TopBar() {
  const active = useActiveSection(SECTION_IDS)
  const clock = useClock()
  const marketOpen = useMarketOpen()
  const [menu, setMenu] = useState(false)

  function go(id: string) {
    setMenu(false)
    scrollToId(id)
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-hair bg-void/70 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* brand mark */}
          <button onClick={() => go('hero')} className="group flex items-center gap-3" aria-label="Back to top">
            <span className="grid h-8 w-8 place-items-center rounded-md border border-mint/40 bg-mint/5 font-mono text-xs font-bold text-mint transition-colors group-hover:bg-mint/10">
              JJ
            </span>
            <span className="hidden font-mono text-[0.7rem] tracking-[0.16em] text-ink-dim sm:block">
              JAYAVARDHAN<span className="text-ink-faint"> // QUANT·DEV</span>
            </span>
          </button>

          {/* nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {SECTIONS.slice(1).map((s) => {
              const isActive = active === s.id
              return (
                <button
                  key={s.id}
                  onClick={() => go(s.id)}
                  className={`relative rounded-md px-3 py-2 font-mono text-[0.7rem] uppercase tracking-[0.14em] transition-colors ${
                    isActive ? 'text-mint' : 'text-ink-dim hover:text-ink'
                  }`}
                >
                  <span className="mr-1 text-[0.6rem] text-ink-faint">{s.index}</span>
                  {s.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-px h-px bg-mint"
                      transition={{ duration: 0.4, ease: EASE }}
                    />
                  )}
                </button>
              )
            })}
          </nav>

          {/* status + cta */}
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-3 font-mono text-[0.7rem] lg:flex">
              <span className="flex items-center gap-1.5 text-ink-dim">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${marketOpen ? 'live-dot bg-mint' : 'bg-ink-faint'}`}
                />
                {marketOpen ? 'MKT OPEN' : 'MKT CLOSED'}
              </span>
              <span className="tabular-nums text-ink">
                {clock} <span className="text-ink-faint">IST</span>
              </span>
            </div>
            <button
              onClick={() => go('contact')}
              className="hidden rounded-md border border-mint/40 bg-mint/5 px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-mint transition-colors hover:bg-mint/10 sm:block"
            >
              Contact
            </button>
            <button
              onClick={() => setMenu((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-md border border-hair text-ink-dim transition-colors hover:text-ink md:hidden"
              aria-label="Toggle menu"
              aria-expanded={menu}
            >
              {menu ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-void/95 backdrop-blur-lg md:hidden"
          >
            <nav className="flex h-full flex-col justify-center gap-1 px-8">
              {SECTIONS.map((s, i) => (
                <motion.button
                  key={s.id}
                  onClick={() => go(s.id)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + i * 0.05, ease: EASE, duration: 0.5 }}
                  className="flex items-baseline gap-4 border-b border-hair py-4 text-left"
                >
                  <span className="font-mono text-xs text-mint">{s.index}</span>
                  <span className="font-display text-2xl text-ink">{s.label}</span>
                </motion.button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
