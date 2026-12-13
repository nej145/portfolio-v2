import { categoryFilters } from '../../data/technologyLibrary'

export default function TechnologyFilters({ category, onCategory, resultCount }) {
  return <div className="tech-simple-filters"><div className="tech-category-tabs" role="group" aria-label="Filter technologies by category">{Object.keys(categoryFilters).map(name => <button type="button" key={name} aria-pressed={category === name} onClick={() => onCategory(name)}>{name}</button>)}</div><span className="tech-simple-count" role="status">{resultCount} {resultCount === 1 ? 'technology' : 'technologies'}</span></div>
}
