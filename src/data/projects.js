// Data for the homepage project cards and case study hero metadata
// (role/timeline/tools/responsibilities,
// via CaseHero — see kegAndBarrel's entry). Virtual Coach's case study
// renders its own hero from virtualCoach.js instead of CaseHero, so its
// entry below only needs the card-level fields ProjectCard reads.
//
// `responsibilities` is optional — a short scope/ownership line CaseHero
// folds into its own metadata row (see CaseHero.jsx).
//
// This file only carries card + hero-level fields — the full case-study
// content (research, process, final result, reflection, etc.) lives in its
// own dedicated data file per project:
//   Keg & Barrel  → src/data/kegAndBarrel.js
//   Virtual Coach → src/data/virtualCoach.js
// and is rendered by that project's own component in
// src/components/CaseStudy/<project>/ — see CaseStudy.jsx's CASE_STUDIES
// map. A project id with no entry there, or with no full data file wired
// up, falls back to a "not published yet" page instead of a blank/broken
// route — that's the current placeholder state for any future project
// added here with only card fields filled in.
//
// To add a new project: copy the keg-and-barrel entry below as a template.
// A new full case study needs a data file + component + one line in
// CaseStudy.jsx's CASE_STUDIES map — this array alone is never enough to
// publish more than the grid card.

import kegAndBarrelHero from '../assets/images/projects/keg-and-barrel/hero.webp'
import virtualCoachCard from '../assets/images/projects/virtual-coach/virtual-coach-redesign-card.webp'
import estonia1944Cover from '../assets/images/projects/estonia-1944/cover.webp'

const projects = [
  {
    id: 'keg-and-barrel',
    title: 'Keg & Barrel Website Design',
    // Trimmed of the "built solo as unpaid freelance work" clause that
    // used to close this sentence — that fact now lives once, in
    // `responsibilities` below, instead of here and again in the case
    // study's Challenge chapter.
    description:
      'A from-scratch website design and build for a local sports pub, taken from competitive research through to a live, deployed site.',
    // Short, card-friendly version of the case study's problem statement —
    // same fact, condensed, not a new claim.
    problemStatement:
      'A local sports pub had no online presence — no way to see the menu or what was on before walking in.',
    role: 'UX/UI Designer',
    timeline: '9 weeks',
    tools: ['Notion', 'Miro', 'Figma', 'VS Code'],
    responsibilities:
      'Led solo, end to end — research through a live Vercel build — as unpaid freelance work.',
    heroImage: kegAndBarrelHero,
  },

  // Card/grid fields only, deliberately — the full case study lives in its
  // own data file (see the header comment above), including its own hero
  // metadata (role/tools), so this entry doesn't need role/timeline/tools/
  // responsibilities the way Keg & Barrel's does above.
  {
    id: 'virtual-coach',
    title: 'Virtual Coach',
    description:
      'A gamified nutrition-learning app exploring educational UX, gamification and user research — originally a four-person university project, later redesigned independently.',
    problemStatement: 'Turning nutrition education into an interactive learning journey.',
    heroImage: virtualCoachCard,
    heroImageAlt: 'Three redesigned Virtual Coach screens: Home on the left, Lessons in the centre, and Achievements on the right.',
  },
  {
    id: 'molos-waste',
    title: 'Rethinking Waste at Molos',
    description:
      'A design-for-social-impact project that turned field research at Limassol’s Molos waterfront into a short video concept about leaving shared lawns litter-free.',
    problemStatement: 'How can we encourage visitors to leave Molos’s lawns litter-free?',
  },
  {
    id: 'estonia-1944',
    title: 'Estonia 1944',
    description:
      'A choice-driven historical game prototype developed at Tallinn University, from museum research and branching story design to playtesting and iteration.',
    problemStatement: 'A historical game prototype shaped by player research.',
    role: 'Team member',
    timeline: 'November–December 2025',
    tools: ['FigJam', 'Figma', 'iMotions 10'],
    heroImage: estonia1944Cover,
  },
]

export default projects
