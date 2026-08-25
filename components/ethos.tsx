import { ethos, accentVar } from '@/lib/content'
import { Reveal } from '@/components/reveal'

export function Ethos() {
  return (
    <section id="ethos" className="mt-24 scroll-mt-20 md:mt-32">
      <h2 className="font-display text-2xl font-medium tracking-tight md:text-3xl">
        How I work
      </h2>
      <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
        {ethos.map((e, i) => (
          <Reveal key={e.no} delay={i * 80} className="bg-card">
            <div className="flex h-full flex-col p-7">
              <span
                className="font-display text-4xl font-medium tabular-nums"
                style={{ color: accentVar[e.accent] }}
              >
                {e.no}
              </span>
              <h3 className="mt-6 font-display text-lg font-medium tracking-tight">
                {e.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground text-pretty">
                {e.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
