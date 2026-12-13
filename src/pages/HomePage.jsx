import { ArrowUpRight, Code2, Gamepad2, Monitor, UserRound } from 'lucide-react'
import BlueprintHero from '../sections/BlueprintHero'
import ContactGrid from '../components/ui/ContactGrid'
import ExperienceEducation from '../sections/ExperienceEducation'
import { projects, seminars } from '../data/content'
import { technologies } from '../data/technologyLibrary'

const featuredTools = ['React.js', 'JavaScript', 'Tailwind CSS', 'Unity', 'C#', 'MySQL', 'Flutter', 'Git']
const previewTools = featuredTools.map(name => technologies.find(item => item.name === name)).filter(Boolean)
const projectSlug = project => project.id === 'bellevue' ? 'chronovue' : project.id
const projectIcons = { siklab: Gamepad2, bellevue: Monitor, elsewhere: UserRound }

function BlueprintSection({ number, label, id, children }) {
  return <section className="ledger-section blueprint-section" id={id}><div className="ledger-label"><span>{number}</span><h2>{label}</h2></div><div className="ledger-content">{children}</div></section>
}

export default function HomePage() {
  return <><BlueprintHero/><div className="engineering-ledger blueprint-ledger container"><BlueprintSection number="01" label="Current Role" id="role"><ExperienceEducation kind="experience"/></BlueprintSection><BlueprintSection number="02" label="Education" id="education"><ExperienceEducation kind="education"/></BlueprintSection><BlueprintSection number="03" label="About" id="about"><div className="ledger-prose"><p>I’m a fourth-year Bachelor of Science in Information Technology student specializing in Mobile and Web Applications at National University – Dasmariñas.</p><p>My experience includes game development, web development, and collaborative software projects. I’m currently gaining practical experience as an MIS Programmer Intern at The Bellevue Manila.</p><p>I’m interested in understanding how software systems work and improving my skills through hands-on development.</p></div></BlueprintSection><BlueprintSection number="04" label="Projects" id="projects"><div className="ledger-projects">{projects.map((project, index) => { const Icon = projectIcons[project.id] || Code2; return <a href={`/projects/${projectSlug(project)}`} className="ledger-project" key={project.id}><span className="dossier-project-icon"><Icon size={20} aria-hidden="true"/></span><div><span className="project-number">{String(index + 1).padStart(2, '0')} / {project.category}</span><h3>{project.title}</h3><p>{project.description}</p><span className="project-classification">{project.status}{project.original.date ? ` · ${project.original.date}` : ''}</span></div><ArrowUpRight size={18} aria-hidden="true"/></a> })}</div></BlueprintSection><BlueprintSection number="05" label="Tools & Technologies" id="toolkit"><div className="ledger-stack-heading"><p>Tools and technologies used or explored through projects and coursework.</p><a href="/technologies">View All Technologies <ArrowUpRight size={15}/></a></div><div className="ledger-tool-preview">{previewTools.map(item => <div key={item.id}>{item.icon && <img src={item.icon} alt=""/>}<span>{item.name}</span></div>)}</div></BlueprintSection><BlueprintSection number="06" label="Seminars & Credentials" id="learning"><div className="ledger-seminars">{seminars.map(item => <div key={item.title}><strong>{item.title}</strong><span>{item.date}</span></div>)}</div></BlueprintSection><BlueprintSection number="07" label="Contact" id="contact"><ContactGrid/></BlueprintSection></div></>
}
