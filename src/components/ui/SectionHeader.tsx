import { motion } from 'framer-motion'
import { EASE, inView } from '../../lib/motion'

interface SectionHeaderProps {
  index: string
  label: string
  title: string
  description?: string
}

export function SectionHeader({ index, label, title, description }: SectionHeaderProps) {
  return (
    <header className="relative mb-12 md:mb-16">
      {/* giant ghost section number — a strong wayfinding anchor */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-0 select-none font-mono text-[6rem] font-bold leading-none text-white/[0.035] sm:text-[8rem]"
      >
        {index}
      </span>

      {/* prominent section marker: index badge + bold label + gradient rule */}
      <div className="relative flex items-center gap-3">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md border border-mint/40 bg-mint/5 font-mono text-sm font-bold text-mint">
          {index}
        </span>
        <span className="font-mono text-sm font-medium uppercase tracking-[0.24em] text-mint">
          {label}
        </span>
        <motion.span
          className="ml-1 h-px flex-1 origin-left"
          style={{
            background:
              'linear-gradient(90deg, var(--color-mint), rgba(255,255,255,0.07) 55%, transparent)',
          }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={inView}
          transition={{ duration: 0.9, ease: EASE }}
        />
      </div>

      <motion.h2
        className="relative mt-5 max-w-3xl text-balance text-3xl leading-[1.05] text-ink sm:text-4xl md:text-5xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={inView}
        transition={{ duration: 0.7, ease: EASE, delay: 0.08 }}
      >
        {title}
      </motion.h2>

      {description ? (
        <motion.p
          className="relative mt-4 max-w-2xl text-pretty text-base leading-relaxed text-ink-dim"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 0.7, ease: EASE, delay: 0.16 }}
        >
          {description}
        </motion.p>
      ) : null}
    </header>
  )
}
