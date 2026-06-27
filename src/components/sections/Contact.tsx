import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react'
import { SectionHeader } from '../ui/SectionHeader'
import { Magnetic } from '../ui/Magnetic'
import { Typewriter } from '../ui/Typewriter'
import { profile } from '../../data/profile'
import { EASE, inView } from '../../lib/motion'

const channels = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: 'tel:+919326531350' },
  { icon: Github, label: 'GitHub', value: profile.links.githubLabel, href: profile.links.github },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: profile.links.linkedinLabel,
    href: profile.links.linkedin,
  },
]

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-hair">
      <div
        className="hue-blob pointer-events-none absolute -bottom-32 left-1/2 h-[26rem] w-[26rem] -translate-x-1/2 rounded-full opacity-40 blur-[110px]"
        style={{ background: 'radial-gradient(circle, rgba(45,212,167,0.16), transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-10">
        <SectionHeader
          index="05"
          label="Contact"
          title="Let's build something that ships."
          description="Open to mid–senior Quant, Backend, and Full-Stack roles — at exchanges, broking firms, and quant research shops that ship to real users."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="font-mono text-xs text-mint">
              <Typewriter text="> open channel --to jayavardhan --priority high" />
            </div>

            <div className="mt-6 flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.16em] text-ink-dim">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-mint" />
              AVAILABLE FOR WORK
            </div>

            <a
              href={`mailto:${profile.email}`}
              className="mt-4 block break-all font-display text-3xl text-ink underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors hover:text-mint hover:decoration-mint sm:text-4xl"
            >
              {profile.email}
            </a>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href={`mailto:${profile.email}?subject=Let%27s%20talk%20%E2%80%94%20opportunity`}
                  className="group inline-flex items-center gap-2 rounded-lg bg-mint px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-void transition-shadow hover:shadow-[0_0_28px_-4px_rgba(45,212,167,0.6)]"
                >
                  <Mail size={15} />
                  Email me
                </a>
              </Magnetic>
              <span className="font-mono text-[0.7rem] text-ink-faint">{profile.location}</span>
            </div>
          </div>

          <div className="min-w-0 space-y-3 lg:col-span-5">
            {channels.map((c, i) => {
              const Icon = c.icon
              const external = c.href.startsWith('http')
              return (
                <motion.a
                  key={c.label}
                  href={c.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={inView}
                  transition={{ duration: 0.5, ease: EASE, delay: i * 0.06 }}
                  className="group flex items-center gap-4 rounded-xl border border-hair bg-panel/40 p-4 transition-colors hover:border-mint/30"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-hair bg-white/[0.02] text-ink-dim transition-colors group-hover:border-mint/40 group-hover:text-mint">
                    <Icon size={17} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[0.6rem] tracking-[0.16em] text-ink-faint">
                      {c.label.toUpperCase()}
                    </span>
                    <span className="block truncate font-mono text-sm text-ink">{c.value}</span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-ink-faint transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-mint"
                  />
                </motion.a>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
