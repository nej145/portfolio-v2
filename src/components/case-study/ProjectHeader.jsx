import { ArrowUpRight } from 'lucide-react'

export default function ProjectHeader({ project }) {
  const source = project.original
  const category = source.headerCategory || project.category
  const details = source.headerDetails || [
    ['Role', source.role],
    ['Status', project.status],
    ...(source.date ? [['Timeline', source.date]] : []),
  ]

  return (
    <header className="case-hero case-hero--split">
      <div className="case-split-columns">
        <div className="case-split-intro">
          <span className="case-classification">{category}</span>
          <h1>{project.title}</h1>
          {project.subtitle && <p className="case-full-title">{project.subtitle}</p>}
          <p className="case-summary">{source.caseSummary || project.description}</p>
          {project.link && (
            <a className="case-website" href={project.link} target="_blank" rel="noopener noreferrer">
              Visit project website <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
        <div className="case-split-details">
          <p className="case-details-heading">Project details</p>
          <dl className="case-details-list">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="case-split-footer">
        <div className="case-tags" aria-label="Technology stack">
          {project.technologies.map(tag => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </header>
  )
}
