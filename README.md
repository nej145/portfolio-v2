# Portfolio V2

A React and Vite portfolio with a minimalist monochrome design, an animated aurora hero, an interactive 3D Rubik's Cube, dedicated project pages, and a technology directory. The current interface uses Manrope for headings and DM Sans for body text.

## Run locally

```bash
npm install
npm run dev
```

Run the project checks with:

```bash
npm run lint
npm run build
```

## Pages and content

- `/` — profile, About, development workflow, Experience, Education, Projects, technology preview, Skills & Competencies, Seminars, and Contact
- `/projects/siklab`, `/projects/eams`, `/projects/elsewhere` — project detail pages
- `/technologies` — 36 technologies and tools grouped by experience
- `/blog` — a page indicating that no articles have been published yet

The cube loads separately, supports drag rotation, and animates itself when idle. If WebGL is unavailable, a static illustration appears. The technology directory displays static logos and names; its count is calculated from unique entries in the shared catalog.

## Key files

- `src/pages/HomePage.jsx` — homepage sections
- `src/sections/BlueprintHero.jsx` and `src/sections/AuroraBackground.jsx` — hero content and background
- `src/components/three/RubiksCube.jsx` — interactive cube
- `src/sections/ExperienceEducation.jsx` — experience and education records
- `src/sections/SkillsCompetencies.jsx` — skills categories
- `src/pages/CaseStudyPage.jsx` — project detail pages
- `src/pages/TechnologiesPage.jsx` — technology directory
- `src/data/content.js` — profile, workflow, skills, and seminars
- `src/data/v1Projects.js` — project descriptions and detailed content
- `src/data/technologyLibrary.js` — technology groups and descriptions
