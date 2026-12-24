# Jennifer Leigh S. Chio — Portfolio V2

A React and Vite portfolio with a monochrome blueprint layout, a rotatable 3D Rubik's Cube, dedicated project case studies, and a categorized technology directory. Geist and Geist Mono are self-hosted.

## Run locally

```bash
npm install
npm run dev
```

Checks:

```bash
npm run lint
npm run build
```

## Content and routes

- `/` — profile, about, current role, education, projects, tools preview, skills & competencies, seminars, and contact
- `/projects/siklab`, `/projects/eams`, `/projects/elsewhere` — documentation-style case studies
- `/technologies` — 32 technologies and tools, grouped by experience

The cube is lazy-loaded and rotates by dragging. It uses a static illustration if WebGL is unavailable. The curated technology records, descriptions, documentation links, and related project links live in `src/data/technologyLibrary.js` and are available from the directory's detail dialogs.

Portfolio V1 in `../JenniferChio` remains read-only. Its migrated content and copied assets live in this project. The owner supplied the GitHub and LinkedIn URLs. No résumé, certificate files, or published blog articles were available, so the site has no fabricated links or empty sections.

## Key files

- `src/pages/HomePage.jsx` — blueprint homepage
- `src/sections/BlueprintHero.jsx` — profile and cube hero
- `src/components/three/RubiksCube.jsx` — rotatable 3D cube
- `src/sections/ExperienceEducation.jsx` — chronological records
- `src/sections/SkillsCompetencies.jsx` — categorized skills and competencies grid
- `src/pages/CaseStudyPage.jsx` — project case studies
- `src/pages/TechnologiesPage.jsx` — technology directory
- `src/styles/blueprint.css` — blueprint theme and layout
- `src/data/content.js` — profile, projects, and seminars
- `src/data/technologyLibrary.js` — experience groups and technology entries
