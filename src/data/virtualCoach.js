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
// original Genially prototype. References to the original prototype are
// labelled separately from the redesign and its screens.
//
// Research accuracy: the original evaluation had 13 participants. Every
// figure below is copied from that source data, not invented. Findings
// from section `testing` describe the *original prototype* specifically
// and must stay labelled as such — never attribute them to the redesign.

import vcHome from '../assets/images/projects/virtual-coach/homepage.png'
import vcLevels from '../assets/images/projects/virtual-coach/lessons.png'
import vcLevel2 from '../assets/images/projects/virtual-coach/level_2.png'
import vcAchievements from '../assets/images/projects/virtual-coach/achievements.png'
import vcStreak from '../assets/images/projects/virtual-coach/streaks.png'
import vcRecipes from '../assets/images/projects/virtual-coach/recipes.png'
import vcHabits from '../assets/images/projects/virtual-coach/habits.png'
import vcFriends from '../assets/images/projects/virtual-coach/FRIENDS.png'
import vcLeaderboard from '../assets/images/projects/virtual-coach/leaderboard.png'
import vcProfile from '../assets/images/projects/virtual-coach/profile.png'
import vcEditProfile from '../assets/images/projects/virtual-coach/edit_profile.png'
import vcLogin from '../assets/images/projects/virtual-coach/login.png'
import vcIntroduction from '../assets/images/projects/virtual-coach/introduction_3.png'
import vcOnboardingGoals from '../assets/images/projects/virtual-coach/introduction_4.png'
import vcWelcome from '../assets/images/projects/virtual-coach/introduction_1.png'
import vcSplash from '../assets/images/projects/virtual-coach/splash.png'
import vcCard from '../assets/images/projects/virtual-coach/virtual-coach-card.png'
import vcStoryboard from '../assets/images/projects/virtual-coach/Micro-Storyboard_ Virtual Coach.png'
import vcNormal from '../assets/images/projects/virtual-coach/normal_vc.png?no-inline'
import vcDetermined from '../assets/images/projects/virtual-coach/determined_vc.png?no-inline'
import vcHappy from '../assets/images/projects/virtual-coach/happy_vc.png?no-inline'
import vcExcellent from '../assets/images/projects/virtual-coach/excellent_vc.png?no-inline'
import vcGoodTry from '../assets/images/projects/virtual-coach/goodTry_vc.png?no-inline'
import vcPleased from '../assets/images/projects/virtual-coach/pleased_vc.png?no-inline'

// ---------------------------------------------------------------------
// SCREENS — the real redesign screens, added to
// src/assets/images/projects/virtual-coach/. `width`/`height` are each
// file's real pixel dimensions (not arbitrary) — passed through to the
// rendered <img> so the browser can reserve the correct box before the
// image loads, preventing layout shift on a page with this many screens.
//
// Level 1 stays out of the gallery because its Basics screen still uses
// Protein activity copy. Recipes contains unfinished descriptions.
// Login, Splash and Edit Profile are available as unused redesign exports.
export const screens = {
  home: {
    src: vcHome,
    width: 390,
    height: 1192,
    alt: 'Virtual Coach Home screen showing the current Protein level, a two-day streak, and weekly lesson and XP totals.',
  },
  levels: {
    src: vcLevels,
    width: 390,
    height: 2492,
    alt: 'Virtual Coach Lessons screen showing the path from completed and current levels to locked nutrition lessons and the final Boss Battle.',
  },
  level2: {
    src: vcLevel2,
    width: 390,
    height: 942,
    alt: 'Virtual Coach Level 2: Protein screen showing two completed activities, Protein Recipe with a 30 XP reward, and the locked Protein Boss activity.',
  },
  achievements: {
    src: vcAchievements,
    width: 390,
    height: 1498,
    alt: 'Virtual Coach Achievements screen showing level badges and earned or in-progress learning badges with progress toward each one.',
  },
  streak: {
    src: vcStreak,
    width: 390,
    height: 844,
    alt: 'Virtual Coach Streak screen showing a two-day streak, a weekly progress row, and a Claim Reward button for 20 XP.',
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
    alt: 'Virtual Coach Habit Tracker showing 25 percent completion, two pending nutrition habits, and a completed water habit.',
  },
  friends: {
    src: vcFriends,
    width: 390,
    height: 844,
    alt: 'Virtual Coach Friends screen showing search, the Add Friend action, a Requests area, and a list of friends.',
  },
  leaderboard: {
    src: vcLeaderboard,
    width: 390,
    height: 844,
    alt: 'Virtual Coach Leaderboard screen showing Local, Global and Friends tabs, a podium, and ranked point totals.',
  },
  profile: {
    src: vcProfile,
    width: 390,
    height: 1182,
    alt: 'Virtual Coach Profile screen showing a user avatar, friend count, weekly performance, achievements and personal goals.',
  },
  editProfile: {
    src: vcEditProfile,
    width: 390,
    height: 843,
    alt: 'Virtual Coach Edit Profile screen with photo, display name, username, password and birthday settings.',
  },
  login: {
    src: vcLogin,
    width: 390,
    height: 844,
    alt: 'Virtual Coach Login screen with username and password fields, password recovery, and a Sign Up link.',
  },
  introduction: {
    src: vcIntroduction,
    width: 390,
    height: 844,
    alt: 'Coach V guiding a new user to choose goals for their plan.',
  },
  onboardingGoals: {
    src: vcOnboardingGoals,
    width: 390,
    height: 844,
    alt: 'Virtual Coach onboarding screen for selecting health and wellness goals, including energy, digestion, and sleep.',
  },
  welcome: {
    src: vcWelcome,
    width: 390,
    height: 844,
    alt: 'Coach V welcoming a new user and inviting them to introduce themselves.',
  },
  splash: {
    src: vcSplash,
    width: 390,
    height: 844,
    alt: 'Virtual Coach splash screen showing the Coach V logo mark.',
  },
}

// ---------------------------------------------------------------------
// CONTENT
// ---------------------------------------------------------------------

export const hero = {
  title: 'Virtual Coach',
  subtitle: 'Turning nutrition education into an interactive learning journey.',
  role: 'Lead UX/UI Designer',
  focus: 'UX/UI Design · UX Research · Gamification',
  tools: 'Figma · FigJam · Genially · Google Forms',
  team: '4 students',
  attribution: 'My team built and evaluated the original prototype in Genially. I later redesigned the interface independently in Figma.',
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
    'I served as Lead UX/UI Designer, leading the interface design and contributing extensively across research, user flows, prototyping, gamification, educational content, testing and evaluation.',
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
  diagram: {
    src: vcStoryboard,
    alt: 'Home Page branches to Community, Levels, Recipes, Habits, and Profile.',
    width: 3304,
    height: 1330,
  },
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
  // Representative Y coordinates in lessons.png, in visual reading order.
  levelsCallouts: [
    { text: 'Coach V guidance throughout', imageY: 170 }, // Coach V speech bubble
    { text: 'Visible progression', imageY: 542 }, // Current Protein level progress bar
    { text: 'Star performance', imageY: 890 }, // The Basics stars on the path
    { text: 'Completed, current and locked states', imageY: 1320 }, // First locked stage
    { text: 'A final Boss Battle to close the path', imageY: 2310 }, // Final badge and label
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
  expressions: [
    { src: vcNormal, alt: 'Coach V with open eyes and a small smile', caption: 'Normal' },
    { src: vcDetermined, alt: 'Coach V with angled eyebrows and an open mouth', caption: 'Determined' },
    { src: vcHappy, alt: 'Coach V smiling with closed eyes', caption: 'Happy' },
    { src: vcExcellent, alt: 'Coach V with gold stars for eyes', caption: 'Excellent' },
    { src: vcGoodTry, alt: 'Coach V with closed eyes, an open mouth, and two marks on its forehead', caption: 'Good Try' },
    { src: vcPleased, alt: 'Coach V with closed eyes and a wide smile', caption: 'Pleased' },
  ],
  states: [
    { key: 'welcome', caption: 'Welcome' },
    { key: 'introduction', caption: 'Guide' },
    { key: 'onboardingGoals', caption: 'Choose goals' },
  ],
}

// Unchanged data. `drivers` + `social` render together in "Building
// progression" (07) now; `achievementsExamples` renders there too, folded
// into the Mastery driver as a supporting detail instead of its own
// full sub-section.
export const motivation = {
  intro: 'Four mechanisms work together to keep the learning experience motivating.',
  drivers: [
    { label: 'Consistency', title: 'Daily streak', body: 'Encourages learners to build a consistent routine by returning each day to keep their streak going.' },
    { label: 'Progress', title: 'Levels + XP', body: 'Makes progress visible as learners complete lessons, earn XP, and advance through levels.' },
    { label: 'Mastery', title: 'Achievements', body: 'Recognises mastery with badges for specific accomplishments.' },
    { label: 'Challenge', title: 'Boss Battles', body: 'Adds a final challenge that turns assessment into a milestone.' },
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
      body: 'Helps learners turn nutrition lessons into everyday habits by setting personal goals and tracking their progress.',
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
  title: 'Leaderboard',
  intro: 'Lets learners compare their progress with friends and use rankings as an optional way to stay motivated.',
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
