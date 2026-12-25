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

export function ProjectBottomNav({ projects, activeSlug }) {
  const otherProjects = projects.filter(project => project.slug !== activeSlug)

  return (
    <nav className="case-bottom-nav" aria-label="Explore other projects">
      <span className="case-bottom-label">Explore Projects</span>
      <div className="case-bottom-links">
        {otherProjects.map(project => (
          <a href={`/projects/${project.slug}`} title={project.fullTitle} key={project.id}>
            {project.shortTitle} <ArrowRight size={15} aria-hidden="true" />
          </a>
        ))}
      </div>
    </nav>
  )
}
