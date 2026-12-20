import { useEffect } from 'react'
import { ArrowUpRight, Code2, Gamepad2, Monitor, UserRound } from 'lucide-react'
import BlueprintHero from '../sections/BlueprintHero'
import ContactGrid from '../components/ui/ContactGrid'
import ExperienceEducation from '../sections/ExperienceEducation'
import SkillsCompetencies from '../sections/SkillsCompetencies'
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
    document.querySelector('meta[name="description"]')?.setAttribute('content', `${profile.name} — ${profile.intro}`)
  }, [])
  return <><BlueprintHero/><div className="engineering-ledger blueprint-ledger container"><BlueprintSection number="01" label="About" id="about"><div className="ledger-prose"><p>Most of my experience comes from university projects, personal projects, and my current internship. I've worked on websites, web applications, and game development, both independently and as part of a team.</p><p>My experience is mainly in frontend development, but I'm also learning more about backend development, system integration, and software testing.</p><p>I'm interested in the gaming industry, especially game development, game testing, and quality assurance. I'm still exploring these areas as I figure out which career path I want to pursue.</p></div></BlueprintSection><BlueprintSection number="02" label="Current Role" id="role"><ExperienceEducation kind="experience"/></BlueprintSection><BlueprintSection number="03" label="Education" id="education"><ExperienceEducation kind="education"/></BlueprintSection><BlueprintSection number="04" label="Projects" id="projects"><p className="ledger-section-intro">A collection of projects I've worked on throughout university, my internship, and in my own time.</p><div className="ledger-projects">{projects.map((project, index) => { const Icon = projectIcons[project.id] || Code2; return <a href={`/projects/${projectSlug(project)}`} className="ledger-project" key={project.id}><span className="dossier-project-icon"><Icon size={20} aria-hidden="true"/></span><div><span className="project-number">{String(index + 1).padStart(2, '0')} / {project.category}</span><h3>{project.title}</h3><p>{project.description}</p><span className="project-classification">{project.status}{project.original.date ? ` · ${project.original.date}` : ''}</span></div><ArrowUpRight size={18} aria-hidden="true"/></a> })}</div></BlueprintSection><BlueprintSection number="05" label="Tools & Technologies" id="toolkit"><div className="ledger-stack-heading"><p>The languages, frameworks, and tools I've worked with throughout my projects.</p><a href="/technologies">View All Technologies <ArrowUpRight size={15}/></a></div><div className="ledger-tool-preview">{previewTools.map(item => <div key={item.id}>{item.icon && <img src={item.icon} alt=""/>}<span>{item.name}</span></div>)}</div></BlueprintSection><BlueprintSection number="06" label="Skills & Competencies" id="skills"><SkillsCompetencies/></BlueprintSection><BlueprintSection number="07" label="Seminars" id="learning"><p className="ledger-section-intro">Seminars and learning opportunities I've participated in during my studies.</p><div className="ledger-seminars">{seminars.map(item => <div key={item.title}><strong>{item.title}</strong><span>{item.date}</span></div>)}</div></BlueprintSection><BlueprintSection number="08" label="Contact" id="contact"><ContactGrid/></BlueprintSection></div></>
}
