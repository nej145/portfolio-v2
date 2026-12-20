import { v1Projects } from './v1Projects'

export const profile = {
  name: 'Jennifer Leigh S. Chio', initials: 'JC',
  role: 'IT Student specializing in Mobile and Web Applications',
  intro: 'An IT student currently working as an MIS Programmer Intern at The Bellevue Manila, with interests in software development and the gaming industry.',
  email: 'chiojennifers@gmail.com', phone: '+639455108826',
  facebook: 'https://www.facebook.com/jenniferleigh.chio',
  github: 'https://github.com/derp145',
  linkedin: 'https://www.linkedin.com/in/jennifer-leigh-chio-48a43937b',
  elsewhere: 'https://elsewhere-nej.vercel.app/',
  resume: '',
}
export const projects = v1Projects.map((item) => ({
  id: item.id, slug: item.slug || item.id, title: item.name, fullTitle: item.title || item.name, shortTitle: item.shortName || item.name,
  subtitle: item.subtitle || (item.title && item.title !== item.name && !item.name.includes(item.title) ? item.title : ''),
  category: item.id === 'siklab' ? 'Game Development' : item.id === 'eams' ? 'Web Applications' : 'Personal Website',
  status: item.status, description: item.summary, technologies: item.tags,
  focus: item.details?.map((entry) => entry[1]) || item.showcase?.contributions.map((entry) => entry[0]) || [],
  preview: item.id === 'siklab' ? 'game' : item.id === 'eams' ? 'dashboard' : 'elsewhere',
  image: item.poster || '', featured: item.id !== 'elsewhere', link: item.url || '', original: item,
}))
export const journey = [
  { label: 'Dec 2026 — Present · Experience', title: 'MIS Programmer Intern', detail: 'Management Information Systems · The Bellevue Manila. Contributing to an internal attendance system and its frontend prototype.', details: ['Frontend development and reusable components', 'Requirements analysis and technical documentation', 'QR workflow and simulated access prototype testing', 'Preparing the prototype for MIS review and future backend integration'], projectId: 'eams' },
  { label: '2023 — Present · Education', title: 'BS Information Technology', detail: 'Mobile and Web Applications · National University – Dasmariñas. Fourth-year student.', details: ['SIKLAB capstone development in Unity and C#', 'Chapter 1 gameplay, Patintero, dialogue, and scene integration', 'Flutter and Dart through school coursework'], projectId: 'siklab' },
  { label: '2021 — 2023 · Education', title: 'Senior High School', detail: 'Information and Communications Technology strand · Samuel Christian College.' },
]
export const skillGroups = [
  {
    id: 'software-web',
    title: 'Software & Web Development',
    skills: [
      'Software Development',
      'Software Prototyping',
      'Web Development',
      'Frontend Development',
      'Debugging',
    ],
  },
  {
    id: 'game-development',
    title: 'Game Development',
    skills: [
      'Game Mechanics',
      'Game Integration',
      'Game Testing',
    ],
  },
  {
    id: 'engineering-practices',
    title: 'Software Engineering Practices',
    skills: [
      'Requirements Gathering',
      'Requirements Analysis',
      'Technical Documentation',
      'Manual Testing',
      'Functional Testing',
      'Version Control',
      'Prompt Engineering',
      'AI-Assisted Development',
    ],
  },
  {
    id: 'interpersonal',
    title: 'Interpersonal Skills',
    skills: [
      'Teamwork',
      'Communication',
      'Stakeholder Communication',
      'Adaptability',
      'Attention to Detail',
      'Time Management',
      'Willingness to Learn',
    ],
  },
]
export const seminars = [
  { title: 'From Coding to C-Suite', date: 'February 2025' },
  { title: 'CIT Seminar Series', date: 'April 2025' },
  { title: 'CIT Congress SYNC', date: 'May 2025' },
  { title: 'Backburner to Backbone', date: 'May 2025' },
]
