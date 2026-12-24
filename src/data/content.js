import { v1Projects } from './v1Projects'

export const profile = {
  name: 'Jennifer Leigh S. Chio', initials: 'JC',
  title: 'IT Student & Software Developer',
  degree: 'BS Information Technology',
  specialization: 'Specialization in Mobile and Web Applications',
  role: 'IT Student & Software Developer · BS Information Technology (Specialization in Mobile and Web Applications)',
  intro: 'Currently an MIS Programming Intern at The Bellevue Manila, with hands-on experience in web application development, game systems development, technical integration, software prototyping, and testing.',
  metaDescription: 'Jennifer Leigh S. Chio — IT Student & Software Developer (BS Information Technology, Specialization in Mobile and Web Applications) and MIS Programming Intern at The Bellevue Manila.',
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
  category: item.id === 'siklab' ? 'Educational Game Development' : item.id === 'eams' ? 'Web Applications · Internal Business Systems' : 'Personal Website',
  status: item.status, description: item.summary, technologies: item.tags,
  focus: item.details?.map((entry) => entry[1]) || item.showcase?.contributions.map((entry) => entry[0]) || [],
  preview: item.id === 'siklab' ? 'game' : item.id === 'eams' ? 'dashboard' : 'elsewhere',
  image: item.poster || '', featured: item.id !== 'elsewhere', link: item.url || '', original: item,
}))
export const journey = [
  { label: 'Dec 2026 — Present · Experience', title: 'MIS Programming Intern', detail: 'Management Information Systems · The Bellevue Manila. Serving as Employee Attendance Monitoring System Developer on an internal business web application (frontend prototype) for personnel entry and exit monitoring.', details: ['Frontend development and role-based staff interfaces', 'QR-based Time In and Time Out recording and monitoring workflows', 'Requirements analysis, technical documentation, and prototype testing', 'Preparation for planned backend and internal system integration'], projectId: 'eams' },
  { label: '2023 — Present · Education', title: 'BS Information Technology', detail: 'Mobile and Web Applications · National University – Dasmariñas. Fourth-year student.', details: ['Game Systems Developer & Technical Integration Lead on SIKLAB (Unity, C#)', 'Gameplay systems, NPC dialogue, scene integration, and debugging', 'Mobile application development coursework in Flutter and Dart'], projectId: 'siklab' },
  { label: '2021 — 2023 · Education', title: 'Senior High School', detail: 'Information and Communications Technology strand · Samuel Christian College.' },
]
export const howIBuild = {
  title: 'How I Build',
  description: 'I approach software development through structured requirements, prompt engineering, and iterative refinement, with an emphasis on functionality, testing, and documentation.',
  stages: [
    {
      id: 'analyze',
      icon: 'clipboard-list',
      title: 'Analyze',
      description: 'Understand requirements and establish project boundaries.',
    },
    {
      id: 'plan',
      icon: 'layers',
      title: 'Plan',
      description: 'Structure features, interfaces, and application workflows.',
    },
    {
      id: 'implement',
      icon: 'code-2',
      title: 'Implement',
      description: 'Translate requirements into structured prompts and implement features.',
    },
    {
      id: 'test',
      icon: 'scan-search',
      title: 'Test',
      description: 'Evaluate functionality, review implementations, and identify issues.',
    },
    {
      id: 'refine',
      icon: 'refresh-cw',
      title: 'Refine',
      description: 'Incorporate feedback and improve functionality.',
    },
    {
      id: 'document',
      icon: 'file-text',
      title: 'Document',
      description: 'Maintain technical documentation and track development changes.',
    },
  ],
  iterationNote: 'Testing and feedback help refine requirements and implementation as the project evolves.',
  tags: ['Prompt Engineering', 'Structured Requirements', 'Iterative Refinement'],
}
export const developmentFocus = [
  {
    id: 'primary-focus',
    icon: 'panels-top-left',
    title: 'Primary Focus',
    description: 'Frontend development, web applications, responsive interfaces, and software prototyping.',
  },
  {
    id: 'game-systems',
    icon: 'gamepad-2',
    title: 'Game Systems Development',
    description: 'Gameplay mechanics, interaction systems, feature implementation, and game systems integration.',
  },
  {
    id: 'engineering-practices',
    icon: 'file-text',
    title: 'Software Engineering Practices',
    description: 'Requirements analysis, technical documentation, collaborative development, and version control.',
  },
  {
    id: 'testing-debugging',
    icon: 'bug',
    title: 'Testing & Debugging',
    description: 'Functional testing, gameplay testing, integration debugging, and software issue identification.',
  },
  {
    id: 'currently-learning',
    icon: 'book-open',
    title: 'Currently Learning',
    description: 'Backend development, API development, database integration, software architecture, and Docker.',
  },
  {
    id: 'career-interests',
    icon: 'compass',
    title: 'Career Interests',
    description: 'Software development, game development, game testing, and quality assurance.',
  },
]
export const skillGroups = [
  {
    id: 'software-web',
    title: 'Software & Web Development',
    skills: [
      'Software Development',
      'Web Application Development',
      'Frontend Development',
      'Software Prototyping',
      'Responsive Web Design',
      'Debugging',
    ],
  },
  {
    id: 'game-development',
    title: 'Game Development',
    skills: [
      'Game Mechanics',
      'Gameplay Implementation',
      'Game Systems Integration',
      'Game Testing',
    ],
  },
  {
    id: 'engineering-practices',
    title: 'Software Engineering Practices',
    skills: [
      'Requirements Analysis',
      'Technical Documentation',
      'Functional Testing',
      'Version Control',
      'Prompt Engineering',
      'Prompt-Based Development',
    ],
  },
  {
    id: 'soft-skills',
    title: 'Soft Skills',
    skills: [
      'Teamwork',
      'Communication',
      'Adaptability',
      'Attention to Detail',
      'Initiative',
      'Time Management',
    ],
  },
]
export const seminars = [
  { title: 'From Coding to C-Suite', date: 'February 2025' },
  { title: 'CIT Seminar Series', date: 'April 2025' },
  { title: 'CIT Congress SYNC', date: 'May 2025' },
  { title: 'Backburner to Backbone', date: 'May 2025' },
]
