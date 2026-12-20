import { toolGroups } from './v1Tools'
import { v1Projects } from './v1Projects'

export const categories = ['Programming Languages', 'Frontend Development', 'Backend & Databases', 'Mobile Development', 'Game Development', 'Software Testing & QA', 'Version Control', 'IDEs & Editors', 'Design & Project Tools', 'Deployment & Hosting', 'AI-Assisted Development']
export const categoryFilters = {
  All: [],
  Languages: ['Programming Languages'],
  Frontend: ['Frontend Development'],
  'Backend & Databases': ['Backend & Databases'],
  'Mobile Development': ['Mobile Development'],
  'Game Development': ['Game Development'],
  'Testing & QA': ['Software Testing & QA'],
  'Development Tools': ['Version Control', 'IDEs & Editors', 'Design & Project Tools', 'Deployment & Hosting'],
  'AI Tools': ['AI-Assisted Development'],
}
export const experiences = ['Used in Projects', 'Academic Experience', 'Explored']

const groupCategories = {
  frontend: ['Frontend Development'], backend: ['Backend & Databases'], mobile: ['Mobile Development'],
  game: ['Game Development'], project: ['Design & Project Tools'], editors: ['IDEs & Editors'], ai: ['AI-Assisted Development'],
}
const categoryOverrides = {
  'HTML': ['Frontend Development'], 'SQL': ['Programming Languages', 'Backend & Databases'],
  'Dart': ['Programming Languages', 'Mobile Development'], 'C#': ['Programming Languages', 'Game Development'],
  'Git': ['Version Control'], 'GitHub': ['Version Control'], 'Netlify': ['Deployment & Hosting'], 'Vercel': ['Deployment & Hosting'],
  'Antigravity': ['IDEs & Editors', 'AI-Assisted Development'], 'Unity Asset Store': ['Game Development', 'Design & Project Tools'],
  'Tripo AI': ['Game Development', 'AI-Assisted Development'],
}
const experienceByName = {
  'HTML': 'Used in Projects', 'React.js': 'Used in Projects', 'Tailwind CSS': 'Used in Projects',
  'SQL': 'Academic Experience', 'MySQL': 'Academic Experience', 'MySQL Workbench': 'Academic Experience',
  'Flutter': 'Academic Experience', 'Dart': 'Academic Experience', 'C#': 'Used in Projects', 'Unity': 'Used in Projects',
  'Supabase': 'Explored', 'Firebase': 'Explored', 'Tripo AI': 'Explored', 'Unity Asset Store': 'Explored',
  'Git': 'Used in Projects', 'GitHub': 'Used in Projects', 'Netlify': 'Explored', 'Vercel': 'Explored',
  'Microsoft Visual Studio': 'Explored', 'VS Code': 'Used in Projects', 'Antigravity': 'Explored',
  'OpenAI Codex': 'Used in Projects', 'Google Gemini': 'Explored',
}
const docs = {
  'React.js': 'https://react.dev/learn', 'Tailwind CSS': 'https://tailwindcss.com/docs', 'Unity': 'https://docs.unity.com/en-us',
  'Git': 'https://git-scm.com/docs',
}
const projectTagAliases = { 'React.js': 'React', 'OpenAI Codex': 'Codex' }
const projectLinks = { siklab: '/projects/siklab', eams: '/projects/eams', elsewhere: '/projects/elsewhere' }
function relatedProjects(name) {
  const tag = projectTagAliases[name] || name
  return v1Projects.filter(project => project.tags?.some(value => value.toLowerCase() === tag.toLowerCase())).map(project => ({ name: project.shortName || project.name, href: projectLinks[project.id] }))
}
const fromCatalog = toolGroups.flatMap(group => group.tools.map(([name, description, icon]) => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, description,
  icon: `/technology-logos/${icon}.svg`, categories: categoryOverrides[name] || groupCategories[group.id],
  type: group.filter, experience: experienceByName[name] || null, projects: relatedProjects(name), docs: docs[name] || null,
})))

// These are named in V1 project technology tags but have no separate V1 tool description.
const projectTagIcons = { JavaScript: 'javascript', CSS: 'css', Vite: 'vite', 'React Router': 'react-router', 'Lucide React': 'lucide' }

const fromProjectTags = [
  ['JavaScript', ['Programming Languages', 'Frontend Development'], 'Used in Projects'],
  ['CSS', ['Frontend Development'], 'Used in Projects'],
  ['Vite', ['Frontend Development'], 'Used in Projects'],
  ['React Router', ['Frontend Development'], 'Used in Projects'],
  ['Lucide React', ['Frontend Development'], 'Used in Projects'],
  ['jsQR', ['Frontend Development'], 'Used in Projects'],
  ['JSX', ['Frontend Development'], 'Academic Experience'],
  ['PropTypes', ['Frontend Development'], 'Academic Experience'],
].map(([name, categories, experience]) => {
  const projects = relatedProjects(name)
  return { id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name,
    description: `Listed in the ${projects.map(project => project.name).join(' and ')} project technology stack.`,
    icon: projectTagIcons[name] ? `/technology-logos/${projectTagIcons[name]}.svg` : null, categories, type: categories[0], experience, projects, docs: null }
})

export const technologies = [...fromCatalog, ...fromProjectTags]
