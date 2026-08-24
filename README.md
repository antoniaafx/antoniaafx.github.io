# Antonia — UX/UI Designer Portfolio

Source for [antoniaafx.github.io](https://antoniaafx.github.io), a single-page portfolio (Home / Work / About / Contact) plus two full case-study pages, built with React + Vite and deployed to GitHub Pages.

## Stack

- **React 19** + **React Router 7** (client-side routing, no SSR)
- **Vite 8**, with the React Compiler enabled via `@vitejs/plugin-react`'s `reactCompilerPreset` (see `vite.config.js`)
- **Tailwind CSS v4** (`@tailwindcss/vite`) — design tokens (colors, type scale, shadows) live in `src/index.css`'s `@theme` block, not a `tailwind.config.js`
- **Framer Motion** for page transitions and scroll-reveal animation
- **ESLint 10** (flat config, `eslint.config.js`) with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh`
- **gh-pages** for deployment (pushes `dist/` to the repo's `gh-pages` branch)

## Routes

| Path | Page | Notes |
| --- | --- | --- |
| `/` | Home | Hero, Work, About preview, Contact — the primary experience |
| `/projects` | Projects | The same project grid as Home's Work section; intentionally not linked from the navbar, kept as a standalone listing |
| `/projects/:slug` | Case study | Renders the matching component from `CaseStudy.jsx`'s `CASE_STUDIES` map; an id with no full case study yet falls back to a "not published" placeholder instead of a broken page |
| `/about` | About | Full bio, experience/education timeline, skills |
| `/resume`, `/contact` | — | Redirect to `/#contact` (see `App.jsx`) |

## Project structure

```
src/
  components/        Shared UI (Navbar, Hero, Button, Section, Container, ...)
  components/CaseStudy/
    <project>/        One folder per case study's own components
  data/               Content as plain JS objects/arrays, not CMS-driven
  pages/              Route-level components
  lib/                Small shared helpers (motion variants, etc.)
  assets/             Images, organized under assets/images/projects/<project>/
public/               Static files served as-is (favicons, CV PDF, sitemap, robots.txt)
```

Each project's content lives in its own data file (`src/data/kegAndBarrel.js`, `src/data/virtualCoach.js`) and its own case-study component (`src/components/CaseStudy/<project>/`) — there's no shared generic case-study template, since the two projects' stories don't fit the same shape. `src/data/projects.js` only carries the card/grid-level fields (title, description, hero image) both projects need for the homepage and `/projects` listing.

Adding a new project: add a full entry to `projects.js`, write its own data file and case-study component, then add one line to `CaseStudy.jsx`'s `CASE_STUDIES` map.

## Development

```bash
npm install
npm run dev       # start the Vite dev server
npm run build     # production build to dist/
npm run preview   # preview the production build locally
npm run lint      # eslint .
npm run deploy    # build + push dist/ to gh-pages
```

## Design reference

`src/index.css`'s `@theme` block is the source of truth for the actual implemented color palette, type scale, radii and shadows, and this README is the source of truth for the actual implemented structure/routes/stack above. `DESIGN_SYSTEM.md` and `BRAND_GUIDELINES.md` describe the general design principles the site follows. `DESIGN_DIRECTION.md`, `PROJECT_REQUIREMENTS.md` and `VISUAL_SYSTEM.md` are earlier planning/creative-direction documents from before the current implementation — some specifics there (colors, cursor treatment, page concepts) don't match what's actually built; see the note at the top of each file.
