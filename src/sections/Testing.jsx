import { Check, ChevronRight, CircleDot, Terminal } from 'lucide-react'
import Reveal from '../components/ui/Reveal'
import SectionIntro from '../components/ui/SectionIntro'

const workflow = ['Plan', 'Test', 'Document', 'Verify']
const practices = ['Functional Testing', 'UI/UX Testing', 'Manual Testing', 'Regression Testing', 'End-to-End Testing']

export default function Testing() {
  return <section id="testing" className="section testing-section"><div className="container">
    <SectionIntro number="04" label="QUALITY ASSURANCE" title={<>Testing & <em>Quality.</em></>} description="I approach development with a quality-focused mindset, considering functionality, usability, reliability, and maintainability." />
    <div className="testing-grid">
      <Reveal className="diagnostic-panel workflow-panel"><div className="panel-heading"><span>01 / TESTING WORKFLOW</span><CircleDot size={17} /></div><div className="workflow-list">{workflow.map((step, index) => <div key={step}><span>0{index + 1}</span><strong>{step}</strong><ChevronRight size={17} /></div>)}</div><p>From understanding a feature to confirming a fix.</p></Reveal>
      <Reveal delay={0.08} className="diagnostic-panel practices-panel"><div className="panel-heading"><span>02 / TESTING PRACTICES</span><span className="panel-square" /></div><ul>{practices.map(item => <li key={item}><Check size={14} />{item}</li>)}</ul><div className="practice-footer"><span>QUALITY IS A CONTINUOUS PROCESS</span><span>↗</span></div></Reveal>
      <Reveal delay={0.16} className="diagnostic-panel terminal-panel"><div className="terminal-head"><span><i /><i /><i /></span><span><Terminal size={14} /> qa-workflow.txt</span><span>— □ ×</span></div><div className="terminal-body"><p className="terminal-label">// ILLUSTRATIVE WORKFLOW — NOT LIVE TEST RESULTS</p><p><span>$</span> review feature requirements</p><p><span>›</span> define expected behavior</p><p><span>$</span> run manual checks</p><p><span>›</span> document observations</p><p><span>$</span> verify resolved issues</p><p className="terminal-cursor">_</p></div></Reveal>
    </div>
    <Reveal className="learning-strip"><span>TOOLS IN PRACTICE & LEARNING</span><div><span>Playwright</span><span>Vitest</span><span>Browser DevTools</span><span>Bug Documentation</span></div></Reveal>
  </div></section>
}
