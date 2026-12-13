import { ArrowUpRight } from 'lucide-react'
import CubeMark from '../components/ui/CubeMark'
import Reveal from '../components/ui/Reveal'
import SectionIntro from '../components/ui/SectionIntro'
import { skills } from '../data/content'
import { toolGroups } from '../data/v1Tools'

export default function About() {
  return <section id="about" className="section about-section"><div className="container">
    <div className="about-layout">
      <div><SectionIntro number="02" label="ABOUT" title={<>A developer who <em>builds, tests,</em> and solves.</>} /><Reveal className="about-body"><p>I’m Jennifer, a fourth-year BS Information Technology student specializing in Mobile and Web Applications at <strong>National University – Dasmariñas.</strong></p><p>My experience includes game development, web development, and collaborative software projects. I’m currently gaining practical experience as an MIS Programmer Intern at The Bellevue Manila.</p><p>I’m exploring web application development, backend and system fundamentals, software quality testing, and AI-assisted development through hands-on learning.</p><a className="text-link" href="#contact">Let’s connect <ArrowUpRight size={16} /></a></Reveal></div>
      <div className="about-art"><div className="about-art-grid" /><CubeMark /><span className="mono about-art-label">FORM / FUNCTION / DETAIL</span><span className="mono about-art-index">02 — 06</span></div>
    </div>
    <div className="toolkit-heading"><div className="eyebrow"><span className="eyebrow-line" />TECHNICAL TOOLKIT</div><p>Technologies and practices I work with and continue to learn.</p></div>
    <div className="skills-grid">{skills.map((skill, index) => <Reveal key={skill.title} delay={index * 0.06} className="skill-card"><div className="skill-card-head"><span>[{skill.number}]</span><span className="skill-symbol">✳</span></div><h3>{skill.title}</h3><ul>{skill.items.map(item => <li key={item}>{item}</li>)}</ul></Reveal>)}</div><div className="tool-catalog-v2"><div className="eyebrow"><span className="eyebrow-line" />TOOLS & TECHNOLOGIES</div><h3>How I use these tools.</h3><div className="tool-catalog-grid">{toolGroups.map(group => <details key={group.id}><summary>{group.filter}<span>{group.tools.length} TOOLS</span></summary><p>{group.description}</p><ul>{group.tools.map(([name, description]) => <li key={name}><strong>{name}</strong><p>{description}</p></li>)}</ul></details>)}</div></div>
  </div></section>
}
