import CubeMark from '../components/ui/CubeMark'
import Reveal from '../components/ui/Reveal'
import SectionIntro from '../components/ui/SectionIntro'
import { journey, seminars } from '../data/content'

export default function Journey() {
  return <section className="section journey-section" id="journey"><div className="container"><SectionIntro number="05" label="EXPERIENCE" title={<>My <em>Journey.</em></>} description="A growing path through study, making, testing, and learning." /><div className="journey-layout"><div className="timeline">{journey.map((item, index) => <Reveal className="timeline-item" key={item.title} delay={index * 0.06}><div className="timeline-node" /><span className="timeline-label">{item.label}</span><h3>{item.title}</h3><p>{item.detail}</p>{item.details && <details className="journey-details"><summary>View details</summary><ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul></details>}{item.projectId && <a className="text-link" href={`#projects`}>View related project ↗</a>}</Reveal>)}</div><div className="journey-art"><div className="journey-orbit" /><CubeMark /><span className="mono">EVOLVING SYSTEM / 2026</span></div></div><div className="seminars"><div className="eyebrow"><span className="eyebrow-line" />SEMINARS & EVENTS</div><h3>Learning beyond the classroom.</h3><div className="seminar-list">{seminars.map((item,index) => <div key={item.title}><span>0{index+1}</span><strong>{item.title}</strong><small>{item.date}</small></div>)}</div></div></div></section>
}
