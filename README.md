# Portfolio V2

Jennifer Leigh S. Chio's developer portfolio, built with React and Vite. It uses a minimalist monochrome design, Manrope headings, DM Sans body text, and responsive light and dark themes.

## Features

- Animated monochrome aurora hero with an interactive 3D Rubik's Cube. The cube supports drag rotation, animates while idle, and has a static fallback when WebGL is unavailable.
- Homepage sections for About, Development Approach, Experience, Education, Projects, a technology preview, Skills & Competencies, Seminars, and Contact.
- Expandable workflow details, internship responsibilities, and academic experience.
- Dedicated pages for SIKLAB, EAMS, and Elsewhere, with section navigation.
- Experience-based technology directory showing 36 unique technologies and tools as static logos and names. Its displayed count is calculated from the shared catalog.
- Route-aware navigation and active section tracking.

## Technology stack

React, JavaScript, Vite, CSS, Tailwind CSS, Lucide React, Three.js, and React Three Fiber. The portfolio's page routing is handled in `src/App.jsx`.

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

## Routes

| Route | Content |
| --- | --- |
| `/` | Main portfolio |
| `/projects/siklab` | Undergraduate capstone project details |
| `/projects/eams` | Internship project details |
| `/projects/elsewhere` | Personal website project details |
| `/technologies` | Tools and technologies directory |
| `/blog` | Blog page; no articles published yet |

`/projects` redirects to the Projects section on the homepage.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/pages/` | Homepage, project details, technology directory, and blog pages |
| `src/sections/` | Hero, background, experience, and skills sections |
| `src/components/` | Shared interface, navigation, and Three.js components |
| `src/data/` | Profile, project, workflow, and technology content |
| `src/styles/` | Layout, typography, theme, and animation styles |

The main content sources are `src/data/content.js`, `src/data/v1Projects.js`, and `src/data/technologyLibrary.js`. The interactive cube is in `src/components/three/RubiksCube.jsx`.

## Development approach

The portfolio content describes an iterative workflow built around requirements analysis, prompt engineering, implementation, testing, refinement, and documentation.

## Live website

https://jenniferleigh.vercel.app/

## Project status and confidentiality

The portfolio is actively maintained. This repository contains the portfolio implementation; source code, confidential documentation, employee data, and internal details from featured organizational projects are not included.
