import { Fragment } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export function ProjectTopNav({ projects, activeSlug, onBack }) {
  const handleSelect = (event, targetSlug) => {
    if (targetSlug === activeSlug) {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }

  return (
    <div className="case-top-bar">
      <a className="case-back" href="/#projects" onClick={onBack}>
        <ArrowLeft size={16} aria-hidden="true" /> Back to Projects
      </a>
      <nav className="case-project-switcher" aria-label="Project switcher">
        {projects.map((item, index) => {
          const isCurrent = item.slug === activeSlug
          return (
            <Fragment key={item.id}>
              {index > 0 && <span className="case-switcher-dot" aria-hidden="true">·</span>}
              <a
                href={`/projects/${item.slug}`}
                title={item.title}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={event => handleSelect(event, item.slug)}
              >
                {item.shortTitle}
              </a>
            </Fragment>
          )
        })}
      </nav>
    </div>
  )
}

export function ProjectBottomNav({ previous, next, onBack }) {
  return (
    <nav className="case-bottom-nav" aria-label="Case study navigation">
      <a href="/#projects" onClick={onBack}>
        <ArrowLeft size={16} aria-hidden="true" /> Back to Projects
      </a>
      <div>
        {previous && (
          <a href={`/projects/${previous.slug}`} title={previous.fullTitle}>
            <ArrowLeft size={16} aria-hidden="true" /> {previous.shortTitle}
          </a>
        )}
        {next && (
          <a href={`/projects/${next.slug}`} title={next.fullTitle}>
            {next.shortTitle} <ArrowRight size={16} aria-hidden="true" />
          </a>
        )}
      </div>
    </nav>
  )
}
