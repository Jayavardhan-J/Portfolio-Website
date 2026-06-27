import { Fragment } from 'react'
import { ChevronDown, ChevronRight, Trophy } from 'lucide-react'
import { SectionHeader } from '../ui/SectionHeader'
import { Panel } from '../ui/Panel'
import { Reveal } from '../ui/Reveal'
import {
  achievement,
  certifications,
  education,
  languages,
  pipeline,
  role,
  roleHighlights,
} from '../../data/experience'

export function Track() {
  return (
    <section id="track" className="relative border-t border-hair bg-void-2">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32 lg:px-10">
        <SectionHeader
          index="04"
          label="Experience"
          title="Research to live, end to end."
          description="The spine of the role at Samco: one pipeline carrying a hypothesis from vectorized backtest through 100+ config sweeps and macro-event forward testing to a live recommendation in the app."
        />

        {/* role strip */}
        <Reveal>
          <div className="mb-12 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-hair bg-panel/40 p-5">
            <div>
              <div className="font-display text-xl text-ink">{role.company}</div>
              <div className="mt-1 font-mono text-xs text-mint">{role.title}</div>
            </div>
            <div className="font-mono text-xs sm:text-right">
              <div className="text-ink">{role.period}</div>
              <div className="mt-1 text-ink-faint">{role.context}</div>
            </div>
          </div>
        </Reveal>

        {/* alpha pipeline */}
        <div className="mb-14">
          <div className="mb-4 font-mono text-[0.7rem] tracking-[0.14em] text-ink-faint">
            <span className="text-mint">alpha.pipeline</span> // research → live
          </div>
          <div className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-0">
            {pipeline.map((st, i) => (
              <Fragment key={st.code}>
                <Reveal delay={i * 0.07} className="flex-1">
                  <div className="h-full rounded-xl border border-hair bg-panel/40 p-4 transition-colors hover:border-mint/30">
                    <div className="flex items-center gap-2.5">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-mint/30 bg-mint/5 font-mono text-[0.65rem] text-mint">
                        {st.code}
                      </span>
                      <span className="font-display text-base text-ink">{st.name}</span>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-ink-dim">{st.detail}</p>
                  </div>
                </Reveal>
                {i < pipeline.length - 1 && (
                  <div className="flex shrink-0 items-center justify-center px-1 lg:px-1.5">
                    <ChevronRight className="hidden text-ink-faint lg:block" size={16} />
                    <ChevronDown className="text-ink-faint lg:hidden" size={16} />
                  </div>
                )}
              </Fragment>
            ))}
          </div>
        </div>

        {/* highlights + achievement / credentials */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="mb-4 font-mono text-[0.7rem] tracking-[0.14em] text-ink-faint">
              <span className="text-mint">role.highlights</span>
            </h3>
            <ul className="space-y-3">
              {roleHighlights.map((h, i) => (
                <Reveal as="li" key={h} delay={i * 0.06} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-mint" />
                  <span className="text-sm leading-relaxed text-ink-dim sm:text-base">{h}</span>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.1}>
              <div className="mt-7 rounded-xl border border-amber/30 bg-amber/[0.06] p-5">
                <div className="flex items-center gap-2.5">
                  <Trophy size={16} className="text-amber" />
                  <span className="font-mono text-xs tracking-[0.12em] text-amber">
                    {achievement.title}
                  </span>
                </div>
                <div className="mt-1 font-mono text-[0.7rem] text-ink-faint">{achievement.when}</div>
                <p className="mt-3 text-sm leading-relaxed text-ink-dim">{achievement.detail}</p>
              </div>
            </Reveal>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <Reveal>
              <Panel code="EDU" title="education">
                <div className="p-4">
                  <div className="font-display text-base text-ink">{education.degree}</div>
                  <div className="mt-1 text-sm text-ink-dim">{education.school}</div>
                  <div className="mt-3 flex gap-4 font-mono text-xs text-ink-faint">
                    <span>{education.year}</span>
                    <span>CGPA {education.cgpa}</span>
                  </div>
                </div>
              </Panel>
            </Reveal>

            <Reveal delay={0.06}>
              <Panel code="CERT" title="certifications">
                <div className="flex flex-wrap gap-1.5 p-4">
                  {certifications.map((c) => (
                    <span
                      key={c}
                      className="rounded-md border border-hair bg-white/[0.015] px-2 py-1 font-mono text-[0.68rem] text-ink-dim"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </Panel>
            </Reveal>

            <Reveal delay={0.12}>
              <Panel code="LANG" title="languages — all fluent">
                <div className="flex flex-wrap gap-1.5 p-4">
                  {languages.map((l) => (
                    <span
                      key={l}
                      className="rounded-md border border-mint/20 bg-mint/5 px-2.5 py-1 font-mono text-[0.7rem] text-mint"
                    >
                      {l}
                    </span>
                  ))}
                </div>
              </Panel>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
