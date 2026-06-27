import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../data/projects'
import { Sparkline } from '../viz/Sparkline'
import { DataSlideshow } from '../viz/DataSlideshow'
import { EASE, inView } from '../../lib/motion'

const statusStyles: Record<Project['status'], string> = {
  LIVE: 'text-mint border-mint/40 bg-mint/5',
  PROD: 'text-amber border-amber/40 bg-amber/5',
  SHIPPED: 'text-ink-dim border-hair bg-white/[0.02]',
}

function StatusBadge({ status }: { status: Project['status'] }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[0.6rem] tracking-[0.14em] ${statusStyles[status]}`}
    >
      {status === 'LIVE' && <span className="live-dot h-1.5 w-1.5 rounded-full bg-mint" />}
      {status}
    </span>
  )
}

function Chip({ label }: { label: string }) {
  return (
    <span className="rounded-md border border-hair bg-white/[0.015] px-2 py-0.5 font-mono text-[0.68rem] text-ink-dim">
      {label}
    </span>
  )
}

interface Props {
  project: Project
  index: number
  featured?: boolean
}

export function InstrumentCard({ project, index, featured = false }: Props) {
  const sparkColor = project.status === 'PROD' ? 'var(--color-amber)' : 'var(--color-mint)'

  if (featured) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={inView}
        transition={{ duration: 0.7, ease: EASE }}
        className="glass group flex flex-col overflow-hidden rounded-2xl transition-colors hover:border-mint/30"
      >
        <div className="grid md:grid-cols-2">
        {/* left — narrative */}
        <div className="flex flex-col border-b border-hair p-6 sm:p-8 md:border-b-0 md:border-r">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-bold tracking-[0.1em] text-ink">
              {project.symbol}
            </span>
            <span className="rounded border border-mint/30 bg-mint/5 px-1.5 py-0.5 font-mono text-[0.55rem] tracking-[0.18em] text-mint">
              FEATURED
            </span>
            <span className="ml-auto">
              <StatusBadge status={project.status} />
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl text-ink sm:text-3xl">{project.name}</h3>
          <p className="mt-1 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ink-faint">
            {project.tag}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-dim">{project.blurb}</p>

          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2.5 text-sm leading-snug text-ink-dim">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-mint" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <Chip key={s} label={s} />
            ))}
          </div>

          {project.link && (
            <a
              href={project.link.href}
              target="_blank"
              rel="noreferrer"
              className="group/link mt-6 inline-flex w-fit items-center gap-2 rounded-lg border border-mint/40 bg-mint/5 px-4 py-2.5 font-mono text-xs tracking-[0.1em] text-mint transition-colors hover:bg-mint/10"
            >
              {project.link.label}
              <ArrowUpRight size={14} className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </a>
          )}
        </div>

        {/* right — popular-signal slideshow + facts */}
        <div className="relative flex h-full flex-col gap-5 bg-white/[0.012] p-6 sm:p-8">
          <div className="flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-3xl font-semibold leading-none text-mint glow-mint">
                {project.metric.value}
              </span>
              <span className="font-mono text-[0.7rem] text-ink-dim">{project.metric.label}</span>
            </div>
          </div>

          <DataSlideshow />

          {project.facts && (
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-hair bg-hair">
              {project.facts.map((f) => (
                <div key={f.k} className="bg-void/70 px-3 py-3">
                  <div className="font-mono text-[0.55rem] tracking-[0.14em] text-ink-faint">
                    {f.k}
                  </div>
                  <div className="mt-1 font-mono text-sm text-ink">{f.v}</div>
                </div>
              ))}
            </div>
          )}
        </div>
        </div>
      </motion.article>
    )
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 0.6, ease: EASE, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -4 }}
      className="glass group flex h-full flex-col overflow-hidden rounded-xl transition-colors hover:border-mint/30"
    >
      <div className="flex items-center justify-between border-b border-hair px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-bold tracking-[0.1em] text-ink">
            {project.symbol}
          </span>
          <span className="font-mono text-[0.65rem] text-ink-faint">{project.year}</span>
        </div>
        <StatusBadge status={project.status} />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl text-ink">{project.name}</h3>
        <p className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-ink-faint">
          {project.tag}
        </p>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-dim">{project.blurb}</p>

        <div className="mt-5 flex-1" />

        <div className="flex items-end justify-between gap-3">
          <div>
            <div className="font-display text-3xl text-mint">{project.metric.value}</div>
            <div className="mt-1 max-w-[10rem] font-mono text-[0.62rem] leading-snug text-ink-faint">
              {project.metric.label}
            </div>
          </div>
          <Sparkline data={project.spark} stroke={sparkColor} className="h-10 w-28" />
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 5).map((s) => (
            <Chip key={s} label={s} />
          ))}
        </div>

        {project.link && (
          <a
            href={project.link.href}
            target="_blank"
            rel="noreferrer"
            className="group/link mt-4 inline-flex items-center gap-1.5 font-mono text-[0.7rem] text-ink-dim transition-colors hover:text-mint"
          >
            {project.link.label}
            <ArrowUpRight size={13} className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </a>
        )}
      </div>
    </motion.article>
  )
}
