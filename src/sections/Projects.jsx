import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import Reveal from '../components/ui/Reveal'
import { projects } from '../data/content'

const filters = ['All', 'Educational Game Development', 'Web Applications · Internal Business Systems', 'Personal Website']
function ProjectCard({ project }) { return <Reveal className="work-card"><div className="work-media">{project.image ? <img className="work-image" src={project.image} alt={`${project.title} project artwork`} loading="lazy"/> : <div className="work-placeholder"><span>{project.shortTitle || project.title}</span><small>{project.category}</small></div>}</div><div className="work-copy"><div className="work-top"><span className="kicker">{project.category}</span><span className="status-pill">{project.status}</span></div><h3>{project.title}</h3>{project.subtitle && <p className="work-subtitle">{project.subtitle}</p>}<p>{project.description}</p><p className="work-role">{project.original.role}</p><div className="work-tags">{project.technologies.map(tag => <span key={tag}>{tag}</span>)}</div><div className="work-actions"><a className="inline-link" href={`/projects/${project.slug}`}>Project details <ArrowUpRight size={16}/></a>{project.link && <a className="inline-link secondary" href={project.link} target="_blank" rel="noreferrer">Visit website <ArrowUpRight size={16}/></a>}</div></div></Reveal> }
export default function Projects() {
  const [filter,setFilter]=useState('All')
  const visible=projects.filter(project=>filter==='All'||project.category===filter)
  return <section id="projects" className="section refine-section work-section"><div className="container"><div className="refine-heading"><span className="kicker">02 / SELECTED WORK</span><h2>Featured projects</h2><p>A collection of projects I&apos;ve worked on throughout university, my internship, and in my own time.</p></div><div className="work-directory-head"><h3>Projects</h3><div className="work-filters" role="group" aria-label="Filter projects">{filters.map(item=><button type="button" key={item} onClick={()=>setFilter(item)} aria-pressed={filter===item}>{item}</button>)}</div></div><div className="work-grid">{visible.map(project=><ProjectCard key={project.id} project={project}/>)}</div></div></section>
}
