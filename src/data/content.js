import { v1Projects } from './v1Projects'

export const profile = {
  name: 'Jennifer Leigh S. Chio', initials: 'JLSC.',
  role: 'Fourth-year BSIT Student · MIS Programmer Intern · Quality Assurance',
  intro: 'Interested in software quality, game development, and building practical web experiences through hands-on learning.',
  email: 'chiojennifers@gmail.com', phone: '+639455108826',
  facebook: 'https://www.facebook.com/jenniferleigh.chio',
  github: '', linkedin: '', resume: '',
}
export const navItems = [
  { id: 'home', label: 'Home', number: '01' }, { id: 'about', label: 'About', number: '02' },
  { id: 'projects', label: 'Projects', number: '03' }, { id: 'testing', label: 'Testing', number: '04' },
  { id: 'contact', label: 'Contact', number: '05' },
]
export const skills = [
  { number: '01', title: 'Development', items: ['HTML', 'React', 'JavaScript', 'Tailwind CSS', 'Flutter', 'Dart', 'Unity', 'C#'] },
  { number: '02', title: 'Backend & Data', items: ['SQL', 'MySQL', 'MySQL Workbench', 'Supabase', 'Firebase'] },
  { number: '03', title: 'Quality & Practice', items: ['Manual gameplay testing', 'Bug fixing', 'Troubleshooting', 'Scene integration', 'Feature integration', 'Software quality testing (learning)'] },
  { number: '04', title: 'Tools & Workflow', items: ['Git', 'GitHub', 'VS Code', 'Visual Studio', 'Vercel', 'Netlify', 'Codex', 'ChatGPT', 'Google Gemini'] },
]
export const projects = v1Projects.map((item) => ({
  id: item.id, title: item.name, subtitle: item.subtitle || item.title || '',
  category: item.id === 'siklab' ? 'Game Development' : item.id === 'bellevue' ? 'Web Applications' : 'Personal Website',
  status: item.status, description: item.summary, technologies: item.tags,
  focus: item.details?.map((entry) => entry[1]) || item.showcase?.contributions.map((entry) => entry[0]) || [],
  preview: item.id === 'siklab' ? 'game' : item.id === 'bellevue' ? 'dashboard' : 'elsewhere',
  image: item.poster || '', featured: item.id !== 'elsewhere', link: item.url || '', original: item,
}))
export const additionalProjects = []
export const journey = [
  { label: 'Dec 2026 — Present · Experience', title: 'MIS Programmer Intern', detail: 'Management Information Systems · The Bellevue Manila. Contributing to an internal attendance system and its frontend prototype.', details: ['Frontend development and reusable components', 'Requirements analysis and technical documentation', 'QR workflow and simulated access prototype testing', 'Preparing the prototype for MIS review and future backend integration'], projectId: 'bellevue' },
  { label: '2023 — Present · Education', title: 'BS Information Technology', detail: 'Mobile and Web Applications · National University – Dasmariñas. Fourth-year student.', details: ['SIKLAB capstone development in Unity and C#', 'Chapter 1 gameplay, Patintero, dialogue, and scene integration', 'Flutter and Dart through school coursework'], projectId: 'siklab' },
  { label: '2021 — 2023 · Education', title: 'Senior High School', detail: 'Information and Communications Technology strand · Samuel Christian College.' },
]
export const seminars = [
  { title: 'From Coding to C-Suite', date: 'February 2025' },
  { title: 'CIT Seminar Series', date: 'April 2025' },
  { title: 'CIT Congress SYNC', date: 'May 2025' },
  { title: 'Backburner to Backbone', date: 'May 2025' },
]
