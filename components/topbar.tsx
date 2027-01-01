import { TorontoClock } from '@/components/toronto-clock'
import { nav } from '@/lib/content'

export function TopBar() {
  return (
    <header className="site-nav" aria-label="Site navigation">
      <a className="site-nav__monogram" href="#top" aria-label="Anika Singh home">
        AS
      </a>
      <nav className="site-nav__links" aria-label="Sections">
        {nav.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <TorontoClock />
    </header>
  )
}
