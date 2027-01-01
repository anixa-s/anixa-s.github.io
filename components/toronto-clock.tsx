'use client'

import { useEffect, useState } from 'react'

function formatTorontoTime() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Toronto',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date())
}

export function TorontoClock() {
  const [time, setTime] = useState(() => formatTorontoTime())

  useEffect(() => {
    const tick = () => setTime(formatTorontoTime())
    tick()
    const interval = window.setInterval(tick, 15_000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <span className="clock" aria-label="Current time in Toronto" suppressHydrationWarning>
      {time || '--:--'} <span>TOR</span>
    </span>
  )
}
