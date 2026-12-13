import { ArrowUpRight, CodeXml } from 'lucide-react'
import ProjectPreview from '../components/ui/ProjectPreview'
import Reveal from '../components/ui/Reveal'
import SectionIntro from '../components/ui/SectionIntro'
import { additionalProjects, profile, projects } from '../data/content'
import { useState } from 'react'
import CaseStudyDialog from '../components/ui/CaseStudyDialog'

const filters = ['All', 'Web Applications', 'Game Development', 'Personal Website']
const allProjects = [...projects, ...additionalProjects]

function FeaturedProject({ project, index, onOpen }) {
  return <Reveal className={`featured-project ${index % 2 ? 'reverse' : ''}`}>
    <div className="featured-image">{project.image ? <img className="project-photo" src={project.image} alt={`${project.title} project artwork`} /> : <ProjectPreview kind={project.preview} />}<span className="image-index">0{index + 1} / FEATURED</span></div>
    <div className="featured-copy"><div className="project-kicker"><span>{project.category}</span><span>0{index + 1} / 0{projects.length}</span></div><h3>{project.title}<span>{project.subtitle}</span></h3><p className="project-status"><span className="status-dot" />{project.status}</p><p>{project.description}</p><div className="tag-list flex flex-wrap gap-1.5">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div><button type="button" className="project-open" onClick={() => onOpen(project)}>View Project Case Study <ArrowUpRight size={17} /></button></div>
  </Reveal>
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const [openProject, setOpenProject] = useState(null)
  const visible = allProjects.filter(project => filter === 'All' || project.category === filter)
  return <section id="projects" className="section projects-section"><div className="container">
    <SectionIntro number="03" label="PROJECTS" title={<>Built with <em>purpose.</em></>} description="A closer look at work shaped by curiosity, collaboration, and attention to how a system performs." />
    <div className="featured-list">{projects.filter(project => project.featured).map((project, index) => <FeaturedProject key={project.id} project={project} index={index} onOpen={setOpenProject} />)}</div>
    <div className="selected-heading"><div><div className="eyebrow"><span className="eyebrow-line" />PROJECT DIRECTORY</div><h2>Selected <em>Work.</em></h2></div><p>Browse by discipline.</p></div>
    <div className="filter-bar mt-10 mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects">{filters.map(item => <button key={item} className={item === filter ? 'selected' : ''} type="button" onClick={() => setFilter(item)} aria-pressed={item === filter}>{item}</button>)}</div>
    <div className="project-grid">{visible.map(project => <article className="directory-card" key={project.id}>{project.image ? <img className="project-photo directory-photo" src={project.image} alt={`${project.title} project artwork`} /> : <ProjectPreview kind={project.preview} compact />}<div className="directory-content"><div className="directory-meta"><span>{project.category}</span><span>{project.status}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list flex flex-wrap gap-1.5">{project.technologies.slice(0, 4).map(tech => <span key={tech}>{tech}</span>)}</div><button type="button" className="project-open" onClick={() => setOpenProject(project)}>Explore Project <ArrowUpRight size={16} /></button></div></article>)}{visible.length === 0 && <div className="empty-projects"><span className="mono">NO ENTRIES YET</span><p>More work in this category can be added as it becomes ready to share.</p></div>}{profile.github && <div className="directory-card github-card"><div className="github-card-top"><CodeXml size={28} strokeWidth={1.5} /><span>OPEN SOURCE / MORE WORK</span></div><div><h3>Explore the archive.</h3><p>Additional projects and experiments on GitHub.</p>{profile.github ? <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={17} /></a> : <span className="muted-link">GITHUB LINK TO BE ADDED <ArrowUpRight size={17} /></span>}</div></div>}</div>
  </div>{openProject && <CaseStudyDialog project={openProject} onClose={() => setOpenProject(null)} />}</section>
}
