import { useEffect, useState } from 'react'
import { ArrowUpRight, BookOpen, ChevronDown, ClipboardList, Code2, Compass, CornerUpLeft, FileText, Gamepad2, Layers, Monitor, PanelsTopLeft, RefreshCw, ScanSearch, UserRound } from 'lucide-react'
import BlueprintHero from '../sections/BlueprintHero'
import ContactGrid from '../components/ui/ContactGrid'
import ExperienceEducation from '../sections/ExperienceEducation'
import SkillsCompetencies from '../sections/SkillsCompetencies'
import { developmentFocus, howIBuild, profile, projects, seminars } from '../data/content'
import { technologies, technologyDescription } from '../data/technologyLibrary'
import { homeHashSection, scrollToHomeSection } from '../utils/homeNavigation'

const featuredTools = ['React.js', 'JavaScript', 'Tailwind CSS', 'Unity', 'C#', 'MySQL', 'Flutter', 'Git']
const previewTools = featuredTools.map(name => technologies.find(item => item.name === name)).filter(Boolean)
const projectSlug = project => project.slug
const projectIcons = { siklab: Gamepad2, eams: Monitor, elsewhere: UserRound }
const focusIcons = { 'panels-top-left': PanelsTopLeft, 'gamepad-2': Gamepad2, 'book-open': BookOpen, compass: Compass }
const workflowIcons = { 'clipboard-list': ClipboardList, layers: Layers, 'code-2': Code2, 'scan-search': ScanSearch, 'refresh-cw': RefreshCw, 'file-text': FileText }

function BlueprintSection({ label, id, children }) {
  return <section className="ledger-section blueprint-section" id={id}><div className="ledger-label"><h2>{label}</h2></div><div className="ledger-content">{children}</div></section>
}

function DevelopmentApproach() {
  const [expanded, setExpanded] = useState(false)

  return <div className="about-how-build">
    <h3 className="about-focus-heading">{howIBuild.title}</h3>
    <p className="how-build-description">{howIBuild.description}</p>
    <div className="how-build-workflow" id="development-workflow-details" aria-label="Iterative software development workflow">
      <div className="how-build-stages">{howIBuild.stages.map((stage, index) => {
        const StageIcon = workflowIcons[stage.icon] || Code2
        return <div className="how-build-stage" key={stage.id}>
          <div className="how-build-stage-head"><span className="how-build-stage-number" aria-label={`Step ${index + 1}`}>{index + 1}</span><div className="how-build-stage-title"><StageIcon className="how-build-icon" size={14} strokeWidth={1.75} aria-hidden="true"/><h4>{stage.title}</h4></div></div>
          <div className={`how-build-stage-details${expanded ? ' is-expanded' : ''}`} aria-hidden={!expanded}><div><p>{stage.description}</p></div></div>
        </div>
      })}</div>
      <div className={`how-build-feedback-details${expanded ? ' is-expanded' : ''}`} aria-hidden={!expanded}><div><p className="how-build-loop"><CornerUpLeft size={13} strokeWidth={1.7} aria-hidden="true"/><span>{howIBuild.iterationNote}</span></p></div></div>
    </div>
    <button type="button" className="experience-toggle how-build-toggle" aria-expanded={expanded} aria-controls="development-workflow-details" onClick={() => setExpanded(value => !value)}>{expanded ? 'Hide Workflow Details' : 'View Workflow Details'} <ChevronDown size={15} aria-hidden="true"/></button>
    <div className="how-build-tags">{howIBuild.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
  </div>
}

export default function HomePage() {
  useEffect(() => {
    document.title = `${profile.name} | Portfolio`
    document.querySelector('meta[name="description"]')?.setAttribute('content', profile.metaDescription)
  }, [])
  useEffect(() => {
    let frame = 0
    let nextFrame = 0
    const scrollHash = behavior => {
      const id = homeHashSection()
      if (!id) return
      cancelAnimationFrame(frame)
      cancelAnimationFrame(nextFrame)
      frame = requestAnimationFrame(() => {
        nextFrame = requestAnimationFrame(() => scrollToHomeSection(id, behavior))
      })
    }
    const onHashChange = () => scrollHash(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth')
    const onHistory = () => scrollHash('instant')
    const onPageShow = event => { if (!event.persisted) scrollHash('instant') }
    scrollHash('instant')
    window.addEventListener('hashchange', onHashChange)
    window.addEventListener('popstate', onHistory)
    window.addEventListener('pageshow', onPageShow)
    window.addEventListener('load', onHistory)
    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(nextFrame)
      window.removeEventListener('hashchange', onHashChange)
      window.removeEventListener('popstate', onHistory)
      window.removeEventListener('pageshow', onPageShow)
      window.removeEventListener('load', onHistory)
    }
  }, [])
  return <><BlueprintHero/><div className="engineering-ledger blueprint-ledger container"><BlueprintSection label="About" id="about"><div className="ledger-prose"><p>I'm a fourth-year Information Technology student at National University – Dasmariñas. My experience comes from academic projects, personal work, collaborative development, and my internship.</p><p>I learn through working on projects, asking questions, trying different approaches, and understanding how individual features come together into a functioning system.</p><p>I'm exploring different areas of software development while expanding my experience beyond frontend and game development.</p></div><DevelopmentApproach/><div className="about-focus"><h3 className="about-focus-heading">Development Focus</h3><div className="about-focus-grid">{developmentFocus.map(item => { const FocusIcon = focusIcons[item.icon] || Code2; return <div className="about-focus-item" key={item.id}><FocusIcon size={16} strokeWidth={1.7} aria-hidden="true"/><div><h4>{item.title}</h4><p>{item.description}</p></div></div> })}</div></div></BlueprintSection><BlueprintSection label="Experience" id="role"><ExperienceEducation kind="experience"/></BlueprintSection><BlueprintSection label="Education" id="education"><ExperienceEducation kind="education"/></BlueprintSection><BlueprintSection label="Projects" id="projects"><p className="ledger-section-intro">Selected academic, internship, and personal projects, highlighting my contributions and development experience.</p><div className="ledger-projects">{projects.map(project => { const Icon = projectIcons[project.id] || Code2; return <a href={`/projects/${projectSlug(project)}`} className="ledger-project" key={project.id}><span className="dossier-project-icon"><Icon size={20} aria-hidden="true"/></span><div><span className="project-number">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><span className="project-classification">{project.original.role} · {project.status}{project.original.date ? ` · ${project.original.date}` : ''}</span></div><ArrowUpRight size={18} aria-hidden="true"/></a> })}</div></BlueprintSection><BlueprintSection label="Tools & Technologies" id="toolkit"><div className="ledger-stack-heading"><p>{technologyDescription}</p><a href="/technologies">View All Technologies <ArrowUpRight size={15}/></a></div><div className="ledger-tool-preview">{previewTools.map(item => <div key={item.id}>{item.icon && <img src={item.icon} alt=""/>}<span>{item.name}</span></div>)}</div></BlueprintSection><BlueprintSection label="Skills & Competencies" id="skills"><SkillsCompetencies/></BlueprintSection><BlueprintSection label="Seminars" id="learning"><p className="ledger-section-intro">Seminars and learning opportunities I've participated in during my studies.</p><div className="ledger-seminars">{seminars.map(item => <div key={item.title}><strong>{item.title}</strong><span>{item.date}</span></div>)}</div></BlueprintSection><BlueprintSection label="Contact" id="contact"><ContactGrid/></BlueprintSection></div></>
}
