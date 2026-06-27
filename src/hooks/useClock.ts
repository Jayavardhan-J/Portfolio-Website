import { useEffect, useState } from 'react'

/** live IST clock for the terminal status bar */
export function useClock(): string {
  const [time, setTime] = useState(() => format())

  useEffect(() => {
    const id = setInterval(() => setTime(format()), 1000)
    return () => clearInterval(id)
  }, [])

  return time
}

function format(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone: 'Asia/Kolkata',
    }).format(new Date())
  } catch {
    return '--:--:--'
  }
}

/**
 * Indian equity market session check (09:15–15:30 IST, Mon–Fri).
 * Used only as ambient flavor in the status bar.
 */
export function useMarketOpen(): boolean {
  const [open, setOpen] = useState(() => isOpen())
  useEffect(() => {
    const id = setInterval(() => setOpen(isOpen()), 15000)
    return () => clearInterval(id)
  }, [])
  return open
}

function isOpen(): boolean {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Kolkata',
    }).formatToParts(new Date())
    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
    const day = get('weekday')
    const minutes = parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10)
    const weekday = !['Sat', 'Sun'].includes(day)
    return weekday && minutes >= 555 && minutes <= 930
  } catch {
    return false
  }
}
