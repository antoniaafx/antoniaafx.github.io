// All narrative content + screen assets for the Virtual Coach case study.
// Kept separate from projects.js (which only carries the grid/homepage
// card fields) because this project's case study doesn't fit the generic
// overview/research/process/uiDesign/results/reflection shape the other
// projects use — see VirtualCoachCaseStudy.jsx for why it gets its own
// page rather than being forced into a shared renderer.
//
// Collaboration note: this was a four-person university group project.
// "I" is used for Antonia's personal design contribution (UI redesign,
// Coach V visual identity, interface decisions); "we" is used for
// collective project work (research, evaluation, group decisions). Do not
// flatten that distinction when editing this copy.
//
// Redesign note: the screens referenced below are Antonia's *independent*
// redesign, done after the academic project was complete — not the
// original Genially prototype. Only the "Testing the original prototype"
// section describes the original prototype; every other screen mention is
// the redesign unless stated otherwise.
//
// Research accuracy: the original evaluation had 13 participants. Every
// figure below is copied from that source data, not invented. Findings
// from section `testing` describe the *original prototype* specifically
// and must stay labelled as such — never attribute them to the redesign.

import vcHome from '../assets/images/projects/virtual-coach/home.png'
import vcLevels from '../assets/images/projects/virtual-coach/levels.png'
import vcLevel2 from '../assets/images/projects/virtual-coach/level-2.png'
import vcAchievements from '../assets/images/projects/virtual-coach/achievements.png'
import vcStreak from '../assets/images/projects/virtual-coach/streak.png'
import vcRecipes from '../assets/images/projects/virtual-coach/recipes.png'
import vcHabits from '../assets/images/projects/virtual-coach/habits.png'
import vcFriends from '../assets/images/projects/virtual-coach/FRIENDS.png'
import vcLeaderboard from '../assets/images/projects/virtual-coach/leaderboard.png'
import vcProfile from '../assets/images/projects/virtual-coach/profile.png'
import vcEditProfile from '../assets/images/projects/virtual-coach/edit-profile.png'
import vcLogin from '../assets/images/projects/virtual-coach/login.png'
import vcIntroduction from '../assets/images/projects/virtual-coach/coach-introduction.png'
import vcWelcome from '../assets/images/projects/virtual-coach/welcome.png'
import vcSplash from '../assets/images/projects/virtual-coach/splash.png'
import vcCard from '../assets/images/projects/virtual-coach/virtual-coach-card.png'

// ---------------------------------------------------------------------
// SCREENS — the real redesign screens, added to
// src/assets/images/projects/virtual-coach/. `width`/`height` are each
// file's real pixel dimensions (not arbitrary) — passed through to the
// rendered <img> so the browser can reserve the correct box before the
// image loads, preventing layout shift on a page with this many screens.
//
// `level-1.png` is intentionally not wired in here: it's labelled "Level
// 1: The Basics" but its task copy is an unedited copy of Level 2's
// Protein content (down to the same "prtotein" typo) — using it would
// visibly expose that mismatch. Level 2 already covers the "from lesson
// to challenge" story on its own.
//
// Login and Splash are registered but not currently referenced by any
// section — a normal login form and a splash screen don't carry
// design-thinking weight on their own. Recipes is also registered but not
// used: `recipes.png`'s meal-category descriptions are unfinished
// placeholder copy ("blah blah blah" under Breakfast/Lunch/Dinner/
// Snacks), which would read as broken UI if shown. All three are left in
// this registry rather than deleted — real screens from the redesign,
// genuine portfolio evidence even when not currently narrated on the
// page, and removing the export entries here wouldn't delete the
// underlying files anyway. Recipes in particular should be wired back in
// once its placeholder text is replaced with real copy.
//
// `xpProgress` has no `src` — no real asset currently shows the Levels+XP
// progress state on its own (Levels itself is already used elsewhere as
// the Building Progression's primary screenshot, so cropping it again
// here would just repeat that same screen rather than add evidence).
// PhoneScreen renders its built-in placeholder for any screen with no
// `src`, so this entry is a real, intentional asset slot, not a broken
// reference. TODO(Antonia): add the real screen at
// src/assets/images/projects/virtual-coach/xp-progress.png, then add
// `src`/`width`/`height` here to match.
// ---------------------------------------------------------------------
export const screens = {
  home: {
    src: vcHome,
    width: 390,
    height: 1771,
    alt: "Virtual Coach home screen showing a daily streak tracker, friends' progress, and quick links to Levels, Recipes and Habits.",
  },
  levels: {
    src: vcLevels,
    width: 390,
    height: 2265,
    alt: 'Virtual Coach Levels screen showing completed, current and locked nutrition learning levels, leading up to a final Boss Battle.',
  },
  level2: {
    src: vcLevel2,
    width: 390,
    height: 1839,
    alt: 'Virtual Coach Level 2: Protein screen showing the Watch, Compare, Recipe and Boss Battle task sequence.',
  },
  achievements: {
    src: vcAchievements,
    width: 390,
    height: 1263,
    alt: 'Virtual Coach Achievements screen showing level badges and earned or in-progress learning badges with progress toward each one.',
  },
  streak: {
    src: vcStreak,
    width: 390,
    height: 844,
    alt: 'Virtual Coach Streak screen showing a 1-day streak, a weekly progress row, and a Claim Reward button.',
  },
  recipes: {
    src: vcRecipes,
    width: 390,
    height: 844,
    alt: 'Virtual Coach Recipes screen showing Breakfast, Lunch, Dinner and Snacks meal categories.',
  },
  habits: {
    src: vcHabits,
    width: 390,
    height: 844,
    alt: 'Virtual Coach Habit Tracker showing completed and incomplete nutrition habits, with tabs for Nutrition, Learning and Goals.',
  },
  friends: {
    src: vcFriends,
    width: 390,
    height: 844,
    alt: 'Virtual Coach Friends screen showing a searchable friends list and pending friend requests.',
  },
  leaderboard: {
    src: vcLeaderboard,
    width: 390,
    height: 844,
    alt: "Virtual Coach Leaderboard screen showing local rankings and each friend's points.",
  },
  profile: {
    src: vcProfile,
    width: 390,
    height: 844,
    alt: "Virtual Coach Profile screen showing a user's avatar, followers and friends count.",
  },
  editProfile: {
    src: vcEditProfile,
    width: 390,
    height: 844,
    alt: 'Virtual Coach Edit Profile screen with name, username and password fields.',
  },
  login: {
    src: vcLogin,
    width: 390,
    height: 844,
    alt: 'Virtual Coach Login screen with username and password fields.',
  },
  introduction: {
    src: vcIntroduction,
    width: 390,
    height: 844,
    alt: "Coach V introducing itself and asking the user to introduce themselves before starting.",
  },
  welcome: {
    src: vcWelcome,
    width: 390,
    height: 844,
    alt: 'Coach V welcoming a returning user back by name.',
  },
  splash: {
    src: vcSplash,
    width: 390,
    height: 844,
    alt: 'Virtual Coach splash screen showing the Coach V logo mark.',
  },
  // Intentional placeholder — see the registry comment above.
  xpProgress: {
    alt: 'Virtual Coach Levels + XP progress screen (asset pending)',
  },
}

// ---------------------------------------------------------------------
// CONTENT
// ---------------------------------------------------------------------

export const hero = {
  title: 'Virtual Coach',
  subtitle: 'Turning nutrition education into an interactive learning journey.',
  role: 'Project Lead & Lead UX/UI Designer',
  focus: 'UX/UI Design · UX Research · Gamification',
  tools: 'Figma · FigJam · Genially · Google Forms',
  team: '4 students',
  // The finished three-phone composite (Profile/Achievements, daily
  // streak, Levels) also used as the project-grid card cover (see
  // projects.js) — one real pixel dimension (3:2), so its aspect-ratio
  // box matches the source exactly with no cropping.
  image: vcCard,
  imageAlt: 'Virtual Coach nutrition app shown across achievements, daily streak, and learning levels screens',
  imageWidth: 1536,
  imageHeight: 1024,
}

export const context = {
  intro: [
    'Virtual Coach began as a four-person university project exploring how interactive technology and gamification could make nutrition education easier to understand and more engaging.',
    'I served as Project Lead and Lead UX/UI Designer, leading the interface design and contributing extensively across research, user flows, prototyping, gamification, educational content, testing and evaluation.',
    "After completing the academic project, I independently returned to the concept and redesigned the interface to apply what I'd learned since.",
  ],
  // 6 → 3: "Original context", "Team" and "My role" are dropped — the
  // hero already states the team size (`hero.team`) and role
  // (`hero.role`), and "University group project" is already the first
  // sentence of `intro` above and the hero's own positioning badge. The 3
  // remaining facts are the ones not already stated elsewhere on this
  // page.
  facts: [
    { label: 'Original prototype', value: 'Genially' },
    { label: 'Current redesign', value: 'Figma' },
    { label: 'Evaluation', value: '13 participants' },
  ],
}

export const challenge = {
  body: 'Nutrition information can be difficult to understand and even harder to translate into everyday habits. We explored whether nutrition education could become more approachable by combining learning with interactive, gamified experiences.',
  question:
    'How might we make learning about nutrition feel less like studying and more like progressing through an experience?',
  objectives: [
    { label: 'Understand', body: 'Recognise key macronutrients and the roles they play.' },
    { label: 'Balance', body: 'Understand why different food groups matter within a balanced diet.' },
    { label: 'Identify', body: 'Categorise foods and distinguish healthier choices.' },
  ],
}

export const users = {
  intro:
    'We developed two personas to ground the design in real behavioural differences rather than a single, generic user.',
  personas: [
    {
      label: 'Persona direction 1',
      title: 'Balancing everyday life',
      points: ['Nutrition goals', 'Family responsibilities', 'Limited preparation time', 'Social situations', 'Convenience'],
    },
    {
      label: 'Persona direction 2',
      title: 'Building healthier habits',
      // 4 → 3 points: the fourth item ("Building healthier habits")
      // duplicated the persona title verbatim, adding nothing beyond it.
      points: ['Sugar cravings', 'Motivation', 'Consistency'],
    },
  ],
  needsIntro: 'Across both directions, the same underlying needs kept surfacing:',
  needs: [
    'Practical meal guidance',
    'Understandable nutrition education',
    'Motivation',
    'Progress visibility',
    'Habit support',
    'Flexible choices',
    'Personalisation',
  ],
}

// Unchanged data — now rendered inside ONE section ("What the research
// told me") together with `decisions` below, instead of two separate
// sections doing the same evidence-to-decision job in two different
// visual languages back-to-back. See VirtualCoachCaseStudy.jsx.
export const research = {
  intro:
    'We evaluated the concept with 13 participants before building the prototype. Rather than reporting every result, these are the findings that connected most directly to product decisions.',
  stats: [
    {
      value: '46.2%',
      label: 'of participants selected meal suggestions as the most useful potential feature.',
      note: '→ Helped support the Recipes direction.',
    },
    {
      value: '11 of 13',
      label: 'participants reported no previous experience with nutrition applications.',
      note: '→ Reinforced the need for approachable, guided onboarding.',
    },
    {
      value: 'Varied needs',
      label: 'Participants mentioned allergies, lactose intolerance and food preferences.',
      note: '→ Highlighted the importance of future personalisation and dietary filtering.',
    },
  ],
}

export const decisions = {
  // Simplified now that the mapping below marks the one design-goal row
  // directly (see EvidenceResponse's `flag`/footnote) — this no longer
  // needs to explain the marking mechanism itself, only the fact.
  intro: 'Most of the mechanisms below came directly from a survey response; one reflects a broader strategy we set for sustaining engagement.',
  pairs: [
    { top: 'Insight', topText: 'Users wanted practical meal guidance.', bottomText: 'Recipes' },
    { top: 'Insight', topText: 'Nutrition information needed to feel approachable.', bottomText: 'Guided learning with Coach V' },
    { top: 'Insight', topText: 'Users needed support beyond passive information.', bottomText: 'Habits + practical tasks' },
    {
      top: 'Design goal',
      topText: 'Maintain motivation throughout learning.',
      bottomText: 'Levels + XP + achievements + streaks + boss battles',
    },
  ],
}

// `steps` (the onboarding-questions sequence) removed — it used to render
// as a separate written line above the flow diagram in "Mapping the
// experience", duplicating the diagram's own onboarding sequence at a
// different level of detail. That detail now lives inline on the
// diagram's own Coach V node instead (see VirtualCoachUserFlow.jsx's
// `onboarding` array) — one flow, not two shown side by side.
export const flow = {
  intro: 'Before building the prototype, we mapped the application flow in FigJam.',
}

// Unchanged data shape — `loop` renders alone in "Designing how users
// learn" (06); `levelsIntro`/`levelsList`/`levelsCallouts` render in
// "Building progression" (07). Splitting these into two sections is a
// composition change (see VirtualCoachCaseStudy.jsx), not a data change.
export const learningSystem = {
  intro: 'Every level in Virtual Coach follows the same underlying loop — the logic behind the product, independent of any single screen.',
  // Chapter-level intro for "Designing for motivation" (07) — the chapter
  // heading that now sits above Building progression/Motivation
  // mechanics/Supporting the core loop as one subsection each, replacing
  // "Building progression" as the chapter title (that name now only
  // describes its own first subsection — see `levelsIntro` below, which
  // moved down to match). Distinct from `intro` above, which stays the
  // subtitle for the separate "Designing how users learn" chapter.
  motivationIntro: 'Progression, rewards and supporting features work together to give users reasons to keep learning.',
  loop: [
    { label: 'Learn', description: 'Educational content and interactive video introduce the concept.' },
    { label: 'Practice', description: 'A mini-game reinforces it.' },
    { label: 'Apply', description: 'A real-world task connects it to everyday choices.' },
    { label: 'Test', description: 'A Boss Battle checks understanding.' },
    { label: 'Reward', description: 'XP, stars and progress mark completion.' },
  ],
  // Was the chapter-level subtitle when "Building progression" was the
  // chapter title; now the "Building progression" SUBSECTION's own intro
  // instead, one level down.
  levelsIntro: 'The learning experience is structured into six major levels, each building on the last.',
  levelsList: ['The Basics', 'Protein', 'Fats', 'Carbohydrates', 'Fiber', 'Water'],
  levelsCallouts: [
    'Visible progression',
    'Completed, current and locked states',
    'Star performance',
    'Coach V guidance throughout',
    'A final Boss Battle to close the path',
  ],
}

// `detailCrops` (Learn/Apply/Test mini-gallery captions) removed — the
// three small crops they described repeated ground already covered by
// `steps` below, the learning loop, and the full Level 2 screen itself.
// The underlying screen asset (`screens.level2`) is untouched and still
// rendered once, at full size, in VirtualCoachCaseStudy.jsx.
export const lesson = {
  intro: 'Level 2: Protein demonstrates the learning architecture particularly well — moving well beyond passive consumption.',
  steps: [
    { label: 'Watch', description: 'Learn the concept.' },
    { label: 'Compare', description: 'Use "This or That" to actively identify the higher-protein option.' },
    { label: 'Apply', description: 'Find a real recipe high in protein.' },
    { label: 'Battle', description: 'Complete the Protein Boss challenge.' },
    { label: 'Progress', description: 'Earn XP and continue through the learning journey.' },
  ],
}

export const coachV = {
  subtitle: 'A guide through the learning journey.',
  intro: "Coach V isn't just a mascot layered on top of the interface — I designed it to carry specific functional jobs throughout the experience:",
  roles: [
    'Welcome users',
    'Introduce the experience',
    'Guide progression',
    'Communicate encouragement',
    'Celebrate streaks',
    'Contextualise learning',
  ],
  // 3 → 2: the Streak screen no longer appears here — it now appears once,
  // in Building Progression, where it belongs alongside the rest of the
  // progression system rather than being shown a second time to illustrate
  // "celebration." Coach V's celebratory role is still stated in `roles`
  // above ("Celebrate streaks"), in text, per the approved Phase 1 rule.
  states: [
    { key: 'welcome', caption: 'Welcome' },
    { key: 'introduction', caption: 'Guide' },
  ],
}

// Unchanged data. `drivers` + `social` render together in "Building
// progression" (07) now; `achievementsExamples` renders there too, folded
// into the Mastery driver as a supporting detail instead of its own
// full sub-section.
export const motivation = {
  intro: 'Four mechanisms work together to keep the learning experience motivating.',
  drivers: [
    { label: 'Consistency', title: 'Daily streak', body: 'Encourages users to return.' },
    { label: 'Progress', title: 'Levels + XP', body: 'Makes advancement visible.' },
    { label: 'Mastery', title: 'Achievements', body: 'Rewards specific accomplishments.' },
    { label: 'Challenge', title: 'Boss Battles', body: 'Turns assessment into a milestone.' },
  ],
  achievementsExamples: [
    'Protein Master',
    'Quiz Whiz',
    'Meal Builder',
    'Balanced Plate',
    'Video Learner',
    'Consistency Champ',
    'Nutrition Nerd',
    'Top 3',
  ],
}

// `items[0]` (Recipes) is registered but not currently rendered anywhere
// on the page — `intro` above it is likewise unused; both predate the
// current "Building progression" composition and are left as-is here
// since cleaning up unused data isn't part of this pass. `items[1]`
// (Habit Tracker) is the one field this export actually drives: one half
// of "Building progression"'s third subsection, "Supporting the core
// loop" (see VirtualCoachCaseStudy.jsx) — the heading text itself is
// kept as the original "Supporting the core loop" (a rename to
// "Extending the experience" was tried in this same pass and then
// explicitly reverted), but the subsection got a real heading treatment
// and `sectionIntro` to match Motivation Mechanics' own presence, and
// its layout was rebuilt from cramped screenshot+text pairs into two
// spacious feature columns (screenshot, then text below). `category` is
// the small eyebrow rendered above each feature's title. `body`
// shortened from "Supports everyday actions related to nutrition,
// learning and personal goals." — same claim, tighter, so the two-column
// composition doesn't stretch tall next to Leaderboard's shorter text.
export const beyondLesson = {
  intro: 'Nutrition knowledge becomes more useful when users can connect it to everyday behaviour.',
  heading: 'Supporting the core loop',
  sectionIntro:
    "Learning wasn't limited to completing levels. Two supporting features extended it into everyday behaviour and social motivation.",
  items: [
    { label: 'Recipes', body: 'Turns nutrition guidance into practical meal inspiration.' },
    {
      label: 'Habit Tracker',
      category: 'Everyday behaviour',
      body: 'Extends learning into practical nutrition habits and personal goals.',
    },
  ],
}

// Folds into "Building progression" (07)'s "Supporting the core loop"
// subsection (see VirtualCoachCaseStudy.jsx) as the Leaderboard feature's
// own category/title/body. `intro` shortened from the original two-
// sentence paragraph ("The concept also explored social motivation
// through friends, shared progress, and local, global and friend-based
// ranking. An optional comparison with others — not every user is
// motivated by competition, so this sits alongside the other mechanisms
// rather than replacing them.") — same core idea (friends/shared
// progress/rankings, framed as optional), condensed to one sentence so it
// reads as a short feature description rather than a paragraph next to a
// much shorter Habit Tracker one.
export const social = {
  category: 'Social motivation',
  title: 'Leaderboard',
  intro: 'Explores optional competition through friends, shared progress and rankings.',
}

export const testing = {
  badge: 'Original academic prototype · 13 participants',
  intro:
    'The following findings came from testing the original academic prototype, not the independent UI redesign shown throughout this case study.',
  stats: [
    { value: '76.9%', label: 'rated the explanation of macronutrients as very or completely clear.' },
    { value: '61.5%', label: 'rated the mini-games as helping their understanding "very much," based on the original response scale.' },
    { value: '53.8%', label: 'reported that the experience had a significant influence on their dietary behaviour.' },
  ],
  note: 'Figures reflect self-reported participant ratings, not measured outcomes.',
  limitationsHeading: "What the evaluation couldn't tell us",
  limitations: [
    'Only 13 participants',
    'A broad age range',
    'Heavy reliance on self-reported data',
    "Some pre/post questions didn't measure identical constructs",
    'Limited behavioural observation',
    'No long-term retention measurement',
  ],
}

// Unchanged data. Now rendered inside the SAME section as `testing` above
// (10 — "Testing the original prototype") instead of its own separate
// "Where the original prototype fell short" section, so the case study
// makes its methodological point once, clearly, instead of running two
// visually similar "here's what was wrong" sections back to back.
export const prototypeLimitations = {
  intro:
    "The original prototype was built in Genially. Genially let us build an interactive learning experience, but it couldn't support several planned data-driven features.",
  pairs: [
    { designed: 'Habit tracking', limitation: 'No persistent user data' },
    { designed: 'Leaderboard', limitation: 'No dynamic database' },
    { designed: 'Personalised recipes', limitation: 'Limited dynamic input' },
  ],
  extra: [
    'Persistent login/account data',
    'A real user database',
    'Functional streak tracking',
    'Adding personal recipes',
    'Fully functional recipe search',
    'Dynamic dietary filters',
  ],
}

export const revisit = {
  body: [
    'The original project gave me the opportunity to explore educational UX, gamification and user evaluation.',
    "After completing it, I returned to Virtual Coach independently. Rather than treating the original prototype as finished, I used what I'd learned since to reconsider the interface and create a more consistent, intentional mobile experience.",
    'The screens shown throughout this case study represent this independent redesign unless labelled otherwise.',
  ],
  then: {
    label: 'Then · Academic prototype',
    items: ['Genially', 'Platform-constrained interactions', 'Early UX/UI system', 'Limited data functionality', 'Initial evaluation'],
  },
  now: {
    label: 'Now · Independent redesign',
    items: ['Figma', 'Refined interface system', 'Clearer hierarchy', 'Stronger visual consistency', 'Product thinking informed by reflection'],
  },
}

// Rebuilt from a single dominant-anchor + two small supporting screens
// into a four-screen showcase at one consistent scale — the previous
// "one giant Home + two tiny supporting screens" hierarchy read as three
// unrelated screenshots on a canvas rather than a deliberate system, and
// this section's job is specifically to show that the redesign carries
// consistently across different areas of the product, not to single one
// screen out as more important. Four distinct facets, not four random
// screens: Home (overview), Levels (the learning system), Profile
// (identity), Friends (social) — each already introduced earlier in the
// case study in some form, but none shown here the same way (see each
// screen's own crop in VirtualCoachCaseStudy.jsx). Habits was left out
// deliberately — it's the most recently and most fully shown screen
// (two chapters up, in "Supporting the core loop"), so including it here
// too would repeat rather than add a new facet. Recipes was ruled out
// again for the same reason as before: `recipes.png`'s meal-category
// copy is unfinished placeholder text ("blah blah blah"), which would
// visibly undercut the section meant to be the case study's visual
// payoff. `sublabel` is optional orientation, not another explanation —
// one line, no paragraph. Crop windows (section-specific presentation,
// not case-study content) live in VirtualCoachCaseStudy.jsx alongside
// the other screen-crop decisions, the same pattern `mechanicRows` uses.
export const showcase = {
  intro: 'A closer look at the independent redesign across the product.',
  screens: [
    { key: 'home', label: 'Home', sublabel: 'Entry & overview' },
    { key: 'levels', label: 'Levels', sublabel: 'Learning journey' },
    { key: 'profile', label: 'Profile', sublabel: 'Progress & identity' },
    { key: 'friends', label: 'Friends', sublabel: 'Social motivation' },
  ],
}

// 7 → 4. The dropped items' substance isn't deleted — it's folded into
// the closest remaining theme:
//   "Gamification" (XP/stars/badges/streaks/leaderboard comprehension)
//     → folded into Usability
//   "Motivation" (which mechanisms encourage return) and
//   "Learning retention" (recall after days/weeks)
//     → folded into Learning flow
export const nextSteps = {
  intro: "The independent redesign hasn't been validated with users yet — these are the questions I'd want to answer first.",
  items: [
    { label: 'Navigation', body: 'Can users easily find and continue their current lesson?' },
    {
      label: 'Learning flow',
      body: 'Do users understand Learn → Practice → Apply → Test → Reward — and which mechanisms genuinely encourage them to return, or help them recall key concepts after days or weeks?',
    },
    {
      label: 'Usability',
      body: 'Where do users hesitate or make mistakes — including whether they understand the difference between XP, stars, badges, streaks and leaderboard points?',
    },
    { label: 'Accessibility', body: 'Can the interface support different visual, motor and cognitive needs?' },
  ],
}

export const reflection = {
  challenges:
    'Leading a four-person academic project while also owning the UX/UI meant balancing group decision-making with a clear, consistent design direction — not always straightforward when research, content and design were moving at the same time.',
  learned:
    "Virtual Coach taught me that designing an educational experience isn't simply about presenting information clearly. Motivation, feedback, progression and interaction all influence how users engage with learning. Revisiting the project later also let me see earlier design and research decisions more critically, and apply what I'd learned since.",
  improve:
    'Revisiting Virtual Coach reminded me that design is rarely finished. As my understanding of UX grew, so did my ability to question earlier decisions, identify limitations and design with greater intention.',
}
