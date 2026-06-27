import type { ReactNode } from 'react'

interface PanelProps {
  code?: string
  title?: string
  right?: ReactNode
  children: ReactNode
  className?: string
  bodyClassName?: string
  live?: boolean
}

/** a framed terminal panel with a header strip */
export function Panel({
  code,
  title,
  right,
  children,
  className = '',
  bodyClassName = '',
  live = false,
}: PanelProps) {
  return (
    <div
      className={`glass overflow-hidden rounded-xl shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)] ${className}`}
    >
      {(code || title || right) && (
        <header className="flex items-center justify-between gap-3 border-b border-hair bg-white/[0.015] px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${live ? 'live-dot bg-mint' : 'bg-ink-faint'}`}
            />
            {code ? (
              <span className="font-mono text-[0.65rem] tracking-[0.18em] text-mint">{code}</span>
            ) : null}
            {title ? (
              <span className="truncate font-mono text-[0.7rem] uppercase tracking-[0.16em] text-ink-dim">
                {title}
              </span>
            ) : null}
          </div>
          {right ? <div className="shrink-0">{right}</div> : null}
        </header>
      )}
      <div className={bodyClassName}>{children}</div>
    </div>
  )
}
