import { toolGroups } from './v1Tools'
import { v1Projects } from './v1Projects'

export const technologyDescription = "Technologies and tools I've used in projects, encountered through coursework, or explored independently."

const projectLinks = { siklab: '/projects/siklab', eams: '/projects/eams', elsewhere: '/projects/elsewhere' }
const projectTagAliases = { 'React.js': 'React', 'OpenAI Codex': 'Codex' }
const docs = {
  'React.js': 'https://react.dev/learn',
  'Tailwind CSS': 'https://tailwindcss.com/docs',
  Unity: 'https://docs.unity.com/en-us',
  Git: 'https://git-scm.com/docs',
}

const catalog = new Map(toolGroups.flatMap(group => group.tools).map(([name, description, icon]) => [name, { description, icon: `/technology-logos/${icon}.svg` }]))
const additions = {
  JavaScript: { description: 'Used to build interactive behavior in my web projects.', icon: '/technology-logos/javascript.svg' },
  CSS: { description: 'Used to style and adapt my web interfaces across screen sizes.', icon: '/technology-logos/css.svg' },
  Vite: { description: 'Used to develop and build React projects.', icon: '/technology-logos/vite.svg' },
  'React Router': { description: 'Used for navigation in the attendance system frontend prototype.', icon: '/technology-logos/react-router.svg' },
  'Visual Studio Code': { description: 'My current primary code editor.', icon: '/technology-logos/vscode.svg' },
  Playwright: { description: 'Used for browser-based testing of web applications.', icon: '/technology-logos/playwright.svg' },
  'itch.io': { description: 'Used to deploy and test an early prototype build of SIKLAB.', icon: '/technology-logos/itchdotio.svg' },
  Pinterest: { description: 'Used to gather visual references, design inspiration, and creative ideas.', icon: '/technology-logos/pinterest.svg' },
  Figma: { description: 'Used for interface design and prototyping in project work.', icon: '/technology-logos/figma.svg' },
  Python: { description: 'Introduced through university coursework.', icon: '/technology-logos/python.svg' },
  Java: { description: 'Introduced through university coursework.', icon: '/technology-logos/java.svg' },
  'Apache NetBeans': { description: 'Introduced through university coursework as a development tool.', icon: '/technology-logos/apache-netbeans.svg' },
  PostgreSQL: { description: 'Introduced through university coursework.', icon: '/technology-logos/postgresql.svg' },
  Laravel: { description: 'Introduced through university coursework.', icon: '/technology-logos/laravel.svg' },
}

catalog.set('Unity', { ...catalog.get('Unity'), description: 'Used to develop and implement SIKLAB gameplay.' })
catalog.set('C#', { ...catalog.get('C#'), description: 'Used for gameplay scripting and implementation in Unity.' })
catalog.set('Unity Asset Store', { ...catalog.get('Unity Asset Store'), description: 'Explored for finding game assets and development resources.' })
catalog.set('Tripo AI', { ...catalog.get('Tripo AI'), description: 'Explored for AI-assisted 3D asset generation during game development.' })
catalog.set('Microsoft Visual Studio', { ...catalog.get('Microsoft Visual Studio'), description: 'Previously used for SIKLAB development before returning to Visual Studio Code.' })
catalog.set('Netlify', { ...catalog.get('Netlify'), description: 'Previously used to deploy web projects.' })
catalog.set('Google Drive', { ...catalog.get('Google Drive'), description: 'Used to organize project files and documentation for collaboration.' })
catalog.set('Vercel', { ...catalog.get('Vercel'), description: 'Used to deploy Elsewhere.' })
catalog.set('Antigravity', { ...catalog.get('Antigravity'), description: 'An AI-assisted editor used while working through code changes.' })
catalog.set('Google Gemini', { ...catalog.get('Google Gemini'), description: 'Used for AI-assisted coding during project development.' })
catalog.set('Supabase', { ...catalog.get('Supabase'), description: 'Introduced through university coursework as a backend platform.' })
catalog.set('Firebase', { ...catalog.get('Firebase'), description: 'Introduced through university coursework as a backend platform.' })

const groupDefinitions = [
  {
    id: 'current', title: 'Current Development Stack',
    description: 'Technologies and tools I regularly use.',
    sections: [
      { title: 'Languages & Frontend', names: ['JavaScript', 'HTML', 'CSS', 'React.js', 'Tailwind CSS', 'Vite', 'React Router'] },
      { title: 'Development & Deployment', names: ['Git', 'GitHub', 'Visual Studio Code', 'Antigravity', 'Vercel'] },
      { title: 'AI-Assisted Development', names: ['ChatGPT', 'OpenAI Codex', 'Google Gemini'] },
    ],
  },
  {
    id: 'projects', title: 'Additional Project Experience',
    description: 'Tools used in projects or explored for supporting work.',
    sections: [
      { title: 'Game Development & Assets', names: ['Unity', 'C#', 'Unity Asset Store', 'Tripo AI'] },
      { title: 'Development & Testing', names: ['Microsoft Visual Studio', 'Playwright'] },
      { title: 'Deployment & Distribution', names: ['Netlify', 'itch.io'] },
      { title: 'Design & Productivity', names: ['Figma', 'Pinterest', 'Google Drive'] },
    ],
  },
  {
    id: 'academic', title: 'Academic Exposure',
    description: 'Technologies introduced or practiced through university coursework.',
    sections: [
      { title: 'Backend & Databases', names: ['SQL', 'MySQL', 'PostgreSQL', 'Supabase', 'Firebase', 'Laravel'] },
      { title: 'Mobile Development', names: ['Flutter', 'Dart'] },
      { title: 'Programming Languages', names: ['Python', 'Java'] },
      { title: 'Development Tools', names: ['Apache NetBeans'] },
    ],
  },
]

function relatedProjects(name) {
  const tag = projectTagAliases[name] || name
  const tagged = v1Projects.filter(project => project.tags?.some(value => value.toLowerCase() === tag.toLowerCase()))
  // Elsewhere's public deployment URL establishes this link even though Vercel is not a project tag.
  const extraProjectId = name === 'Vercel' ? 'elsewhere' : ['Microsoft Visual Studio', 'itch.io'].includes(name) ? 'siklab' : null
  const matches = extraProjectId ? [...tagged, v1Projects.find(project => project.id === extraProjectId)] : tagged
  return [...new Map(matches.filter(Boolean).map(project => [project.id, { name: project.shortName || project.name, href: projectLinks[project.id] }])).values()]
}

const seen = new Set()
export const technologyGroups = groupDefinitions.map(group => ({
  ...group,
  sections: group.sections.map(section => ({
    ...section,
    items: section.names.map(name => {
      if (seen.has(name)) throw new Error(`Technology listed more than once: ${name}`)
      seen.add(name)
      const record = additions[name] || catalog.get(name)
      if (!record) throw new Error(`Missing technology details: ${name}`)
      return {
        id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name,
        ...record, docs: docs[name] || null, projects: relatedProjects(name),
        categories: [group.title],
      }
    }),
  })),
}))

export const technologies = technologyGroups.flatMap(group => group.sections.flatMap(section => section.items))

// Retained for older technology components that still read the shared catalog.
export const categories = technologyGroups.map(group => group.title)
export const categoryFilters = Object.fromEntries([['All', []], ...categories.map(category => [category, [category]])])
