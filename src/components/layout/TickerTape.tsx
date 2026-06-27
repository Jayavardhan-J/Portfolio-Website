import { quantTicker, softwareTicker, tickerDelta } from '../../data/ticker'

interface LaneProps {
  label: string
  symbols: string[]
  accent: 'mint' | 'amber'
  direction: 'left' | 'right'
  salt: number
}

function Lane({ label, symbols, accent, direction, salt }: LaneProps) {
  const row = [...symbols, ...symbols]
  const accentText = accent === 'mint' ? 'text-mint' : 'text-amber'
  const accentBorderL = accent === 'mint' ? 'border-l-mint' : 'border-l-amber'
  const accentDot = accent === 'mint' ? 'bg-mint' : 'bg-amber'
  const anim = direction === 'left' ? 'animate-ticker' : 'animate-ticker-rev'

  return (
    <div className="flex items-stretch">
      {/* fixed lane label */}
      <div
        className={`z-10 flex w-[5.5rem] shrink-0 items-center gap-2 border-l-2 border-r border-r-hair bg-void/70 px-3 sm:w-32 sm:px-4 ${accentBorderL}`}
      >
        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${accentDot}`} />
        <span className={`font-mono text-[0.6rem] font-medium uppercase tracking-[0.16em] ${accentText}`}>
          {label}
        </span>
      </div>

      {/* scrolling feed */}
      <div className="relative min-w-0 flex-1 overflow-hidden">
        <div className="mask-fade-r">
          <div className={`flex w-max py-2.5 ${anim} hover:[animation-play-state:paused]`}>
            {row.map((sym, i) => {
              const d = tickerDelta(i % symbols.length, salt)
              return (
                <span
                  key={`${sym}-${i}`}
                  className="flex items-center gap-2 whitespace-nowrap px-5 font-mono text-xs"
                >
                  <span className="text-ink-dim">{sym}</span>
                  <span className={d.up ? accentText : 'text-down'}>
                    {d.up ? '▲' : '▼'} {d.value}
                  </span>
                  <span className="text-ink-faint">·</span>
                </span>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

/** two domain feeds: software (mint, ←) and quant (amber, →) */
export function TickerTape() {
  return (
    <div className="border-y border-hair bg-panel/40">
      <Lane label="Software" symbols={softwareTicker} accent="mint" direction="left" salt={0} />
      <div className="h-px bg-hair" />
      <Lane label="Quant" symbols={quantTicker} accent="amber" direction="right" salt={5} />
    </div>
  )
}
