import { useEffect, useState } from 'react'
import { Code2, Folder, GitBranch, Layers3 } from 'lucide-react'
import { categoryFilters, technologies } from '../../data/technologyLibrary'

const names = Object.keys(categoryFilters)
const matches = (item, category) => category === 'All' || item.categories.some(name => categoryFilters[category].includes(name))

export default function StackExplorer() {
  const [category, setCategory] = useState('All')
  const [page, setPage] = useState(1)
  const [mobile, setMobile] = useState(() => window.matchMedia('(max-width: 700px)').matches)
  const [short, setShort] = useState(() => window.matchMedia('(max-height: 600px)').matches)
  useEffect(() => {
    const media = window.matchMedia('(max-width: 700px)')
    const height = window.matchMedia('(max-height: 600px)')
    const update = () => { setMobile(media.matches); setShort(height.matches) }
    media.addEventListener('change', update)
    height.addEventListener('change', update)
    return () => { media.removeEventListener('change', update); height.removeEventListener('change', update) }
  }, [])
  const visible = technologies.filter(item => matches(item, category))
  const pageSize = mobile ? (short ? 4 : 6) : 15
  const pages = Math.max(1, Math.ceil(visible.length / pageSize))
  const currentPage = Math.min(page, pages)
  const shown = visible.slice((currentPage - 1) * pageSize, currentPage * pageSize)
  const select = value => { setCategory(value); setPage(1) }
  return <div className="stack-explorer"><div className="stack-explorer-body"><nav className="stack-sidebar" aria-label="Technology categories"><h2>Explorer</h2><div className="stack-category-list">{names.map(name => <button type="button" key={name} aria-pressed={category === name} onClick={() => select(name)}>{name === 'All' ? <Layers3 size={15} aria-hidden="true"/> : <Folder size={15} aria-hidden="true"/>}<span>{name === 'All' ? 'All Technologies' : name}</span><small>{technologies.filter(item => matches(item, name)).length}</small></button>)}</div></nav><div className="stack-workspace"><div className="stack-workspace-heading"><span>stack.json / {category === 'All' ? 'All Technologies' : category}</span><h2>{category === 'All' ? 'All Technologies' : category}</h2></div><div className="stack-grid">{shown.map(item => <div className="stack-tile" key={item.id}>{item.icon ? <img className={['GitHub','Unity','Vercel','ChatGPT','Google Drive'].includes(item.name) ? 'stack-dark-logo' : ''} src={item.icon} alt="" loading="lazy"/> : <Code2 size={26} aria-hidden="true"/>}<span>{item.name}</span></div>)}</div><div className="stack-pagination"><span>{visible.length} {visible.length === 1 ? 'technology' : 'technologies'}</span>{pages > 1 && <div><button type="button" disabled={currentPage === 1} onClick={() => setPage(value => value - 1)} aria-label="Previous technologies page">Previous</button><span>{currentPage} / {pages}</span><button type="button" disabled={currentPage === pages} onClick={() => setPage(value => value + 1)} aria-label="Next technologies page">Next</button></div>}</div></div></div><div className="stack-status"><span><GitBranch size={13} aria-hidden="true"/> main</span><span>{visible.length} technologies · {names.length - 1} categories</span></div></div>
}
