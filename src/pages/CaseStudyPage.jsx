import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import ProjectHeader from '../components/case-study/ProjectHeader'
import { ProjectBottomNav, ProjectTopNav } from '../components/case-study/ProjectNavigation'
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

function CaseSection({ section, source, isLast }) {
  const items = section.items && source[section.items]
  const contributions = section.contributions?.map(([title, description]) => ({ title, description })) || items?.map(([icon, title, description]) => ({ icon, title, description }))
  return <section className="case-section" id={section.id} aria-labelledby={`${section.id}-heading`}>
    <h2 id={`${section.id}-heading`}>{section.title}</h2>
    {section.heading && <h3 className="case-section-subheading">{section.heading}</h3>}
    {section.textKeys?.flatMap(key => Array.isArray(source[key]) ? source[key] : [source[key]]).filter(Boolean).map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
    {section.paragraphs?.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
    {section.bullets && <ul className="case-bullets">{section.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>}
    {section.afterParagraphs?.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}
    {contributions && <div className="case-detail-grid" data-layout={section.layout || 'grid'}>{contributions.map(({ icon, title, description }) => <div className="case-detail-item" key={title}><h3>{icon && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><use href={`/project-icons.svg#${icon}`}/></svg>}{title}</h3><div>{(Array.isArray(description) ? description : [description]).map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}</div></div>)}</div>}
    {section.subsections && <div className="case-process">{section.subsections.map(([title, description]) => <section key={title}><h3>{title}</h3><p>{description}</p></section>)}</div>}
    {section.mindset && <div className="case-mindset"><figure><blockquote>{section.mindset.quote}</blockquote><figcaption>{section.mindset.caption}</figcaption></figure>{section.mindset.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}</div>}
    {section.reflectionParagraphs && <div className="case-reflection">{section.reflectionParagraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}</div>}
    {isLast && source.confidentialityNote && <p className="case-confidentiality">{source.confidentialityNote}</p>}
  </section>
}

function ProjectShowcaseIntro({ text }) {
  return <div className="case-showcase-intro"><strong>About this showcase</strong><p>{text}</p></div>
}

function TableOfContents({ sections, active, intro, mobile = false }) {
  return <nav aria-label="Project sections" className={mobile ? 'case-mobile-links' : 'case-sidebar'}>{!mobile && <><ProjectShowcaseIntro text={intro}/><strong>On this page</strong></>}{sections.map(section => <a key={section.id} href={`#${section.id}`} aria-current={active === section.id ? 'location' : undefined}>{section.title}</a>)}</nav>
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
    if (!window.location.hash) window.scrollTo(0, 0)
    document.title = project ? `${project.shortTitle || project.title} — ${profile.name} | ${profile.title}` : `${profile.name} | ${profile.title}`
    if (project) document.querySelector('meta[name="description"]')?.setAttribute('content', project.original.caseSummary || project.description)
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
  return <article className="case-page editorial-case"><div className="container case-container"><ProjectTopNav projects={projects} activeSlug={resolvedSlug} onBack={backToProjects}/><ProjectHeader project={project}/><div className="case-layout"><TableOfContents sections={sections} active={active} intro={source.showcaseIntro}/><div className="case-article"><div className="case-mobile-showcase"><ProjectShowcaseIntro text={source.showcaseIntro}/></div><details className="case-mobile-toc"><summary>On this page</summary><TableOfContents sections={sections} active={active} mobile/></details>{sections.map((section, sectionIndex) => <CaseSection key={section.id} isLast={sectionIndex === sections.length - 1} section={section} source={source}/>)}</div></div><ProjectBottomNav projects={projects} activeSlug={resolvedSlug}/></div></article>
}
