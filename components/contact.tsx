import { profile } from '@/lib/content'

const socials = [
  { label: 'Email', href: `mailto:${profile.email}` },
  { label: 'GitHub', href: profile.links.github },
  { label: 'LinkedIn', href: profile.links.linkedin },
]

export function Contact() {
  return (
    <section
      id="contact"
      className="relative mt-24 scroll-mt-20 overflow-hidden rounded-3xl border border-border bg-card p-8 md:mt-32 md:p-14"
    >
      <div
        aria-hidden
        className="grain pointer-events-none absolute inset-0 opacity-60"
      />
      <div className="relative">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Let&apos;s talk
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-[clamp(1.9rem,5vw,3.25rem)] font-medium leading-[1.02] tracking-tight text-balance">
          Building something at the edge of{' '}
          <span className="tok" style={{ ['--tok-color' as string]: 'var(--cobalt)' }}>
            ML
          </span>{' '}
          and{' '}
          <span className="tok" style={{ ['--tok-color' as string]: 'var(--coral)' }}>
            people
          </span>
          ? I&apos;d love to hear about it.
        </h2>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            {profile.email}
            <span aria-hidden>&rarr;</span>
          </a>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-6 text-sm">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('mailto') ? undefined : '_blank'}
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
