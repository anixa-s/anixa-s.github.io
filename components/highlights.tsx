import { highlights, accentVar } from '@/lib/content'
import { Tokens } from '@/components/token'
import { Reveal } from '@/components/reveal'

export function Highlights() {
  return (
    <section className="mt-24 md:mt-32">
      <p className="mb-8 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
        Selected highlights
      </p>
      <ul>
        {highlights.map((h, i) => (
          <Reveal as="li" key={i} delay={i * 60}>
            <div className="group flex items-baseline gap-5 border-t border-border py-5 md:gap-8">
              <span
                className="font-display text-sm font-semibold tabular-nums"
                style={{ color: accentVar[h.accent] }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="text-lg leading-snug text-pretty md:text-xl">
                <Tokens tokens={h.tokens} />
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
