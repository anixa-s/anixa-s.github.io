'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { cards, tabs, tintVar, accentVar, type TabKey } from '@/lib/content'

export function Work() {
  const [tab, setTab] = useState<TabKey>('everything')
  const [hovered, setHovered] = useState<number | null>(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement | null>(null)

  const visible = cards.filter(
    (c) => tab === 'everything' || c.category === tab,
  )

  function handleMove(e: React.MouseEvent) {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  const active = hovered !== null ? visible[hovered] : null

  return (
    <section id="work" className="mt-24 scroll-mt-20 md:mt-32">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-2xl font-medium tracking-tight md:text-3xl">
          Work &amp; research
        </h2>
        <div className="flex flex-wrap gap-1">
          {tabs.map((t) => {
            const isActive = tab === t.key
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => {
                  setTab(t.key)
                  setHovered(null)
                }}
                data-active={isActive}
                className="rounded-full border border-transparent px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground data-[active=true]:border-border data-[active=true]:bg-secondary data-[active=true]:text-foreground"
              >
                {t.label}
              </button>
            )
          })}
        </div>
      </div>

      <div ref={containerRef} className="relative" onMouseMove={handleMove}>
        <ul className="border-t border-border">
          {visible.map((card, i) => (
            <li key={card.title}>
              <a
                href={card.href}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="group grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-2 border-b border-border py-6 transition-colors md:grid-cols-[5rem_1fr_9rem_2rem] md:gap-x-6 md:py-7"
              >
                <span className="font-display text-sm tabular-nums text-muted-foreground md:text-base">
                  {card.year}
                </span>

                <span className="flex items-center gap-3 md:gap-4">
                  <span
                    aria-hidden
                    className="size-2.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125"
                    style={{ background: accentVar[card.accent] }}
                  />
                  <span className="font-display text-xl font-medium tracking-tight md:text-2xl">
                    {card.title}
                  </span>
                </span>

                <span
                  className="chip col-start-2 justify-self-start text-xs md:col-start-3"
                  style={{
                    ['--chip-bg' as string]: tintVar[card.accent],
                    ['--chip-fg' as string]: accentVar[card.accent],
                  }}
                >
                  {card.tag}
                </span>

                <span className="col-start-2 max-w-md text-sm leading-relaxed text-muted-foreground md:hidden">
                  {card.summary}
                </span>

                <span
                  aria-hidden
                  className="hidden justify-self-end text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-foreground md:block"
                >
                  &rarr;
                </span>
              </a>
            </li>
          ))}
        </ul>

        {/* Floating hover preview — desktop only, follows the pointer */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
          style={{
            transform: `translate(${pos.x + 24}px, ${pos.y - 110}px)`,
            opacity: active ? 1 : 0,
            transition: 'opacity 0.25s ease',
          }}
        >
          {active && (
            <div
              className="w-64 overflow-hidden rounded-xl border border-border bg-card"
              style={{ boxShadow: `0 20px 60px -20px ${accentVar[active.accent]}` }}
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={active.image || '/placeholder.svg'}
                  alt=""
                  fill
                  sizes="256px"
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Expanded summary for the hovered row — desktop */}
      <div className="mt-6 hidden min-h-[3rem] md:block">
        <p
          className="max-w-2xl text-pretty leading-relaxed text-muted-foreground transition-opacity duration-300"
          style={{ opacity: active ? 1 : 0 }}
        >
          {active?.summary}
        </p>
      </div>
    </section>
  )
}
