import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Github, Linkedin } from 'lucide-react'
import { AmbientCandles } from '../viz/AmbientCandles'
import { EquityCurve } from '../viz/EquityCurve'
import { Panel } from '../ui/Panel'
import { Magnetic } from '../ui/Magnetic'
import { Typewriter } from '../ui/Typewriter'
import { profile, quoteStats } from '../../data/profile'
import { scrollToId } from '../../lib/scroll'
import { EASE } from '../../lib/motion'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
}

export function Hero({ booted = true }: { booted?: boolean }) {
  const reduce = useReducedMotion()

  return (
    <section id="hero" className="relative overflow-hidden">
      {/* ambient background layers */}
      <div className="pointer-events-none absolute inset-0 terminal-grid opacity-60" aria-hidden="true" />
      <AmbientCandles className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] w-full opacity-70 mask-fade-y" />
      <div
        className="hue-blob pointer-events-none absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full opacity-50 blur-[100px]"
        style={{ background: 'radial-gradient(circle, rgba(45,212,167,0.18), transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="hue-blob pointer-events-none absolute -right-40 bottom-0 h-[26rem] w-[26rem] rounded-full opacity-40 blur-[100px]"
        style={{ background: 'radial-gradient(circle, rgba(255,176,32,0.12), transparent 70%)', animationDelay: '4s' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(120% 90% at 50% 0%, transparent 40%, var(--color-void) 100%)' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-svh max-w-7xl flex-col justify-center px-4 pb-16 pt-28 sm:px-6 lg:px-10 lg:pt-32">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* left — identity */}
          <motion.div
            variants={container}
            initial={reduce ? undefined : 'hidden'}
            animate={reduce ? undefined : booted ? 'show' : 'hidden'}
            className="lg:col-span-7"
          >
            <motion.div variants={item} className="font-mono text-xs text-mint">
              <Typewriter text="> boot quant.terminal --user jayavardhan --session live" />
            </motion.div>

            <motion.div
              variants={item}
              className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.7rem] tracking-[0.16em] sm:text-xs"
            >
              <span className="rounded border border-mint/40 bg-mint/5 px-2 py-1 text-mint">JJ:IN</span>
              <span className="text-mint">▲ ACTIVE</span>
              <span className="text-ink-faint">QUANT · BACKEND · FULL-STACK</span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-5 font-display text-5xl font-semibold leading-[0.95] tracking-tight text-ink sm:text-6xl lg:text-7xl xl:text-[5.4rem]"
            >
              <span className="block">Jayavardhan</span>
              <span className="block text-mint glow-mint">Jogottu</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-balance text-lg leading-snug text-ink sm:text-xl"
            >
              {profile.thesis}
            </motion.p>
            <motion.p
              variants={item}
              className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-ink-dim sm:text-base"
            >
              {profile.sub}
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <button
                  onClick={() => scrollToId('work')}
                  className="group inline-flex items-center gap-2 rounded-lg bg-mint px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-void transition-shadow hover:shadow-[0_0_28px_-4px_rgba(45,212,167,0.6)]"
                >
                  View Work
                  <span className="transition-transform group-hover:translate-x-0.5">→</span>
                </button>
              </Magnetic>
              <Magnetic>
                <button
                  onClick={() => scrollToId('contact')}
                  className="inline-flex items-center gap-2 rounded-lg border border-hair-strong bg-white/[0.02] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors hover:border-mint/40 hover:text-mint"
                >
                  Get in touch
                </button>
              </Magnetic>
              <div className="flex items-center gap-1">
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="grid h-11 w-11 place-items-center rounded-lg border border-hair text-ink-dim transition-colors hover:border-mint/40 hover:text-mint"
                >
                  <Github size={17} />
                </a>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="grid h-11 w-11 place-items-center rounded-lg border border-hair text-ink-dim transition-colors hover:border-mint/40 hover:text-mint"
                >
                  <Linkedin size={17} />
                </a>
              </div>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-[0.7rem] tracking-[0.12em] text-ink-faint"
            >
              <span>{profile.location}</span>
              <span className="hidden sm:inline">·</span>
              <span className="text-mint">{profile.availability}</span>
            </motion.div>
          </motion.div>

          {/* right — career equity curve */}
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 28 }}
            animate={reduce ? undefined : booted ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
            className="lg:col-span-5"
          >
            <Panel
              code="JJ"
              title="Career Equity Curve"
              live
              right={
                <span className="font-mono text-[0.7rem] text-mint">▲ up &amp; to the right</span>
              }
            >
              <div className="p-3 sm:p-4">
                <EquityCurve />
              </div>
              <div className="border-t border-hair px-4 py-2.5 font-mono text-[0.65rem] tracking-[0.1em] text-ink-faint">
                hover / focus a node to inspect a milestone
              </div>
            </Panel>
          </motion.div>
        </div>

        {/* quote board */}
        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 20 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hair bg-hair sm:grid-cols-3 lg:grid-cols-6"
        >
          {quoteStats.map((s) => (
            <div key={s.key} className="bg-void/80 p-4">
              <div className="font-mono text-[0.6rem] tracking-[0.18em] text-ink-faint">{s.key}</div>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="font-display text-2xl font-semibold text-ink sm:text-3xl">{s.value}</span>
                {s.suffix && <span className="font-mono text-sm text-mint">{s.suffix}</span>}
              </div>
              <div className="mt-1 text-[0.72rem] leading-snug text-ink-dim">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* scroll cue */}
      <button
        onClick={() => scrollToId('about')}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-faint transition-colors hover:text-mint lg:flex"
        aria-label="Scroll to about"
      >
        <span className="font-mono text-[0.6rem] tracking-[0.3em]">SCROLL</span>
        <motion.span
          animate={reduce ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={14} />
        </motion.span>
      </button>
    </section>
  )
}
