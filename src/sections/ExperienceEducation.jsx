import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import '../styles/experience.css'

const records = [
  {
    id: 'bellevue', dates: 'December 2026 – Present', kind: 'Experience', ongoing: true,
    title: 'MIS Programmer Intern', organization: 'The Bellevue Manila', field: 'Management Information Systems',
    description: 'Contributing to an internal attendance system while gaining practical experience in software development.',
    detailLabel: 'Responsibilities', project: { label: 'Project highlight:', name: 'Employee Attendance Monitoring System (EAMS)', href: '/projects/eams' },
    details: [
      { icon: 'panels-top-left', title: 'Frontend development', description: 'Developing responsive interfaces and reusable components.' },
      { icon: 'file-text', title: 'Requirements analysis', description: 'Documenting system requirements based on MIS discussions.' },
      { icon: 'layers', title: 'Application organization', description: 'Organizing application workflows and role-based interfaces.' },
      { icon: 'scan-qr-code', title: 'Prototype testing', description: 'Testing QR scanning, attendance workflows, and simulated user access.' },
      { icon: 'code', title: 'Technical documentation', description: 'Maintaining project documentation and development references.' },
      { icon: 'list-filter', title: 'MIS review', description: 'Preparing the prototype for MIS feedback and future backend integration.' },
    ],
  },
  {
    id: 'national-university', dates: '2023 – Present', kind: 'Education', ongoing: true,
    title: 'Bachelor of Science in Information Technology', organization: 'National University – Dasmariñas',
    field: 'Specialization in Mobile and Web Applications', description: 'Studying information technology with a focus on mobile and web applications.',
    detailLabel: 'Academic Experience', project: { label: 'Capstone highlight:', name: 'SIKLAB', href: '/projects/siklab' },
    details: [
      { icon: 'code', title: 'SIKLAB capstone development', description: 'Developed Chapter 1 gameplay and Patintero in Unity and C#.' },
      { icon: 'messages-square', title: 'NPC interactions and dialogue', description: 'Implemented dialogue and character interactions for player progression.' },
      { icon: 'layers', title: 'Scene and feature integration', description: 'Connected teammate-built chapters, minigames, assets, and scenes.' },
      { icon: 'bug', title: 'Testing and game polish', description: 'Tested gameplay, resolved integration issues, and refined transitions.' },
      { icon: 'image', title: 'Project website', description: 'Helped finalize the SIKLAB website and improve its responsiveness.' },
      { icon: 'panels-top-left', title: 'Mobile development', description: 'Learned Flutter and Dart through school coursework.' },
    ],
  },
  {
    id: 'samuel-christian', dates: '2021 – 2023', kind: 'Education',
    title: 'Senior High School', organization: 'Samuel Christian College', field: 'Information and Communications Technology (ICT) Strand',
  },
]

function Highlight({ project }) {
  return <p className="experience-highlight"><span>{project.label}</span> <a href={project.href}>{project.name} <ArrowUpRight size={14} aria-hidden="true"/></a></p>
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
