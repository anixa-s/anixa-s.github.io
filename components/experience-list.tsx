'use client'

import { useState } from 'react'
import { experience } from '@/lib/content'

export function ExperienceList() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <div className="experience-list">
      {experience.map((item) => {
        const isOpen = open === item.organization
        const hasDetail = Boolean(item.detail || item.review)
        const logo = 'logo' in item ? item.logo : undefined
        const href = 'href' in item ? item.href : undefined

        return (
          <article
            className={`experience-row${hasDetail ? ' experience-row--interactive' : ''}${isOpen ? ' is-open' : ''}`}
            key={item.organization}
            onMouseEnter={() => hasDetail && setOpen(item.organization)}
            onMouseLeave={() => hasDetail && setOpen(null)}
          >
            <button
              type="button"
              className="experience-row__trigger"
              aria-expanded={hasDetail ? isOpen : undefined}
              onClick={() => hasDetail && setOpen(isOpen ? null : item.organization)}
            >
              {logo ? (
                <img className="experience-row__logo" src={logo} alt="" width="28" height="28" />
              ) : null}
              <span className="experience-row__organization">{item.organization}</span>
              <span className="experience-row__role">{item.role}</span>
              <span className="experience-row__period">{item.period}</span>
              {hasDetail ? <span className="experience-row__cue" aria-hidden>{isOpen ? '−' : '+'}</span> : null}
            </button>
            {hasDetail ? (
              <div className="experience-row__detail">
                {item.detail ? <p>{item.detail}</p> : null}
                {item.review ? <p className="experience-row__review"><span>Paper note</span>{item.review}</p> : null}
                {href ? (
                  <a href={href} target="_blank" rel="noreferrer">
                    Open {item.organization} ↗
                  </a>
                ) : null}
              </div>
            ) : null}
          </article>
        )
      })}
    </div>
  )
}
