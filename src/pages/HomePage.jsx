import { useEffect } from 'react'
import { ArrowUpRight, Code2, Gamepad2, Monitor, UserRound } from 'lucide-react'
import BlueprintHero from '../sections/BlueprintHero'
import ContactGrid from '../components/ui/ContactGrid'
import ExperienceEducation from '../sections/ExperienceEducation'
import { profile, projects, seminars } from '../data/content'
import { technologies } from '../data/technologyLibrary'

const featuredTools = ['React.js', 'JavaScript', 'Tailwind CSS', 'Unity', 'C#', 'MySQL', 'Flutter', 'Git']
const previewTools = featuredTools.map(name => technologies.find(item => item.name === name)).filter(Boolean)
const projectSlug = project => project.slug
const projectIcons = { siklab: Gamepad2, eams: Monitor, elsewhere: UserRound }

function BlueprintSection({ number, label, id, children }) {
  return <section className="ledger-section blueprint-section" id={id}><div className="ledger-label"><span>{number}</span><h2>{label}</h2></div><div className="ledger-content">{children}</div></section>
}

export default function HomePage() {
  useEffect(() => {
    document.title = `${profile.name} — Software Development & Quality Assurance`
    document.querySelector('meta[name="description"]')?.setAttribute('content', `${profile.name} — IT student building digital experiences through software development and quality-focused problem solving.`)
  }, [])
  return <><BlueprintHero/><div className="engineering-ledger blueprint-ledger container"><BlueprintSection number="01" label="About" id="about"><div className="ledger-prose"><p>My background includes web development, game development, and collaborative software projects. While most of my experience has been in frontend development, I'm gradually building my understanding of backend development, system integration, and software testing.</p><p>Beyond web development, I have an interest in the gaming industry, particularly in game development, game testing, and quality assurance.</p><p>I'm currently exploring different areas of software development through hands-on experience as I work toward identifying a career direction that aligns with my interests and strengths.</p></div></BlueprintSection><BlueprintSection number="02" label="Current Role" id="role"><ExperienceEducation kind="experience"/></BlueprintSection><BlueprintSection number="03" label="Education" id="education"><ExperienceEducation kind="education"/></BlueprintSection><BlueprintSection number="04" label="Projects" id="projects"><div className="ledger-projects">{projects.map((project, index) => { const Icon = projectIcons[project.id] || Code2; return <a href={`/projects/${projectSlug(project)}`} className="ledger-project" key={project.id}><span className="dossier-project-icon"><Icon size={20} aria-hidden="true"/></span><div><span className="project-number">{String(index + 1).padStart(2, '0')} / {project.category}</span><h3>{project.title}</h3><p>{project.description}</p><span className="project-classification">{project.status}{project.original.date ? ` · ${project.original.date}` : ''}</span></div><ArrowUpRight size={18} aria-hidden="true"/></a> })}</div></BlueprintSection><BlueprintSection number="05" label="Tools & Technologies" id="toolkit"><div className="ledger-stack-heading"><p>Tools and technologies used or explored through projects and coursework.</p><a href="/technologies">View All Technologies <ArrowUpRight size={15}/></a></div><div className="ledger-tool-preview">{previewTools.map(item => <div key={item.id}>{item.icon && <img src={item.icon} alt=""/>}<span>{item.name}</span></div>)}</div></BlueprintSection><BlueprintSection number="06" label="Seminars & Credentials" id="learning"><div className="ledger-seminars">{seminars.map(item => <div key={item.title}><strong>{item.title}</strong><span>{item.date}</span></div>)}</div></BlueprintSection><BlueprintSection number="07" label="Contact" id="contact"><ContactGrid/></BlueprintSection></div></>
}
