import { TopBar } from '@/components/topbar'
import { Hero } from '@/components/hero'
import { Highlights } from '@/components/highlights'
import { Work } from '@/components/work'
import { Writing } from '@/components/writing'
import { Ethos } from '@/components/ethos'
import { Contact } from '@/components/contact'
import { profile } from '@/lib/content'

export default function Page() {
  return (
    <>
      <TopBar />
      <main className="mx-auto max-w-6xl px-6 pb-24 lg:px-10">
        <Hero />
        <Highlights />
        <Work />
        <Writing />
        <Ethos />
        <Contact />
      </main>
      <footer className="mx-auto max-w-6xl px-6 pb-16 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-6 text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}
          </p>
          <p>{profile.location}</p>
        </div>
      </footer>
    </>
  )
}
