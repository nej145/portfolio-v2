import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import MacWindow from '../components/ui/MacWindow'
import { profile } from '../data/content'
import { technologyDescription, technologyGroups, technologies } from '../data/technologyLibrary'
import '../styles/technology-directory.css'

const technologyCount = new Set(technologies.map(item => item.id)).size

function backToPortfolio(event) {
  try {
    if (document.referrer && new URL(document.referrer).origin === window.location.origin && new URL(document.referrer).pathname === '/') {
      event.preventDefault()
      window.history.back()
    }
  } catch { /* Direct visits use the homepage technology anchor. */ }
}

function TechnologyDetail({ item, onClose }) {
  return <MacWindow title={item.name} size="technology" onClose={onClose}>
    <div className="tech-directory-detail">
      <div className="tech-directory-detail-heading"><img src={item.icon} alt=""/><h2>{item.name}</h2></div>
      <p>{item.description}</p>
      {item.projects.length > 0 && <div className="tech-directory-detail-links"><h3>Related projects</h3>{item.projects.map(project => <a href={project.href} key={project.href}>{project.name} <ArrowUpRight size={14} aria-hidden="true"/></a>)}</div>}
      {item.docs && <a className="tech-directory-docs" href={item.docs} target="_blank" rel="noopener noreferrer">Documentation <ArrowUpRight size={14} aria-hidden="true"/></a>}
    </div>
  </MacWindow>
}

export default function TechnologiesPage() {
  const [selected, setSelected] = useState(null)
  useEffect(() => {
    document.title = `Tools & Technologies — ${profile.name} | ${profile.title}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', technologyDescription)
  }, [])

  return <div className="blueprint-directory tech-directory container">
    <a className="directory-back" href="/#toolkit" onClick={backToPortfolio}><ArrowLeft size={16} aria-hidden="true"/> Back to portfolio</a>
    <header className="directory-header"><h1>Tools &amp; Technologies</h1><p>{technologyDescription}</p><span className="directory-count">{technologyCount} technologies and tools</span></header>
    <div className="tech-directory-groups">{technologyGroups.map(group => <section className="tech-experience" key={group.id} aria-labelledby={`${group.id}-heading`}>
      <div className="tech-experience-content"><div className="tech-experience-heading"><h2 id={`${group.id}-heading`}>{group.title}</h2><p>{group.description}</p></div>
        {group.sections.map(section => <div className="tech-subcategory" key={section.title}><h3>{section.title}</h3><div className="tech-directory-items">{section.items.map(item => <button className="tech-directory-item" key={item.id} type="button" onClick={() => setSelected(item)} aria-label={`View ${item.name} details`}><img src={item.icon} alt="" loading="lazy"/><span>{item.name}</span></button>)}</div></div>)}
      </div>
    </section>)}</div>
    {selected && <TechnologyDetail item={selected} onClose={() => setSelected(null)}/>}
  </div>
}
