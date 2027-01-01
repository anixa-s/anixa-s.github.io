import { ProjectsIndex } from '@/components/projects-index'
import { SpotifyPlayer } from '@/components/spotify-player'
import { TopBar } from '@/components/topbar'
import { TorontoClock } from '@/components/toronto-clock'
import type { ReactNode } from 'react'
import {
  blazeAI,
  experience,
  nav,
  profile,
  publication,
  skills,
} from '@/lib/content'

function SectionLabel({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <p className="section-label" id={id}>
      {children}
    </p>
  )
}

export default function Page() {
  return (
    <div className="site-frame">
      <aside className="sidebar">
        <div className="sidebar__inner">
          <a className="sidebar__monogram" href="#top" aria-label="Anika Singh home">
            AS
          </a>
          <p className="eyebrow">AI / ML researcher &amp; builder</p>
          <h1 className="sidebar__name">Anika Singh</h1>
          <p className="sidebar__bio">{profile.shortBio}</p>

          <nav className="sidebar__nav" aria-label="Primary navigation">
            {nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="sidebar__links">
            <a href={profile.resume} target="_blank" rel="noreferrer">
              Résumé <span aria-hidden>↗</span>
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer">
              GitHub <span aria-hidden>↗</span>
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <span aria-hidden>↗</span>
            </a>
            <a href={profile.links.substack} target="_blank" rel="noreferrer">
              Substack <span aria-hidden>↗</span>
            </a>
            <a href="#contact">Contact <span aria-hidden>↓</span></a>
          </div>

          <div className="sidebar__footer">
            <TorontoClock />
            <span>{profile.location}</span>
          </div>
        </div>
      </aside>

      <main className="content" id="top">
        <TopBar />

        <section className="intro-section" aria-labelledby="intro-title">
          <div className="intro-hero">
            <div className="intro-hero__copy">
              <SectionLabel>Profile</SectionLabel>
              <h2 id="intro-title" className="display-title">
                AI/ML research for social impact.
              </h2>
              <p className="intro-copy">{profile.shortBio}.</p>
              <p className="intro-support">
                My work includes continual learning and selective gradient projection, with a
                focus on building AI that can support people and places.
              </p>
            </div>
            <div className="hero-player">
              <SpotifyPlayer />
            </div>
          </div>
        </section>

        <section className="blaze-section" id="work" aria-labelledby="blaze-title">
          <div className="section-heading">
            <SectionLabel>Startup spotlight</SectionLabel>
            <span className="metadata">AI × climate</span>
          </div>
          <div className="blaze-grid">
            <div>
              <h2 id="blaze-title">{blazeAI.title}</h2>
              <p className="blaze-lede">{blazeAI.description}</p>
              <div className="tag-row" aria-label="BlazeAI topics">
                <span>Satellite imagery</span>
                <span>AI models</span>
                <span>Wildfire risk</span>
              </div>
              <a className="text-link" href={blazeAI.href} target="_blank" rel="noreferrer">
                Visit BlazeAI <span aria-hidden>↗</span>
              </a>
            </div>
            <svg
              className="topographic"
              viewBox="0 0 520 360"
              role="img"
              aria-label="Topographic lines and a satellite orbit"
            >
              <rect width="520" height="360" fill="#E14D2A" />
              <g fill="none" stroke="#141414" strokeWidth="1.1" opacity=".68">
                <path d="M-20 70C80 20 132 126 224 73s166-42 318 16" />
                <path d="M-28 92C68 47 136 150 229 95s161-39 327 20" />
                <path d="M-26 116C73 71 137 174 238 118s164-35 326 19" />
                <path d="M-22 143C70 98 143 198 246 144s170-27 319 11" />
                <path d="M-10 172C83 128 153 224 257 172s173-13 304 5" />
                <path d="M0 202C100 157 165 254 270 204s156 5 272-7" />
                <path d="M-10 236C95 190 183 287 286 233s147 14 263-10" />
                <path d="M0 270C100 223 188 321 296 264s139 21 251-5" />
                <path d="M0 306C114 258 197 349 310 296s137 23 230-1" />
              </g>
              <g fill="none" stroke="#F7F5F0" strokeWidth="2">
                <ellipse cx="288" cy="176" rx="122" ry="50" transform="rotate(-18 288 176)" />
                <path d="M190 244L354 112M216 258L380 126" />
              </g>
              <circle cx="288" cy="176" r="11" fill="#F7F5F0" />
              <circle cx="288" cy="176" r="4" fill="#141414" />
            </svg>
          </div>
        </section>

        <section className="experience-section" aria-labelledby="experience-title">
          <div className="section-heading">
            <SectionLabel id="experience-title">Experience &amp; roles</SectionLabel>
            <span className="metadata">chronological</span>
          </div>
          <div className="experience-list">
            {experience.map((item) => (
              <div className="experience-row" key={item.organization}>
                <span className="experience-row__organization">{item.organization}</span>
                <span className="experience-row__role">{item.role}</span>
                <span className="experience-row__period">{item.period}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="projects-section" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <SectionLabel id="projects-title">Projects</SectionLabel>
            <span className="metadata">Framer slots</span>
          </div>
          <ProjectsIndex />
        </section>

        <section className="writing-section" id="writing" aria-labelledby="writing-title">
          <div className="section-heading">
            <SectionLabel id="writing-title">Writing &amp; research</SectionLabel>
            <span className="metadata">paper</span>
          </div>
          <a
            className="publication-row"
            href={publication.href}
            target="_blank"
            rel="noreferrer"
          >
            <span className="metadata">
              {publication.venue} · {publication.year}
            </span>
            <strong>{publication.title}</strong>
            <span className="text-link">Read at ACL Anthology ↗</span>
          </a>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="section-heading">
            <SectionLabel id="about-title">About &amp; skills</SectionLabel>
            <span className="metadata">social impact / sport</span>
          </div>
          <p className="about-copy">{profile.about}</p>
          <div className="skills-list" aria-label="Core tools">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <SectionLabel id="contact-title">Contact</SectionLabel>
          <h2>Have a thoughtful problem to work on?</h2>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email} <span aria-hidden>↗</span>
          </a>
        </section>

        <footer className="site-footer">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Built in the open · {profile.location}</span>
        </footer>
      </main>
    </div>
  )
}
