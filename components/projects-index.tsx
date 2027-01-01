'use client'

import { useState } from 'react'
import { framerProjectSlots } from '@/lib/content'

export function ProjectsIndex() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="project-index">
      {framerProjectSlots.map((project, index) => {
        const isOpen = open === index
        return (
          <article className={`project-row${isOpen ? ' is-open' : ''}`} key={project.title}>
            <button
              type="button"
              className="project-row__trigger"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              <span className="project-row__number">{String(index + 1).padStart(2, '0')}</span>
              <span className="project-row__title">{project.title}</span>
              <span className="project-row__meta">{project.year}</span>
              <span className="project-row__arrow" aria-hidden>
                {isOpen ? '−' : '+'}
              </span>
            </button>
            <div className="project-row__detail">
              <p>{project.description}</p>
              <a href={project.href} target="_blank" rel="noreferrer">
                {project.label} ↗
              </a>
            </div>
          </article>
        )
      })}
    </div>
  )
}
