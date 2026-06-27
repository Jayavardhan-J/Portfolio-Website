import type Lenis from 'lenis'

let instance: Lenis | null = null

export function setLenis(l: Lenis | null) {
  instance = l
}

/** smooth-scroll to a section id, accounting for the fixed top bar */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (instance) {
    instance.scrollTo(el, { offset: -56, duration: 1.15 })
  } else {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
