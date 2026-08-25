import { publications, reading, accentVar, tintVar } from '@/lib/content'
import { Reveal } from '@/components/reveal'

export function Writing() {
  return (
    <section id="writing" className="mt-24 scroll-mt-20 md:mt-32">
      <div className="grid gap-12 md:grid-cols-[1.3fr_1fr] md:gap-16">
        <div>
          <h2 className="font-display text-2xl font-medium tracking-tight md:text-3xl">
            Writing &amp; research
          </h2>
          <ul className="mt-8">
            {publications.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 60}>
                <div className="border-t border-border py-5">
                  <div className="flex items-center gap-3">
                    <span
                      className="chip text-xs"
                      style={{
                        ['--chip-bg' as string]: tintVar[p.accent],
                        ['--chip-fg' as string]: accentVar[p.accent],
                      }}
                    >
                      {p.venue}
                    </span>
                    <span className="font-display text-sm tabular-nums text-muted-foreground">
                      {p.year}
                    </span>
                  </div>
                  <p className="mt-3 text-lg leading-snug text-pretty">
                    {p.title}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            On my shelf
          </h3>
          <ul className="mt-6 space-y-4">
            {reading.map((r) => (
              <li key={r.title} className="flex items-baseline justify-between gap-4">
                <span className="text-pretty">
                  {r.title}{' '}
                  <span className="text-muted-foreground">— {r.by}</span>
                </span>
                <span className="shrink-0 font-display text-xs uppercase tracking-wider text-muted-foreground">
                  {r.kind}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
