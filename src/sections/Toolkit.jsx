import { useState } from 'react'
import { Code2 } from 'lucide-react'
import { categoryFilters, technologies } from '../data/technologyLibrary'
import TechnologyFilters from '../components/technology/TechnologyFilters'
import './toolkit.css'

export default function Toolkit() {
  const [category, setCategory] = useState('All')
  const visible = category === 'All' ? technologies : technologies.filter(item => item.categories.some(name => categoryFilters[category].includes(name)))
  return <section className="section refine-section toolkit-section technology-library"><div className="container"><div className="refine-heading tech-heading"><span className="kicker">03 / TECHNOLOGY LIBRARY</span><h2>Tools & Technologies.</h2><p>Languages, frameworks, platforms, and tools I use, explore, and continue to learn.</p></div><TechnologyFilters category={category} onCategory={setCategory} resultCount={visible.length}/><div className="tech-icon-grid">{visible.map(item => <div className="tech-icon-item" key={item.id}>{item.icon ? <img src={item.icon} alt="" loading="lazy"/> : <Code2 size={25} aria-hidden="true"/>}<span>{item.name}</span></div>)}</div></div></section>
}
