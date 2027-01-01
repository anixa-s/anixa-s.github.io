import { TorontoClock } from '@/components/toronto-clock'
import { nav } from '@/lib/content'

export function TopBar() {
  return (
    <header className="editorial-topbar" aria-label="Site navigation">
      <a className="editorial-topbar__name" href="#top">
        Anika Singh
      </a>
      <nav className="editorial-topbar__nav" aria-label="Sections">
        {nav.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <div className="editorial-topbar__clock">
        <TorontoClock />
      </div>
    </header>
  )
}
