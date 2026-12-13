import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'

export default function CaseStudyDialog({ project, onClose }) {
  const dialogRef = useRef(null)
  const item = project.original
  useEffect(() => {
    const dialog = dialogRef.current
    dialog.showModal()
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { dialog.close(); document.body.style.overflow = oldOverflow }
  }, [])
  const close = () => { dialogRef.current.close(); onClose() }
  return <dialog ref={dialogRef} className="v2-case-dialog" onCancel={event => { event.preventDefault(); close() }} onClick={event => { if (event.target === dialogRef.current) close() }} aria-labelledby="v2-case-title">
    <div className="v2-case-top"><span>PROJECT FILE / {project.id.toUpperCase()}</span><button type="button" onClick={close} aria-label="Close case study"><X size={20} /></button></div>
    <div className="v2-case-scroll"><div className="v2-case-header"><p>{item.category} · {item.status}{item.date ? ` · ${item.date}` : ''}</p><h2 id="v2-case-title">{item.title || item.name}</h2>{item.role && <strong>{item.role}</strong>}<p>{item.summary}</p>{item.url && <a className="text-link" href={item.url} target="_blank" rel="noreferrer">Visit website <ArrowUpRight size={16} /></a>}</div>
    {item.caseStudy && <nav className="v2-case-toc" aria-label="Case study sections">{item.caseStudy.map((section,index) => <a key={section.id} href={`#case-${section.id}`}>{String(index+1).padStart(2, '0')} / {section.title}</a>)}</nav>}{item.poster && <div className="v2-case-media"><img className="v2-case-poster" src={item.poster} alt={`${item.name} project poster`} />{item.id === 'siklab' && <img className="v2-case-landscape" src="/images/siklab-game.png" alt="SIKLAB game artwork showing a Philippine landscape" />}</div>}
    {item.background && <section><h3>Project Background</h3>{item.background.map(p => <p key={p}>{p}</p>)}</section>}
    {item.showcase && <><section><h3>My Contributions</h3>{item.showcase.contributions.map(([title, detail]) => <div className="v2-case-detail" key={title}><h4>{title}</h4><p>{detail}</p></div>)}</section><section><h3>Development Status</h3><p>{item.showcase.developmentStatus}</p><p>Internal company project · Not publicly available</p></section></>}
    {item.caseStudy?.map((section, index) => <section key={section.id} id={`case-${section.id}`}><span className="v2-case-number">{String(index + 1).padStart(2, '0')}</span><h3>{section.title}</h3>{section.heading && <h4>{section.heading}</h4>}{section.textKeys?.map(key => <p key={key}>{item[key]}</p>)}{section.paragraphs?.map(p => <p key={p}>{p}</p>)}{section.items && item[section.items]?.map(([, title, description]) => <div className="v2-case-detail" key={title}><h4>{title}</h4>{(Array.isArray(description) ? description : [description]).map(p => <p key={p}>{p}</p>)}</div>)}{section.mindset && <blockquote><strong>{section.mindset.quote}</strong><span>{section.mindset.caption}</span>{section.mindset.paragraphs.map(p => <p key={p}>{p}</p>)}</blockquote>}{section.reflectionParagraphs?.map(p => <p key={p}>{p}</p>)}</section>)}
    </div>
  </dialog>
}
