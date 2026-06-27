import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

interface TypewriterProps {
  text: string
  className?: string
  speed?: number
  startDelay?: number
  caret?: boolean
}

/** types a single line out, char by char; instant when reduced motion is on */
export function Typewriter({
  text,
  className,
  speed = 32,
  startDelay = 250,
  caret = true,
}: TypewriterProps) {
  const reduce = useReducedMotion()
  const [count, setCount] = useState(reduce ? text.length : 0)

  useEffect(() => {
    if (reduce) {
      setCount(text.length)
      return
    }
    setCount(0)
    let i = 0
    let stepId = 0
    const step = () => {
      i += 1
      setCount(i)
      if (i < text.length) stepId = window.setTimeout(step, speed)
    }
    const startId = window.setTimeout(step, startDelay)
    return () => {
      window.clearTimeout(startId)
      window.clearTimeout(stepId)
    }
  }, [text, speed, startDelay, reduce])

  return (
    <span className={className}>
      {text.slice(0, count)}
      {caret && <span className="caret" aria-hidden="true" />}
    </span>
  )
}
