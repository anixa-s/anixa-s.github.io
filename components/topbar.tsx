'use client'

import { useEffect, useState } from 'react'
import { nav, profile } from '@/lib/content'
import { ThemeToggle } from '@/components/theme-toggle'
import { useActiveSection } from '@/hooks/use-active-section'

function TorontoClock() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-CA', {
      timeZone: profile.timezone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
    const tick = () => setTime(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 1000 * 15)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="tabular-nums">
      {time ?? '--:--'} <span className="text-muted-foreground">TOR</span>
    </span>
  )
}

export function TopBar() {
  const ids = nav.map((n) => n.href.replace('#', ''))
  const active = useActiveSection(ids)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6">
        <a
          href="#top"
          className="font-display text-sm font-semibold tracking-tight"
        >
          Anika Singh
        </a>

        <nav className="flex max-w-[47vw] items-center gap-1 overflow-x-auto md:max-w-none md:overflow-visible">
          {nav.map((item) => {
            const id = item.href.replace('#', '')
            const isActive = active === id
            return (
              <a
                key={item.label}
                href={item.href}
                className="group relative rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground data-[active=true]:text-foreground"
                data-active={isActive}
              >
                <span
                  aria-hidden
                  className="mr-1.5 inline-block size-1.5 rounded-full align-middle transition-colors"
                  style={{
                    background: isActive ? 'var(--cobalt)' : 'transparent',
                    boxShadow: isActive ? '0 0 0 3px var(--cobalt-tint)' : 'none',
                  }}
                />
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-wider">
          <TorontoClock />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

