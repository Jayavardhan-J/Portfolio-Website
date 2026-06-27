import { useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { useLenis } from './hooks/useLenis'
import { BootSequence } from './components/layout/BootSequence'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { Crosshair } from './components/layout/Crosshair'
import { TopBar } from './components/layout/TopBar'
import { SectionRail } from './components/layout/SectionRail'
import { TickerTape } from './components/layout/TickerTape'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Skills } from './components/sections/Skills'
import { Projects } from './components/sections/Projects'
import { Track } from './components/sections/Track'
import { Contact } from './components/sections/Contact'

/** Play the boot overlay on every page load, except under reduced motion. */
function shouldBoot(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  } catch {
    return false
  }
}

export default function App() {
  useLenis()
  const [showBoot, setShowBoot] = useState(shouldBoot)
  const [booted, setBooted] = useState(() => !shouldBoot())

  function handleBootDone() {
    setBooted(true)
    setShowBoot(false)
  }

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {showBoot && <BootSequence key="boot" onDone={handleBootDone} />}
      </AnimatePresence>

      <ScrollProgress />
      <Crosshair />
      <TopBar />
      <SectionRail />
      <main>
        <Hero booted={booted} />
        <TickerTape />
        <About />
        <Skills />
        <Projects />
        <Track />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
