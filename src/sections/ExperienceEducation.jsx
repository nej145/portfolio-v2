import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import '../styles/experience.css'

const records = [
  {
    id: 'bellevue', dates: 'December 2026 – Present', kind: 'Experience', ongoing: true,
    title: 'MIS Programming Intern', organization: 'The Bellevue Manila', field: 'Management Information Systems',
    description: 'Developing an internal QR-based attendance monitoring prototype while contributing to requirements analysis, technical documentation, and integration planning.',
    detailLabel: 'Responsibilities', project: { label: 'Project highlight', name: 'Employee Attendance Monitoring System (EAMS)', support: 'View project details and technical contributions', href: '/projects/eams' },
    details: [
      { icon: 'panels-top-left', title: 'Frontend Development', description: 'Developing responsive interfaces and role-based workspaces.' },
      { icon: 'scan-qr-code', title: 'Application Prototyping', description: 'Implementing QR-based attendance and monitoring workflows.' },
      { icon: 'clipboard-list', title: 'Requirements Analysis', description: 'Clarifying system requirements with MIS personnel.' },
      { icon: 'file-text', title: 'Technical Documentation', description: 'Maintaining project requirements, workflows, and decisions.' },
      { icon: 'bug', title: 'Testing & Debugging', description: 'Testing prototype functionality and resolving issues.' },
      { icon: 'layers', title: 'Integration Preparation', description: 'Preparing the prototype for future backend and internal system integration.' },
    ],
  },
  {
    id: 'national-university', dates: '2023 – Present', kind: 'Education', ongoing: true,
    title: 'Bachelor of Science in Information Technology', organization: 'National University – Dasmariñas',
    field: 'Specialization in Mobile and Web Applications', description: 'Academic experience in application development, game systems, software integration, and testing.',
    detailLabel: 'Academic Experience', project: { label: 'Capstone highlight', name: 'SIKLAB', support: 'View project details and development contributions', href: '/projects/siklab' },
    details: [
      { icon: 'code', title: 'Gameplay Development', description: 'Implemented gameplay mechanics and interactive features.' },
      { icon: 'messages-square', title: 'NPC Interactions & Dialogue', description: 'Developed character interactions and dialogue systems.' },
      { icon: 'layers', title: 'Game Systems Integration', description: 'Integrated team-developed scenes, minigames, and features.' },
      { icon: 'bug', title: 'Game Testing & Debugging', description: 'Resolved gameplay and integration issues.' },
      { icon: 'image', title: 'Web Development', description: 'Developed web projects and contributed to the SIKLAB website.' },
      { icon: 'panels-top-left', title: 'Mobile Application Coursework', description: 'Practiced Flutter and Dart through academic activities.' },
    ],
  },
  {
    id: 'samuel-christian', dates: '2021 – 2023', kind: 'Education',
    title: 'Senior High School', organization: 'Samuel Christian College', field: 'Information and Communications Technology (ICT) Strand',
  },
]

function Highlight({ project }) {
  return <a className="experience-highlight" href={project.href}><span className="experience-highlight-copy"><span className="experience-highlight-label">{project.label}</span><strong>{project.name}</strong><span className="experience-highlight-support">{project.support}</span></span><ArrowUpRight size={17} aria-hidden="true"/></a>
}

function Record({ record }) {
  const [expanded, setExpanded] = useState(false)
  const detailsId = `record-details-${record.id}`
  const toggleId = `record-toggle-${record.id}`
  return <article className="experience-record"><div className="experience-meta"><time>{record.dates}</time></div><div className="experience-body"><h3>{record.title}</h3><strong>{record.organization}</strong><p className="experience-field">{record.field}</p>{record.description && <p className="experience-description">{record.description}</p>}{record.details && <button id={toggleId} type="button" className="experience-toggle" aria-expanded={expanded} aria-controls={detailsId} onClick={() => setExpanded(value => !value)}>{expanded ? `Hide ${record.detailLabel}` : `View ${record.detailLabel}`} <ChevronDown size={15} aria-hidden="true"/></button>}{record.details && <div id={detailsId} className={`experience-details${expanded ? ' is-expanded' : ''}`} role="region" aria-labelledby={toggleId} aria-hidden={!expanded} inert={!expanded}><div className="experience-details-inner"><ul>{record.details.map(detail => <li key={detail.title}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><use href={`/project-icons.svg#${detail.icon}`}/></svg><div><h4>{detail.title}</h4><p>{detail.description}</p></div></li>)}</ul>{record.project && <Highlight project={record.project}/>}</div></div>}</div></article>
}

export default function ExperienceEducation({ kind = 'all' }) {
  const visible = kind === 'all' ? records : records.filter(record => record.kind.toLowerCase() === kind)
  return <div className="experience-records">{visible.map(record => <Record key={record.id} record={record}/>)}</div>
}
