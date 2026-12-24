import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import '../styles/experience.css'

const records = [
  {
    id: 'bellevue', dates: 'December 2026 – Present', kind: 'Experience', ongoing: true,
    title: 'MIS Programming Intern', organization: 'The Bellevue Manila', field: 'Management Information Systems',
    description: 'Serving as Employee Attendance Monitoring System Developer on an internal business web application (frontend prototype) for monitoring personnel entry and exit through QR-based Time In and Time Out recording, while preparing for planned backend and internal system integration.',
    detailLabel: 'Responsibilities', project: { label: 'Project highlight:', name: 'Employee Attendance Monitoring System (EAMS)', href: '/projects/eams' },
    details: [
      { icon: 'panels-top-left', title: 'Frontend & role-based interfaces', description: 'Developing responsive user interfaces, reusable components, and role-based staff workspaces across the frontend prototype.' },
      { icon: 'scan-qr-code', title: 'QR Time In/Out & monitoring workflows', description: 'Implementing prototype workflows for QR-based Time In and Time Out recording, personnel entry and exit monitoring, and record filtering.' },
      { icon: 'clipboard-list', title: 'Requirements & workflow analysis', description: 'Clarifying attendance workflows, role permissions, existing internal system dependencies, and project boundaries with MIS personnel.' },
      { icon: 'file-text', title: 'Technical documentation', description: 'Preparing and maintaining technical documentation covering system requirements, business rules, workflows, and implementation decisions.' },
      { icon: 'bug', title: 'Testing & debugging', description: 'Evaluating prototype functionality with simulated data, testing QR scanning and role-based workflows, and debugging interface issues.' },
      { icon: 'layers', title: 'Backend & integration preparation', description: 'Structuring frontend workflows and participating in technical planning for planned backend development and internal system integration.' },
    ],
  },
  {
    id: 'national-university', dates: '2023 – Present', kind: 'Education', ongoing: true,
    title: 'Bachelor of Science in Information Technology', organization: 'National University – Dasmariñas',
    field: 'Specialization in Mobile and Web Applications', description: 'Fourth-year student focusing on web application development, game systems development, technical integration, software prototyping, and software testing.',
    detailLabel: 'Academic Experience', project: { label: 'Capstone highlight:', name: 'SIKLAB', href: '/projects/siklab' },
    details: [
      { icon: 'code', title: 'Gameplay systems & mechanics', description: 'Developed Chapter 1 gameplay mechanics, player movement, interaction systems, and Patintero in Unity and C#.' },
      { icon: 'messages-square', title: 'NPC interactions & dialogue', description: 'Implemented NPC dialogue and character interaction systems supporting story progression.' },
      { icon: 'layers', title: 'Technical integration', description: 'Led integration of teammate-built chapters, scenes, minigames, and shared systems in the main Unity project.' },
      { icon: 'bug', title: 'Debugging & system testing', description: 'Coordinated technical fixes, debugged cross-scene issues, and tested overall gameplay functionality.' },
      { icon: 'image', title: 'Project website', description: 'Assisted in finalizing the official SIKLAB website and improving its responsiveness.' },
      { icon: 'panels-top-left', title: 'Mobile application coursework', description: 'Built mobile application interfaces with Flutter and Dart through university coursework.' },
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
