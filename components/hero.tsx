import { headline, introPara, profile } from '@/lib/content'
import { Tokens } from '@/components/token'

const socials = [
  { label: 'GitHub', href: profile.links.github },
  { label: 'LinkedIn', href: profile.links.linkedin },
]

export function Hero() {
  return (
    <section id="top" className="relative scroll-mt-20 pt-16 md:pt-24">
      <div className="mb-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
        <span
          className="inline-flex items-center gap-2 rounded-full px-2.5 py-1"
          style={{ background: 'var(--lime-tint)', color: 'var(--lime)' }}
        >
          <span className="relative flex size-2">
            <span
              className="absolute inline-flex size-full animate-ping rounded-full opacity-60"
              style={{ background: 'var(--lime)' }}
            />
            <span
              className="relative inline-flex size-2 rounded-full"
              style={{ background: 'var(--lime)' }}
            />
          </span>
          open to research
        </span>
        <span aria-hidden>/</span>
        <span>{profile.location}</span>
      </div>

      <h1 className="font-display text-[clamp(2.4rem,7vw,5.25rem)] font-medium leading-[0.98] tracking-tight text-balance">
        <Tokens tokens={headline} />
      </h1>

      <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
        {introPara}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          Get in touch
          <span aria-hidden>&rarr;</span>
        </a>
        <div className="flex items-center gap-4">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
