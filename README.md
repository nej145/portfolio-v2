# Portfolio V2

Jennifer Leigh S. Chio's developer portfolio, built with React and Vite. It uses a minimalist monochrome design, Manrope headings, DM Sans body text, and responsive light and dark themes.

## Features

- Centered hero with a slow monochrome light sweep and subtle cursor-follow illumination.
- Homepage sections for About, Development Approach, Experience, Education, Projects, a technology preview, Skills & Competencies, Seminars, and Contact.
- Expandable workflow details, internship responsibilities, and academic experience.
- Dedicated pages for SIKLAB, EAMS, and Elsewhere, with section navigation.
- Experience-based technology directory showing 37 unique technologies and tools as static logos and names. Its displayed count is calculated from the shared catalog.
- Route-aware navigation and active section tracking.

## Technology stack

React, JavaScript, Vite, CSS, Tailwind CSS, and Lucide React. The portfolio's page routing is handled in `src/App.jsx`.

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

The main content sources are `src/data/content.js`, `src/data/v1Projects.js`, and `src/data/technologyLibrary.js`. The hero and its animated background are in `src/sections/BlueprintHero.jsx` and `src/styles/soft-light-sweep.css`.

## Development approach

The portfolio content describes an iterative workflow built around requirements analysis, prompt engineering, implementation, testing, refinement, and documentation.

## Live website

https://jenniferleigh.vercel.app/

## Project status and confidentiality

The portfolio is actively maintained. This repository contains the portfolio implementation; source code, confidential documentation, employee data, and internal details from featured organizational projects are not included.
