import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { profile, projects } from '../data/content'
import '../styles/case-editorial.css'

const slugFor = project => project.slug
const normalizeSlug = slug => slug === 'employee-attendance-monitoring-system' ? 'eams' : slug

function sectionsFor(source) {
  if (source.caseStudy) return source.caseStudy
  if (source.showcase) return [
    { id: 'overview', title: 'Project Overview', paragraphs: [source.summary] },
    { id: 'contributions', title: 'My Role & Contributions', contributions: source.showcase.contributions },
    { id: 'status', title: 'Current Progress', paragraphs: [source.showcase.developmentStatus] },
  ]
  return [
    { id: 'overview', title: 'Project Overview', paragraphs: [source.summary, source.background?.[0]].filter(Boolean) },
    { id: 'development', title: 'Development & Direction', paragraphs: source.background?.slice(1) || [] },
  ]
}

function CaseSection({ section, source, index, isLast }) {
  const items = section.items && source[section.items]
  const contributions = section.contributions?.map(([title, description]) => ({ title, description })) || items?.map(([icon, title, description]) => ({ icon, title, description }))
  return <section className="case-section" id={section.id} aria-labelledby={`${section.id}-heading`}><span className="case-section-number">{String(index + 1).padStart(2, '0')}</span><h2 id={`${section.id}-heading`}>{section.title}</h2>{section.heading && <h3 className="case-section-subheading">{section.heading}</h3>}{section.textKeys?.flatMap(key => Array.isArray(source[key]) ? source[key] : [source[key]]).filter(Boolean).map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}{section.paragraphs?.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}{contributions && <ul className="case-detail-grid" data-layout={section.layout || 'grid'}>{contributions.map(({ icon, title, description }) => <li key={title}><h3>{icon && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><use href={`/project-icons.svg#${icon}`}/></svg>}{title}</h3><div>{(Array.isArray(description) ? description : [description]).map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}</div></li>)}</ul>}{section.mindset && <div className="case-mindset"><figure><blockquote>{section.mindset.quote}</blockquote><figcaption>{section.mindset.caption}</figcaption></figure>{section.mindset.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}</div>}{section.reflectionParagraphs && <div className="case-reflection">{section.reflectionParagraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}</div>}{isLast && source.confidentialityNote && <p className="case-confidentiality">{source.confidentialityNote}</p>}</section>
}

function TableOfContents({ sections, active, mobile = false }) {
  return <nav aria-label="Case study sections" className={mobile ? 'case-mobile-links' : 'case-sidebar'}>{!mobile && <strong>On this page</strong>}{sections.map((section, index) => <a key={section.id} href={`#${section.id}`} aria-current={active === section.id ? 'location' : undefined}><span>{String(index + 1).padStart(2, '0')}</span>{section.title}</a>)}</nav>
}

function backToProjects(event) {
  try {
    if (document.referrer && new URL(document.referrer).origin === window.location.origin && new URL(document.referrer).pathname === '/') {
      event.preventDefault()
      window.history.back()
    }
  } catch { /* Direct links use the homepage projects anchor. */ }
}

export default function CaseStudyPage({ slug }) {
  const [active, setActive] = useState('')
  const resolvedSlug = normalizeSlug(slug)
  const index = projects.findIndex(item => slugFor(item) === resolvedSlug)
  const project = projects[index]
  const sections = useMemo(() => project ? sectionsFor(project.original) : [], [project])
  useEffect(() => {
    if (project && slug !== resolvedSlug) window.history.replaceState(null, '', `/projects/${resolvedSlug}`)
    document.title = project ? `${project.title} — ${profile.name}` : `Project Not Found — ${profile.name}`
    if (project) document.querySelector('meta[name="description"]')?.setAttribute('content', project.description)
  }, [project, resolvedSlug, slug])
  useEffect(() => {
    if (!sections.length) return
    const update = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 3) { setActive(sections.at(-1).id); return }
      const current = sections.filter(section => document.getElementById(section.id)?.getBoundingClientRect().top <= 180).at(-1)
      setActive(current?.id || sections[0].id)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [sections])
  if (!project) return <div className="container route-empty"><h1>Project not found.</h1><a href="/#projects" className="inline-link"><ArrowLeft size={16}/> Back to portfolio</a></div>
  const source = project.original
  const previous = projects[index - 1]
  const next = projects[index + 1]
  return <article className="case-page editorial-case"><div className="container case-container"><a className="case-back" href="/#projects" onClick={backToProjects}><ArrowLeft size={16}/> Back to Projects</a><header className="case-hero"><span className="case-classification">{project.category}</span><h1>{project.title}</h1>{project.subtitle && <p className="case-full-title">{project.subtitle}</p>}<p className="case-summary">{project.description}</p><dl className="case-facts"><div><dt>Role</dt><dd>{source.role}</dd></div><div><dt>Status</dt><dd>{project.status}</dd></div>{source.date && <div><dt>Timeline</dt><dd>{source.date}</dd></div>}</dl><div className="case-tags" aria-label="Technology stack">{project.technologies.map(tag => <span key={tag}>{tag}</span>)}</div>{project.link && <a className="case-website" href={project.link} target="_blank" rel="noopener noreferrer">Visit website <ArrowUpRight size={15}/></a>}</header><div className="case-layout"><TableOfContents sections={sections} active={active}/><div className="case-article"><details className="case-mobile-toc"><summary>On this page</summary><TableOfContents sections={sections} active={active} mobile/></details>{sections.map((section, sectionIndex) => <CaseSection key={section.id} index={sectionIndex} isLast={sectionIndex === sections.length - 1} section={section} source={source}/>)}</div></div><nav className="case-bottom-nav" aria-label="Case study navigation"><a href="/#projects" onClick={backToProjects}><ArrowLeft size={16}/> Back to Projects</a><div>{previous && <a href={`/projects/${slugFor(previous)}`} title={previous.fullTitle}><ArrowLeft size={16}/> {previous.shortTitle}</a>}{next && <a href={`/projects/${slugFor(next)}`} title={next.fullTitle}>{next.shortTitle} <ArrowRight size={16}/></a>}</div></nav></div></article>
}
