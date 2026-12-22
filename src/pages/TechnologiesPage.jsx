import { useEffect } from 'react'
import { ArrowLeft, Braces, CodeXml, ScanQrCode } from 'lucide-react'
import { profile } from '../data/content'
import { categories, technologies } from '../data/technologyLibrary'

const fallbackIcons = { jsqr: ScanQrCode, jsx: CodeXml, proptypes: Braces }
const groups = categories.map(category => ({ category, items: technologies.filter(item => item.categories?.includes(category)) }))
const technologyCount = new Set(technologies.map(item => item.id)).size

function TechnologyItem({ item }) {
  const Fallback = fallbackIcons[item.id] || CodeXml
  return <div className="directory-item">{item.icon ? <img src={item.icon} alt="" loading="lazy"/> : <Fallback className="directory-item-fallback" size={26} strokeWidth={1.6} aria-hidden="true"/>}<span>{item.name}</span></div>
}

function backToPortfolio(event) {
  try {
    if (document.referrer && new URL(document.referrer).origin === window.location.origin && new URL(document.referrer).pathname === '/') {
      event.preventDefault()
      window.history.back()
    }
  } catch { /* Direct visits use the homepage technology anchor. */ }
}

export default function TechnologiesPage() {
  useEffect(() => {
    document.title = `${profile.name} | Portfolio`
    document.querySelector('meta[name="description"]')?.setAttribute('content', "The languages, frameworks, and tools I've worked with throughout my projects.")
  }, [])
  return <div className="blueprint-directory container"><a className="directory-back" href="/#toolkit" onClick={backToPortfolio}><ArrowLeft size={16} aria-hidden="true"/> Back to portfolio</a><header className="directory-header"><h1>Tools &amp; Technologies</h1><p>The languages, frameworks, and tools I&apos;ve worked with throughout my projects.</p><span className="directory-count">{technologyCount} technologies · {categories.length} categories</span></header><div className="directory-groups">{groups.map(({ category, items }) => <section className="directory-group" key={category}><div className="directory-group-heading"><h2>{category}</h2><small>{items.length} {items.length === 1 ? 'technology' : 'technologies'}</small></div><div className="directory-grid">{items.map(item => <TechnologyItem key={item.id} item={item}/>)}</div></section>)}</div></div>
}
