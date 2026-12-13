# Jennifer Leigh Chio — Portfolio V2

An experimental, responsive personal portfolio built with React and Vite. It brings together an editorial layout, a diagnostic dashboard motif, and an interactive monochrome Rubik's cube.

## Run locally

```bash
npm install
npm run dev
```

For a production check:

```bash
npm run lint
npm run build
npm run preview
```

## Stack

- React 19 and Vite 8
- JavaScript
- Tailwind CSS 4 through the Vite plugin for layout utilities and theme tokens, with custom CSS for the visual system and complex illustrations
- Lucide React for interface icons
- Framer Motion for section entrances
- Three.js, React Three Fiber, and Drei for the hero cube

## Structure

- `src/data/content.js` — profile, navigation, skills, projects, and journey data
- `src/sections/` — page sections
- `src/components/layout/` — header, footer, and scroll progress
- `src/components/ui/` — shared reveal, heading, cube illustration, and project preview components
- `src/components/three/` — interactive cube and lightweight visual fallback
- `src/hooks/` — reduced motion detection
- `src/styles/site.css` — layout, responsive rules, and visual system

## Personalize

Edit `src/data/content.js` to add verified projects and fill in `email`, `github`, `linkedin`, and `resume`. Empty contact fields display as “to be added” instead of opening broken links. Add a resume file to `public/documents/` and use a path such as `/documents/resume.pdf`.

The project imagery is CSS artwork labeled as illustrative. Replace it with approved screenshots when available. ChronoVue is described only at a public, high level; no hotel data or internal system details are included.

The 3D scene falls back to a CSS cube on screens 600px wide or narrower, for reduced motion preferences, or when WebGL is unavailable. Animations are suppressed for reduced motion. The site uses semantic sections, keyboard focus states, and a skip link.

## Portfolio V1 migration

Content and artwork were copied from the read-only `../JenniferChio` project. `src/data/v1Projects.js` retains the original project narratives and seven-part SIKLAB case study. The redesigned project dialog presents those sections, the ChronoVue prototype showcase, and Elsewhere background. V1 supplied email, phone, Facebook, SIKLAB website, and Elsewhere website links; it did not supply GitHub, LinkedIn, a resume, blog articles, or a portrait photograph. The `JC.png` source asset is a logo, not a portrait, so it was not used. No files in V1 were modified.
