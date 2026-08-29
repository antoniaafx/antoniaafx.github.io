import Section from '../../Section'
import Container from '../../Container'
import SectionTitle from '../../SectionTitle'
import Timeline from '../../Timeline'
import ReflectionSection from '../ReflectionSection'
import ContactCta from '../../ContactCta'
import VirtualCoachHero from './VirtualCoachHero'
import ImagePlaceholder from '../../ImagePlaceholder'
import PhoneScreen from './PhoneScreen'
import StatCallout from './StatCallout'
import EvidenceResponse from './EvidenceResponse'
import {
  context,
  challenge,
  users,
  research,
  decisions,
  flow,
  learningSystem,
  lesson,
  coachV,
  motivation,
  beyondLesson,
  social,
  testing,
  prototypeLimitations,
  revisit,
  showcase,
  nextSteps,
  reflection,
  screens,
} from '../../../data/virtualCoach'

// Section order (Hero → Where it started → The challenge → Understanding
// the users → What the research told me → Mapping the experience →
// Designing how users learn → Building progression → From lesson to
// challenge → Meet Coach V → Testing the original prototype → Revisiting
// Virtual Coach → The redesigned interface → What I'd test next →
// Reflection / Contact) follows the chronology documented at the top of
// virtualCoach.js: everything through "Testing the original prototype" is
// the original academic project, "Revisiting Virtual Coach" is the pivot,
// everything after is the independent redesign. No numbered chapter
// eyebrows ("01 — Where It Started" etc.) — a strong heading doesn't need
// a counter to read as a new chapter; that job belongs to typography,
// spacing and the background rhythm below, matching Keg & Barrel's own
// chapters.
//
// Every chapter (Hero through ContactCta) uses `spacing="chapter"` (see
// Section.jsx) — 192px (desktop) / 128px (mobile) combined chapter-to-
// chapter gap, not the sitewide `py-20 sm:py-28` default's 224px/160px;
// Keg & Barrel shares this same rhythm, not a Virtual-Coach-specific
// value. Background alternates by narrative beat, not every single
// section: Challenge + Understanding the users share a background (both
// "framing the problem"), Research + Mapping + Designing how users learn
// share one (all three are "the structural/learning-model phase" — the
// Learning loop moved from grouping with Building progression to
// grouping with Mapping the experience instead, per the full-page rhythm
// audit: Designing for motivation grew into a substantial 3-subsection
// chapter, and sharing a background with the Learning loop section above
// it left ~3,496px of unbroken background before any reset, the longest
// run on the page), From lesson to challenge + Meet Coach V share one
// (both "design in action"), What I'd test next + Reflection share the
// closing background. Designing for motivation stands alone on its own
// background specifically so it begins on a visibly fresh one rather
// than inheriting a long run — it's the one chapter-level background
// that doesn't pair with a neighbour, and that's deliberate, not a gap in
// the alternation. Chapter heading → first content block: no subtitle →
// mt-10 (Where it started, The challenge, Revisiting Virtual Coach);
// subtitle present → mt-12 everywhere else, since the reader has already
// read one paragraph before the next content block. Two deliberate
// mt-14 exceptions: the redesigned interface's climax visual (mt-14
// sm:16, matching Keg & Barrel's own Final Website climax spacing), and
// Designing for motivation's own chapter-intro → first-subsection gap
// (mt-14, see section 07's own comment) — a major parent chapter
// introducing its first child subsection needs more separation than an
// ordinary heading → content block does, the same reasoning as the
// climax exception just for a structural reason instead of a visual one.
//
// Subsection headings (persona titles, "Testing the original prototype"'s
// two sub-headings, etc.) use one shared `font-sans font-medium
// tracking-normal text-ink` h3 treatment — same tier Keg & Barrel's own
// subsections use. The "content block → next sub-topic" transition
// (`border-t border-line pt-10`) is a uniform `mt-14` everywhere it
// appears. Sections with both a heading and a body block ("What the
// research told me", "Building progression") use one shared `content`
// Container for both rather than splitting `content` (heading) from
// `wide` (body) — those two width tokens center independently, so
// splitting them drifts the body ~16px left of the heading above
// ~1184px. Mapping the experience, Designing how users learn, and The
// redesigned interface keep their own `wide`/`breakout` Containers —
// genuine large-visual sections with no stray paragraph that could drift.
function Dot() {
  return <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted" aria-hidden="true" />
}

function DotList({ items, textColor = 'text-ink-soft' }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className={`flex gap-2 ${textColor}`}>
          <Dot />
          {item}
        </li>
      ))}
    </ul>
  )
}

// Five steps arranged in a circle (desktop/tablet) — this content is a
// LOOP (Reward feeds back into the next level's Learn step), so a linear
// Timeline is the wrong shape for it even in its own section. Positions
// are plain trigonometry (no library): step
// 0 at the top, evenly spaced clockwise. The circle and its connectors are
// aria-hidden — decorative — while the step labels themselves are real,
// readable text at every breakpoint, and a single caption below (not
// hidden) states the loop-back relationship in words for anyone who can't
// see or infer it from the shape. Mobile drops the circle for a vertical
// numbered sequence with an explicit "loops back" marker at the end,
// rather than shrinking the circle to the point of being unreadable.
function LearningLoopDiagram({ steps }) {
  const n = steps.length
  const radius = 38
  const angleOf = (index) => (index / n) * 2 * Math.PI - Math.PI / 2

  // Five real SVG arcs, not five CSS triangles positioned near a separate
  // CSS circle — the previous version computed each arrowhead's midpoint
  // angle and rotation independently of the circle it was meant to sit
  // on, which is exactly why the triangles read as floating nearby
  // instead of belonging to the connector. Each arc runs on the SAME
  // r=34 circle the visual guide traces (34 = 50 - 16, matching the old
  // `inset-[16%]` circle exactly, so "circle diameter" is unchanged),
  // with `marker-end` carrying the arrowhead. SVG computes the marker's
  // tangent/rotation itself (`orient="auto"`) from the path's own
  // direction at that endpoint — no manual trig for rotation, only for
  // the endpoints themselves.
  //
  // `angularPad`: an earlier version ran each arc from node i's own angle
  // to node i+1's exactly, with zero gap — visually that put the
  // arrowhead's tip right at the next node's own angular position, close
  // enough to its radius-38 card to read as touching/overlapping it
  // instead of pointing at it from a clear distance. Trimming each arc's
  // start/end by this padding (in radians) pulls both ends in from the
  // node badges on either side of it, so every arrow now has visible
  // clearance from the card it starts near and terminates before the
  // card it points to, rather than running edge-to-edge underneath both.
  const arcRadius = 34
  const angularPad = 0.22
  const pointAt = (angle) => ({ x: 50 + arcRadius * Math.cos(angle), y: 50 + arcRadius * Math.sin(angle) })
  const arcs = steps.map((_, index) => {
    const start = pointAt(angleOf(index) + angularPad)
    const end = pointAt(angleOf(index + 1) - angularPad)
    return {
      key: `${index}`,
      d: `M ${start.x} ${start.y} A ${arcRadius} ${arcRadius} 0 0 1 ${end.x} ${end.y}`,
    }
  })

  return (
    <div>
      {/* max-w-xs/md:max-w-sm → max-w-sm/md:max-w-md (320→384px,
          384→448px — a ~20% increase at each step) and node width
          w-24/md:w-28 → w-28/md:w-32 (96→112px, 112→128px, ~17%): this
          is a genuine UX/product model, not a decorative aside, and it
          was reading as a small graphic in a wide `Container size="wide"`
          column. sm:block-only, so mobile (the separate numbered-list
          treatment below) is completely unaffected by either change.
          The SVG below replaces the old CSS dashed-circle guide entirely
          — the five arcs it draws already trace that same circle, so a
          separate circle underneath would just double the same line.
          The step numbers and the caption below still carry the real,
          accessible sequence/loop information — the SVG itself, like the
          "↻" glyph, is aria-hidden. */}
      <ol className="relative mx-auto hidden aspect-square max-w-sm list-none sm:block md:max-w-md">
        {/* The dashed arc stays thin/muted (stroke-only, text-ink-muted/60,
            unchanged), but the arrowhead is a SEPARATE, more-defined
            element on top of it: its own `fill-ink` (full-strength ink,
            not the muted/60% the arc uses) so direction reads at a
            glance without thickening the connector line itself.
            `orient="auto"` still derives the arrowhead's rotation from
            the path's own tangent at that endpoint — it sits on the arc,
            not floating near it.
            `markerUnits="userSpaceOnUse"`: SVG markers default to
            `markerUnits="strokeWidth"`, meaning `markerWidth`/
            `markerHeight` are silently multiplied by the STROKE WIDTH of
            the path using them — confirmed live (`marker.markerUnits`
            read back as the strokeWidth default). With `strokeWidth
            ="0.85"`, a `markerWidth` of 5 was actually rendering at
            5 × 0.85 ≈ 4.25 user units, ~15% smaller than intended and
            exactly the kind of quiet shrink that reads as "still hard to
            see" without any single value looking obviously wrong.
            `userSpaceOnUse` makes `markerWidth`/`markerHeight` absolute
            units in the SVG's own 0–100 coordinate space instead — fully
            decoupled from the connector's stroke width, so the arrowhead
            can be sized for visibility on its own terms. */}
        <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
          <defs>
            <marker
              id="loop-arrowhead"
              viewBox="0 0 8 8"
              refX="6.3"
              refY="4"
              markerWidth="5.5"
              markerHeight="5.5"
              markerUnits="userSpaceOnUse"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 Z" className="fill-ink" />
            </marker>
          </defs>
          {arcs.map((arc) => (
            <path
              key={arc.key}
              d={arc.d}
              fill="none"
              className="stroke-ink-muted/60"
              strokeWidth="0.85"
              strokeDasharray="2 2"
              strokeLinecap="round"
              markerEnd="url(#loop-arrowhead)"
            />
          ))}
        </svg>
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[6%] -translate-x-1/2 text-xl text-ink-muted">
          ↻
        </div>
        {steps.map((step, index) => {
          const angle = angleOf(index)
          const left = 50 + radius * Math.cos(angle)
          const top = 50 + radius * Math.sin(angle)
          return (
            <li
              key={step.label}
              className="absolute w-28 -translate-x-1/2 -translate-y-1/2 text-center md:w-32"
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              <div className="rounded-control border border-line bg-paper px-2.5 py-2 shadow-soft">
                <span className="text-caption font-medium uppercase tracking-wide text-accent-dark">{index + 1}</span>
                <p className="mt-0.5 font-display text-sm font-semibold text-ink">{step.label}</p>
              </div>
            </li>
          )
        })}
      </ol>

      <ol className="max-w-md list-none space-y-0 sm:hidden">
        {steps.map((step, index) => (
          <li key={step.label} className="flex gap-4">
            <div className="flex flex-col items-center">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-paper">
                {index + 1}
              </span>
              {index < n - 1 && <span aria-hidden="true" className="mt-1 w-px flex-1 bg-line" />}
            </div>
            <div className="pb-6">
              <p className="font-semibold text-ink">{step.label}</p>
              <p className="mt-1 text-ink-soft">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>

      {/* mt-4 → mt-3 sm:mt-2.5, and centred/width-matched to the circle
          at sm+ (was a plain left-aligned paragraph spanning the full
          `wide` column regardless of the circle's own width above it —
          reading as an unrelated footnote rather than part of the model
          it's describing). Mobile keeps its original left-aligned
          treatment, matching the numbered list above it. */}
      <p className="mt-4 text-sm text-ink-muted sm:mx-auto sm:mt-2.5 sm:max-w-sm sm:text-center md:max-w-md">
        <span aria-hidden="true">↻ </span>
        Reward leads back into the next level's Learn step.
      </p>
    </div>
  )
}

function VirtualCoachCaseStudy() {
  // Building progression's four motivation-mechanic rows, in the display
  // order the section actually uses (Consistency → Progress → Challenge
  // → Mastery) — `motivation.drivers`' own array order differs (Mastery
  // sits third there), so this is built explicitly rather than relying on
  // the data file's order to happen to match. Each row's `screen`/`crop`/
  // `alt` are section-specific presentation choices (which asset, which
  // window into it), not case-study content, which is why they live here
  // and not in virtualCoach.js alongside `motivation.drivers` itself.
  const driverByLabel = (label) => motivation.drivers.find((driver) => driver.label === label)
  // Every screen in this chapter (the four mechanics AND Habit Tracker/
  // Leaderboard below) shares ONE crop aspect ratio: `390/844` — Meet
  // Coach V's own natural, uncropped single-screen ratio (Welcome/
  // Introduction are each a real 390×844 screen, shown with no `crop` at
  // all). An earlier pass unified these six to `390/600` — same width,
  // same height as each other, but visibly SHORTER/smaller than Coach V's
  // own screens at the identical `smLg` width (258px tall vs. Coach V's
  // 362px), which is why the chapter still read as "too small" against
  // the rest of the case study even after that fix. `390/844` at `smLg`
  // renders at the exact same 168×362 box Coach V's own screens do
  // (verified live) — not just a matching width token, a literal visual
  // match. Streak/Habit Tracker/Leaderboard are themselves already real
  // 390×844 screens, so this crop shows them in full (identical to
  // rendering them with no `crop` prop — using `crop` anyway keeps one
  // consistent code path across all six, rather than three cropped +
  // three not). Level 2 and Achievements are longer scroll captures, so
  // this is a genuine window into each, sized to match, not their full
  // extent.
  const mechanicAspect = '390/844'
  const mechanicRows = [
    { driver: driverByLabel('Consistency'), screen: screens.streak, crop: { aspect: mechanicAspect, focus: 0 } },
    // Placeholder gets the SAME crop footprint the real screen will use
    // once it exists — otherwise the empty slot would be the one cell
    // that doesn't match the row's shared scale.
    { driver: driverByLabel('Progress'), screen: screens.xpProgress, crop: { aspect: mechanicAspect, focus: 0 } },
    {
      driver: driverByLabel('Challenge'),
      screen: screens.level2,
      // focus 54 (was 67, tuned for the previous 600px-tall window): an
      // 844px-tall window can't start any later than ~54% of this
      // 1839px-tall source without running past its bottom edge, so this
      // is that maximum — the window still ends exactly at the source's
      // last pixel, still showing the Fight the Protein Boss card at the
      // bottom of the frame, just with more of the Recipe card visible
      // above it now that the window itself is taller.
      crop: { aspect: mechanicAspect, focus: 54 },
      alt: 'Virtual Coach Level 2 screen showing the Fight the Protein Boss task card.',
    },
    {
      driver: driverByLabel('Mastery'),
      screen: screens.achievements,
      // 600 → 844: same top-aligned window, just extended further to
      // match the shared aspect — shows MORE of the real achievements
      // list than before (this source is 1263px tall, so an 844px window
      // is still well within it), not different or less content.
      crop: { aspect: mechanicAspect, focus: 0 },
      alt: 'Virtual Coach Achievements screen showing level badges and the start of the general achievements list.',
    },
  ]

  // The redesigned-interface showcase's crop windows, keyed by screen —
  // section-specific presentation (which window into each long scroll
  // capture), not case-study content, same reasoning as `mechanicRows`
  // above.
  //
  // All four now share ONE crop aspect (`390/540`) applied directly via
  // `crop`, with no separate `frameAspect`/letterboxing step — the
  // previous version gave each screen its own "real content" crop height
  // (Profile 300px, Levels 490px, Home/Friends 540px) and then used
  // `frameAspect` to pad the shorter ones out to a shared 540px OUTER box,
  // which is exactly what produced the reported bug: Profile's real UI
  // sat in the top ~56% of its frame with a visibly empty `bg-paper-muted`
  // band filling the rest — a real screenshot floating inside an
  // artificial placeholder, not "four equally-presented phone screens."
  // Verified by sampling actual pixel variance per row of each source
  // image (a canvas row-luminance-variance scan, not a guess) before
  // choosing 540px as the shared window:
  //   Home: real content (header, streak card, friends-progress card)
  //     runs to ~y540 before the next block — already what the old crop
  //     showed, unchanged.
  //   Friends: header/search/Add Friend/Requests + one full friend row
  //     runs to ~y540 — already what the old crop showed, unchanged.
  //   Levels: Level 1's card is complete by ~y460; a 540px window also
  //     picks up Level 2's badge starting to appear, which reads as
  //     "progression continuing" rather than a mid-card cut — a genuine
  //     improvement over the previous 490px crop, not just a forced match.
  //   Profile: the rich header/avatar/stats block genuinely ends near
  //     y300 (confirmed by the scan — variance drops to near-zero right
  //     there), but a second, real (if quieter) content block — not
  //     empty placeholder space — continues to ~y540. A 540px window is
  //     still 540 real source pixels of the actual Profile screen, shown
  //     edge-to-edge like the other three; it is not padded, stretched,
  //     or letterboxed. The trade-off (a quieter middle stretch, the same
  //     kind of internal breathing room any real UI has between cards) is
  //     categorically different from the previous bug (a large blank
  //     band added BY the presentation system on top of a fully-cropped
  //     screenshot).
  // Home was deliberately NOT extended further to also show its nav/
  // features row (which starts around y620) — doing so would require
  // pushing the shared window taller, which would only reopen the same
  // problem for Profile in a different form. header + streak + friends-
  // progress already reads as "home entry & overview," matching this
  // screen's own caption.
  const showcaseCrops = {
    home: { aspect: '390/540', focus: 0 },
    levels: { aspect: '390/540', focus: 0 },
    profile: { aspect: '390/540', focus: 0 },
    friends: { aspect: '390/540', focus: 0 },
  }
  const showcaseAltOverrides = {
    home: 'Virtual Coach home screen showing a daily streak tracker and friends\' progress.',
    levels: 'Virtual Coach Levels screen showing the header, Coach V\'s intro, and Level 1.',
  }

  // Both mappings below share EvidenceResponse's one visual grammar
  // (a one-time column heading, no per-row eyebrow) instead of two
  // unrelated implementations of the same "evidence → response" idea.
  const decisionPairs = decisions.pairs.map((pair) => ({
    evidenceText: pair.topText,
    responseText: pair.bottomText,
    flag: pair.top === 'Design goal',
  }))

  const limitationPairs = prototypeLimitations.pairs.map((pair) => ({
    evidenceText: pair.designed,
    responseText: pair.limitation,
  }))

  return (
    <>
      <VirtualCoachHero />

      {/* 01 — Where it started. STANDARD. Facts render as a compact,
          divider-separated list (dt/dd, matching the hero's own metadata
          pattern) instead of three bordered cards — this is light context,
          not content that needs a container. */}
      <Section background="muted" containerSize="content" spacing="chapter">
        <SectionTitle title="Where it started" />
        <div className="mt-10 grid gap-12 lg:grid-cols-[0.6fr_0.4fr] lg:items-start">
          <div className="max-w-2xl space-y-4">
            {context.intro.map((paragraph) => (
              <p key={paragraph} className="text-ink-soft">
                {paragraph}
              </p>
            ))}
          </div>
          <dl className="divide-y divide-line border-y border-line sm:border-0 sm:divide-y-0 sm:space-y-4">
            {context.facts.map((fact) => (
              <div key={fact.label} className="py-3 sm:border-t sm:border-line sm:py-3 sm:first:border-t-0 sm:first:pt-0">
                <dt className="text-caption font-medium uppercase tracking-wide text-ink-muted">{fact.label}</dt>
                <dd className="mt-1 text-ink-soft">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* 02 — The challenge. `content` container, not `narrow` — `narrow`
          (max-w-3xl/768px) and `content` (max-w-6xl/1152px) each center
          independently, so at 1280px `narrow`'s left edge sits roughly
          190px further right than every other chapter's. Prose stays
          readable via its own `max-w-3xl` wrapper instead — alignment and
          measure are two different jobs now, not one container doing both.
          The "How might we" pull-quote is preserved exactly (wording
          untouched) — only its typography changed, from a display-font
          heading-scale treatment (`font-display text-2xl/3xl`, competing
          with the chapter heading itself) down to the same `text-lg
          font-medium text-ink` tier Keg & Barrel's Key Insight uses for
          "the one statement that matters most" — still visually distinct
          via the accent rule and weight, no longer a second heading.
          Objectives (Understand/Balance/Identify) are learning objectives
          — what the experience needed to teach, not challenges in their
          own right — so a one-line lead-in now states that relationship
          instead of leaving three unexplained mini-columns under "The
          challenge." Still plain typography, not cards. mt-8 → mt-12
          above "To answer that..." (unchanged below it) — that line reads
          as the start of a new thought responding to the highlighted
          question above, not a continuation folded into the same block,
          so it needed more separation from the pull-quote than the
          objectives grid needs from it. */}
      <Section containerSize="content" spacing="chapter">
        <SectionTitle title="The challenge" />
        <div className="mt-10 max-w-3xl">
          <p className="text-ink-soft">{challenge.body}</p>
          <p className="mt-8 border-l-2 border-accent pl-6 text-lg font-medium leading-snug text-ink">{challenge.question}</p>
        </div>
        <div className="mt-12">
          <p className="max-w-3xl text-ink-soft">To answer that, the experience needed to help users:</p>
          <div className="mt-4 grid gap-8 sm:grid-cols-3">
            {challenge.objectives.map((objective) => (
              <div key={objective.label}>
                <p className="text-caption font-medium uppercase tracking-wide text-ink-muted">{objective.label}</p>
                <p className="mt-2 text-ink-soft">{objective.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 03 — Understanding the users. `content` container, not `narrow`
          — same alignment fix as The Challenge above (see its comment for
          the root cause). Personas moved from a left accent rule to a
          pair of subtle equal-height containers — the rule read as two
          columns of notes sharing one list rather than two distinct
          persona directions being compared side by side; a bordered
          surface around each makes that comparison the obvious reading
          without becoming a heavy dashboard card (bg-paper-muted, no
          shadow, no icons — the same restrained surface language
          `rounded-panel border border-line` already uses elsewhere, just
          applied per-persona instead of per-section). Equal height is a
          plain side effect of `sm:grid-cols-2` (grid items stretch to the
          tallest by default) — no min-height needed. Shared needs stay
          OUTSIDE both containers, as a real `<ul>` (reusing `Dot`, the
          same marker `DotList` uses elsewhere) rather than pills or a
          third card — this is research synthesis to read as an open list
          once both directions have been compared, not another boxed
          item. Two columns at `sm:` keep seven short items compact
          without the single-column list running unnecessarily long. */}
      <Section containerSize="content" spacing="chapter">
        <SectionTitle title="Understanding the users" subtitle={users.intro} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {users.personas.map((persona) => (
            <div key={persona.label} className="rounded-panel border border-line bg-paper-muted p-6">
              <p className="text-caption font-medium uppercase tracking-wide text-ink-muted">{persona.label}</p>
              <h3 className="mt-3 font-sans font-medium tracking-normal text-ink">{persona.title}</h3>
              <div className="mt-4">
                <DotList items={persona.points} />
              </div>
            </div>
          ))}
        </div>
        {/* No rule here (unlike the other "next sub-topic" transitions in
            this file) — needs is a direct continuation of the two personas
            just above it, not a real pivot in content type the way
            research→decisions or Primary→Supporting are. Plain mt-10
            (the ordinary content-group spacing) reads as the honest
            relationship without a divider claiming more of a break than
            actually exists. */}
        <div className="mt-10 max-w-3xl">
          <p className="font-medium text-ink">{users.needsIntro}</p>
          <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {users.needs.map((need) => (
              <li key={need} className="flex gap-2 text-ink-soft">
                <Dot />
                {need}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 04 — What the research told me. StatCallout's big-number pattern
          is the model "evidence looks like evidence" treatment. The
          decisions half now uses EvidenceResponse — the same shared
          mapping grammar "Where the platform fell short" uses further
          down the page — instead of the previous stacked list that
          repeated an "Insight"/"Design goal" eyebrow above every one of
          four short rows. One column heading pair ("Research insight" /
          "Design response") states the relationship once; the fourth
          row's asterisk + footnote carries the insight/design-goal
          distinction without repeating a label on every item.
          `content` Container for the whole section (heading and the
          evidence below) — this used to split `content` (heading) from
          `wide` (evidence), the same pattern that caused Keg & Barrel's
          Designing-the-Experience misalignment: `content` (max-w-6xl/
          1152px) and `wide` (max-w-[74rem]/1184px) each center
          independently, so above ~1184px they land at different left
          edges. The StatCallout grid doesn't depend on the extra 32px
          `wide` provided either, so one shared Container removes the
          drift at the source. */}
      <Section background="muted" containerSize="content" spacing="chapter">
        <SectionTitle title="What the research told me" subtitle={research.intro} />
        <div className="mt-12 grid gap-10 sm:grid-cols-3">
          {research.stats.map((stat) => (
            <StatCallout key={stat.value + stat.label} {...stat} />
          ))}
        </div>

        {/* No screenshot here — the Recipes phone that used to sit in this
            row moved out entirely (screens belong to the sections that
            show the resulting interface, not the reasoning that led to
            it). */}
        {/* Intro stays max-w-3xl (a reading-comfort measure for prose);
            the mapping itself doesn't — same full-width treatment
            "Where the platform fell short" uses below, since it's a
            table-like composition, not running text. */}
        <div className="mt-14 border-t border-line pt-10">
          <p className="max-w-3xl text-ink-soft">{decisions.intro}</p>
          <div className="mt-8">
            <EvidenceResponse
              heading={{ left: 'Research insight', right: 'Design response' }}
              pairs={decisionPairs}
              footnote="* Design goal, not a direct research finding."
            />
          </div>
        </div>
      </Section>

      {/* 05 — Mapping the experience. The coded hub-and-spoke diagram
          (VirtualCoachUserFlow.jsx) is gone — it was reconstructed from
          memory rather than the lost original FigJam export, and reading
          as a finished, authoritative diagram overstated that. This slot
          now holds a plain, quiet placeholder at the diagram's old `wide`
          footprint instead, reusing ImageGallery's own established
          image-slot recipe (`overflow-hidden rounded-panel border
          border-line bg-paper-muted shadow-soft`, `aspect-[16/9]` for a
          wide image) rather than inventing a new empty-state treatment —
          a real FigJam export will replace it directly. WIDE container is
          kept (unchanged from before) so that asset has the same room to
          breathe the coded diagram did. */}
      <Section background="muted" containerSize="wide" container={false} spacing="chapter">
        <Container size="content">
          <SectionTitle title="Mapping the experience" subtitle={flow.intro} />
        </Container>
        <Container size="wide">
          <div className="mt-8 overflow-hidden rounded-panel border border-line bg-paper-muted shadow-soft">
            <div className="aspect-[16/9]">
              <ImagePlaceholder label="User flow diagram — final Figma asset to be added" />
            </div>
          </div>
        </Container>
      </Section>

      {/* 06 — Designing how users learn. WIDE — this content is a loop,
          so it's now a real loop diagram (see LearningLoopDiagram above)
          instead of a linear Timeline, which implied a one-way sequence
          it isn't.
          `background="muted"` (was no prop / default) — now groups with
          Mapping the experience above it (both "the structural/learning-
          model phase") instead of with Designing for motivation below it.
          Full-page rhythm audit finding: Designing for motivation has
          grown into a substantial 3-subsection chapter, and sharing this
          section's own `default` background meant the reader crossed
          ~3,496px of unbroken background before any visual reset — the
          longest such run on the page. Flipping this one section to
          muted gives Designing for motivation a fresh background the
          moment it begins, instead of inheriting a long run from above;
          it also correctly groups this section with "Mapping the
          experience" (structure/learning-logic) rather than with
          "Designing for motivation" (the motivation system itself) —
          two related but genuinely distinct chapters. */}
      <Section background="muted" containerSize="wide" container={false} spacing="chapter">
        <Container size="content">
          <SectionTitle title="Designing how users learn" subtitle={learningSystem.intro} />
        </Container>
        <Container size="wide">
          <div className="mt-12">
            <LearningLoopDiagram steps={learningSystem.loop} />
          </div>
        </Container>
      </Section>

      {/* 07 — Designing for motivation (was "Building progression" — that
          name now only covers the chapter's own first subsection; the
          chapter itself covers three ideas — the six-level structure,
          the four motivation mechanics, and the two supporting features
          — which "Building progression" alone no longer described).
          H2 (via SectionTitle) → three H3 subsections, one shared
          `<Section>` (verified: this was already a single Section
          wrapping all three subsection `<div>`s as siblings, not three
          separate top-level sections — the "feels like four unrelated
          sections" complaint was a spacing/divider problem, not a DOM
          structure one). Building progression's own entry is `mt-14
          pt-10` — breathing room only, no `border-t`, since a divider
          directly under the chapter's own intro read as the chapter
          closing before its first child even began. Motivation mechanics
          and Supporting the core loop keep their own `mt-14 border-t
          border-line pt-10` entries — real internal separators between
          three peer subsections, not a parent→child transition, so a
          line is the right call there. All three share `text-xl font-
          semibold` heading → `mt-2` intro → their own content. Three
          internal tiers, one chapter: Primary (Levels, `lg`) → Motivation
          mechanics → Supporting the core loop. Hierarchy is explicit in
          scale, not just order:
          Levels is the section's one dominant visual, clearly larger than
          everything below it (`lg`, 256px). Motivation mechanics' own
          four-screen showcase and Supporting the core loop's own Habit
          Tracker/Leaderboard pair both run at `md` (208px desktop) —
          deliberately between `smLg` and `lg`, big enough to read as
          real showcases without approaching Primary's own dominance;
          sharing one tier across both is deliberate too, since the brief
          asked for these two subsections to read as the same visual
          scale while staying compositionally distinct (four-across +
          list vs. two columns + text-below). All six of these screens
          (plus the `xpProgress` placeholder) still share one crop aspect
          (`mechanicAspect`, see above); Meet Coach V's own `smLg` tier
          (used elsewhere on the page, not in this chapter) sits one step
          below `md`, so the overall size hierarchy across the page stays
          Primary, then Motivation mechanics and Supporting the core loop
          together, then Meet Coach V.
          Single `content` Container for the whole section (heading and
          body share it) — `content` and `wide` each center independently,
          so splitting them across a section drifts the body ~16px left of
          the heading above ~1184px. The Primary phone is a fixed-width
          frame (`lg` = w-56/w-64, not stretched to fill its column), so it
          doesn't depend on any extra width `wide` would have provided
          either — one shared Container removes the drift without
          affecting how any of this content actually renders. */}
      <Section containerSize="content" spacing="chapter">
        <SectionTitle title="Designing for motivation" subtitle={learningSystem.motivationIntro} />

        {/* Building progression — the chapter's first subsection (was the
            chapter's own title/subtitle; now one level down, same
            `mt-14 border-t border-line pt-10` entry + `text-xl font-
            semibold` heading + `mt-2` intro pattern Motivation mechanics
            and Supporting the core loop already use below it, so all
            three read as siblings under "Designing for motivation" —
            same heading size/weight, same spacing before the subsection,
            same spacing between heading and intro. `mt-8` on the content
            grid below (was `mt-12`, the old chapter-heading-to-content
            gap) matches Motivation mechanics' own intro→content gap now
            that this is a subsection intro, not a chapter one.
            No `border-t` here (unlike the entries below it) — a divider
            directly under the chapter's own intro read as the chapter
            closing before its first subsection even began, the opposite
            of "these three belong to one parent." `mt-14 pt-10` (96px
            total) is kept as plain breathing room instead — enough to
            read as a deliberate parent→child step down, not a same-level
            sibling gap, without a line asserting a full section break
            that isn't there yet. The dividers between Motivation
            mechanics and Supporting the core loop stay — those really
            are internal separators between three peer subsections, not
            a parent-to-child transition. */}
        <div className="mt-14 pt-10">
          <h3 className="text-xl font-sans font-semibold tracking-normal text-ink">Building progression</h3>
          <p className="mt-2 max-w-2xl text-ink-soft">{learningSystem.levelsIntro}</p>

          {/* Primary. Levels is a long scroll capture (390×2265 — header,
            speech bubble, then 6 level badges + Boss Battle, each ~285px
            tall) — shown uncropped at `lg` width it rendered 1475px tall,
            more than 3x the text column's height and turning "Primary"
            into an unreadable vertical sliver instead of a dominant hero
            visual. Cropped to header + Level 1 (completed) + Level 2
            (current) + most of Level 3 (locked) — enough to show all
            three states the callouts below actually name ("Completed,
            current and locked states" / "Star performance") in one
            glance. The remaining levels are already named in full by the
            ordered list beside it, so nothing the reader needs is lost —
            only the repetitive tail of near-identical locked circles. Alt
            text is overridden to match: the un-cropped registry alt
            mentions the Boss Battle, which this crop no longer shows.
            1070 → 850: even with `lg:items-start` giving the screenshot
            and text column the same TOP, the screenshot (702px tall at
            1070) still ran ~2.3x taller than the text beside it (six-level
            grid + callouts, ~300px) — past where the text ends, the
            screenshot just kept going alone, reading as disconnected
            rather than "one composition" despite the shared top. 850
            (558px tall) keeps the same header + L1 + L2 + most of L3 view,
            just less of L3's empty tail below it, landing closer to (not
            equal to — the screenshot is still deliberately the dominant
            visual here) the text column's own height. `gap-10` → `gap-8`
            and the text column gets `max-w-md`: the previous `1fr` column
            let the six-level grid and callouts stretch across the entire
            remaining ~860px of the content container, which read as
            sparse ("engineered around the container" rather than "sized
            for its own content") — capping it keeps the two columns
            reading as one tight pairing instead of a wide first column
            and a mostly-empty second one. `lg:grid-cols-[auto_1fr]`
            (unchanged from the previous pass) still sizes the screenshot
            column to the phone's own width, not a fraction of the row —
            fractional columns previously left ~100px of dead space on
            each side of the 256px phone inside an oversized column. */}
          <div className="mt-8 grid gap-8 lg:grid-cols-[auto_1fr] lg:items-start">
          <PhoneScreen
            screen={{
              ...screens.levels,
              alt: 'Virtual Coach Levels screen showing completed, current and locked nutrition learning levels.',
            }}
            size="lg"
            crop={{ aspect: '390/850', focus: 0 }}
            className="mx-auto"
          />
          <div className="max-w-md">
            <ol className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {learningSystem.levelsList.map((level, index) => (
                <li key={level} className="rounded-control border border-line px-3 py-2 text-sm text-ink-soft">
                  <span className="mr-1.5 text-ink-muted">{index + 1}.</span>
                  {level}
                </li>
              ))}
            </ol>
            <div className="mt-6">
              <DotList items={learningSystem.levelsCallouts} />
            </div>
          </div>
          </div>
        </div>

        {/* Motivation mechanics — REBUILT into two distinct vertical
            layers instead of four screenshot+text pairs. The pair
            treatment (screenshot beside its own caption, repeated four
            times) kept reading as four small, disconnected illustrations
            rather than one system, no matter how tightly each individual
            pair was spaced — pairing screenshot with text was itself the
            wrong job split for this content: the four screens are meant
            to read as one piece of VISUAL EVIDENCE (the system, shown),
            and the four write-ups are meant to read as one piece of
            EXPLANATION (why each mechanism exists) — two different jobs,
            now two different, clearly separated blocks instead of one
            mixed together four times.
            Heading promoted from a `text-caption` eyebrow to `text-xl
            font-semibold` — still the site's own h3 tier (Inter, not the
            Bricolage h1/h2 display face), just with an explicit size on
            top of it, since every other h3 on this page inherits the
            unstyled ~16px body size from the base layer. Motivation
            mechanics carries real weight in this chapter's story now (a
            four-screen showcase and a four-row explanation, not a couple
            of short paragraphs), so it gets real heading presence —
            still clearly smaller than "Building progression"'s own H2
            (`text-3xl`/`text-display-sm`), not competing with it. */}
        <div className="mt-14 border-t border-line pt-10">
          <h3 className="text-xl font-sans font-semibold tracking-normal text-ink">Motivation mechanics</h3>
          <p className="mt-2 max-w-2xl text-ink-soft">{motivation.intro}</p>

          {/* Layer 1 — the four-screen showcase. `size="md"` (see
              PhoneScreen.jsx) — a new tier between `smLg` and `lg`: with
              no adjacent text competing for room in this row (unlike
              every other screen tier on this page), these four can run
              larger than Meet Coach V's `smLg` reference while staying
              well under `lg` (Levels, this chapter's own Primary), so the
              row reads as a real showcase rather than an undersized copy
              of Coach V's pairing. All four already share `mechanicAspect`
              (see above) — same crop aspect, same size token, so their
              outer frames are pixel-identical with no letterboxing
              needed (The Redesigned Interface further down now uses the
              same one-shared-crop-aspect approach for its own four
              screens, for the same reason). `grid-cols-[repeat(2,minmax(0,
              max-content))] lg:grid-cols-[repeat(4,minmax(0,max-content))]`
              — 2×2 below `lg` (four `md`-width phones don't comfortably
              fit one row before then), one row of four from `lg` up;
              `minmax(0, …)` is the same overflow-safety floor used
              elsewhere on this page (a bare `max-content` track doesn't
              shrink to fit a container that's too narrow for it — a real,
              previously-confirmed bug, not just a defensive habit).
              `gap-x-6 gap-y-6 lg:gap-x-10`: generous, deliberate space
              between screens — not tight pairing gaps (`gap-4`, used
              elsewhere for screenshot+its-own-caption), since nothing here
              needs to read as "belonging" to its immediate neighbour; the
              four belong to the row as a whole. Left-aligned (no
              `justify-center`), same reasoning as every other block in
              this chapter — one shared left edge with the heading above
              it and the editorial list below it, not a separately
              centred showcase. Progress has no real asset yet — see the
              `xpProgress` comment in virtualCoach.js — so it renders
              PhoneScreen's built-in placeholder at this exact same `md`/
              `mechanicAspect` footprint; wiring in the real screen later
              needs no layout change. */}
          <div className="mt-8 grid grid-cols-[repeat(2,minmax(0,max-content))] items-start gap-x-6 gap-y-6 lg:grid-cols-[repeat(4,minmax(0,max-content))] lg:gap-x-10">
            {mechanicRows.map((row) => (
              <PhoneScreen
                key={row.driver.label}
                screen={row.alt ? { ...row.screen, alt: row.alt } : row.screen}
                size="md"
                crop={row.crop}
              />
            ))}
          </div>

          {/* Layer 2 — the editorial explanation list. Deliberately
              REUSES "What I'd test next"'s own grid system verbatim
              (`grid gap-x-10 gap-y-6 sm:grid-cols-2`, each cell
              `border-t border-line pt-4`, number as the cell's own first
              line rather than a separate number column) rather than the
              previous version's single-column `divide-y` list of four
              full-width rows — that stacked four `py-8` rows tall,
              reading as disconnected from the compact showcase above it
              and out of rhythm with the rest of the page's own numbered-
              list convention (What I'd test next uses this exact system
              already, further down this same page). Same content
              `Container` on both (Building progression and What I'd test
              next are both `containerSize="content"`), so "overall
              content width" already matches without an extra wrapper
              here. `sm:grid-cols-2` is the same breakpoint/collapse
              behaviour too: one column below `sm`, two at `sm:` and up —
              no separate tablet/mobile tuning needed since it's the same
              rule already proven to work at every width on that section.
              `mt-14` above the grid (unchanged from the previous version)
              stays Motivation-mechanics-specific — it marks the showcase-
              →list transition this section has that "What I'd test
              next" doesn't (no screenshots above its own grid), so
              there's no equivalent value to match there.
              Typography inside each cell keeps Motivation mechanics' own
              hierarchy rather than copying "What I'd test next"'s literal
              3-line pattern (number/title/body) verbatim: the category
              eyebrow (CONSISTENCY, PROGRESS, …) stays a distinct fourth
              line (`text-sm font-semibold uppercase tracking-wide`)
              between the number and the feature title, since Motivation
              mechanics has one more real tier of information (mechanic
              category vs. concrete feature name) than What I'd test
              next's plain question/answer pairs do — the brief was
              explicit that only the GRID/divider/spacing system should
              be reused, not the text hierarchy itself.
              The achievement-examples line ("Protein Master · Quiz Whiz
              · Meal Builder · Balanced Plate") stays removed (from the
              previous pass) — that data still exists in
              `motivation.achievementsExamples` for any future use, only
              this rendering of it is gone. */}
          <div className="mt-14 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {mechanicRows.map((row, index) => (
              <div key={row.driver.label} className="border-t border-line pt-4">
                <p className="text-caption font-medium uppercase tracking-wide text-ink-muted">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-ink">{row.driver.label}</p>
                <p className="mt-1 font-medium text-ink">{row.driver.title}</p>
                <p className="mt-1 text-ink-soft">{row.driver.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Supporting the core loop — Habit Tracker and Leaderboard, the
            chapter's third subsection. Heading/intro copy unchanged.
            REBUILT again, from an alternating pair of full-width rows
            (Habit Tracker screen-left/text-right, then a divider, then
            Leaderboard reversed text-left/screen-right) into TWO COMPACT
            FEATURE PAIRS sitting on one shared row. The alternating
            version solved text width but cost height — two ~450px-tall
            rows plus a divider between them made the two sibling
            features read as sequential mini-sections rather than one
            compact subsection; putting them back on one row (each pair
            still screenshot-then-text, same direction for both this
            time — no more mirroring) fixes that without reintroducing
            the "phone and paragraph squeezed into a narrow shared track"
            problem an even earlier version had.
            NOT four equal `1fr` columns (screen/text/screen/text) — that
            was flagged explicitly as the wrong technique and would
            recreate the squeeze. Instead the OUTER wrapper is
            `grid-cols-[repeat(2,minmax(0,max-content))]`: each column is
            exactly one PAIR's own natural width (phone + its internal gap
            + its text's own max-width), not a fraction of the row, the
            same technique Motivation mechanics' own showcase already
            proved out. `min-[1152px]:` (not `sm:` or `lg:`) is the
            breakpoint that switches this outer grid from stacked
            (`grid-cols-1`) to side-by-side: computed from the actual
            container system, not a generic Tailwind step — `content`
            Container is `max-w-6xl` (1152px), and for ANY viewport at or
            above that the container's inner width is a constant 1088px
            (1152 − 2×32px `lg:px-8` padding), so 1152px is the real point
            past which two pairs can safely share a row: two `md` phones
            (208px) + two internal gaps (40px) + two `max-w-3xs` text
            blocks (256px) + one between-pairs gap (64px) = 1072px, fits
            1088px with margin. Below 1152px the two pairs STACK as whole
            blocks (`gap-y-12`, 48px) — not the individual screenshots/
            text pieces separately — while each pair's OWN internal
            `sm:flex-row` (640px) keeps screenshot-beside-text intact all
            the way down to tablet width, only dropping to a vertical
            stack within a pair once mobile genuinely has no room (a
            single pair's own minimum, ~504px, comfortably fits even at
            768px tablet width on its own).
            Gap relationship (explicitly required to hold): internal
            pair gap `sm:gap-x-10` (40px, phone↔text within one pair) is
            smaller than the between-pairs gap `min-[1152px]:gap-x-16`
            (64px) — both real spacing-scale steps, not arbitrary
            pixels. Text is capped at `max-w-3xs` (Tailwind's own 16rem/
            256px token, not a bespoke value) — wide enough that both
            descriptions wrap to 2–3 lines instead of a narrow choppy
            column, narrow enough that two pairs still fit one row at
            1152px+.
            Optical alignment: `sm:pt-20` (80px) on the text block, same
            computed "upper portion, not dead-center" placement verified
            in the previous pass (lands the text block's own vertical
            centre ~29% down the phone's height) — kept because the
            underlying math (phone height, text block height) is
            unchanged, only the horizontal arrangement around it changed.
            The divider that used to separate the two rows is gone
            entirely, per instruction — nothing marks a boundary between
            the two pairs now beyond the deliberate 64px gap itself;
            Habit Tracker and Leaderboard read as two members of one row,
            not two sequential sections. No card/background/shadow on
            either pair — grouping still comes from spacing and
            alignment only. */}
        <div className="mt-14 border-t border-line pt-10">
          <h3 className="text-xl font-sans font-semibold tracking-normal text-ink">{beyondLesson.heading}</h3>
          <p className="mt-2 max-w-2xl text-ink-soft">{beyondLesson.sectionIntro}</p>

          <div className="mt-10 grid grid-cols-1 gap-y-12 min-[1152px]:grid-cols-[repeat(2,minmax(0,max-content))] min-[1152px]:items-start min-[1152px]:gap-x-16">
            <div className="flex flex-col gap-y-4 sm:flex-row sm:items-start sm:gap-x-10">
              <PhoneScreen screen={screens.habits} size="md" crop={{ aspect: mechanicAspect, focus: 0 }} />
              <div className="sm:pt-20">
                <p className="text-caption font-medium uppercase tracking-wide text-ink-muted">
                  {beyondLesson.items[1].category}
                </p>
                <p className="mt-1 text-lg font-semibold text-ink">{beyondLesson.items[1].label}</p>
                <p className="mt-1 max-w-3xs text-ink-soft">{beyondLesson.items[1].body}</p>
              </div>
            </div>
            <div className="flex flex-col gap-y-4 sm:flex-row sm:items-start sm:gap-x-10">
              <PhoneScreen screen={screens.leaderboard} size="md" crop={{ aspect: mechanicAspect, focus: 0 }} />
              <div className="sm:pt-20">
                <p className="text-caption font-medium uppercase tracking-wide text-ink-muted">{social.category}</p>
                <p className="mt-1 text-lg font-semibold text-ink">{social.title}</p>
                <p className="mt-1 max-w-3xs text-ink-soft">{social.intro}</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 08 — From lesson to challenge. STANDARD, unchanged apart from a
          small vertical-alignment correction. The Learn/Apply/Test
          detail-crop gallery that used to sit below the Level 2 screen
          was removed in an earlier pass — it repeated ground already
          covered three times over (the four-step Timeline to its left,
          the learning loop two chapters up, and the Level 2 screen right
          above it). `screens.level2` is still rendered here at full size
          as this section's own strong interface example (header + Watch
          + Compare, the same crop as before); Building progression above
          separately crops the same source capture to its Boss Battle
          card for a different purpose, so the asset is now shared across
          two sections, each with its own distinct crop window — not
          duplicated views of the same content.
          Level 2 is a long scroll capture (390×1839) — shown in full at
          `lg` width it rendered 1198px tall against a ~450px Timeline,
          leaving the timeline stranded in a huge empty column; cropped to
          the header + Watch + Compare cards (the four steps' full
          sequence is already carried by the Timeline text beside it), it
          lands close to the Timeline's own height (~624px vs ~544px).
          No manual offset on the screenshot: both columns already share
          `lg:items-start` (same grid-row top), and neither Timeline's "1"
          badge/"Watch" heading nor the screenshot frame carries any extra
          margin or padding above it, so their top edges already land on
          the same pixel — verified live via getBoundingClientRect (both
          at y=8577.78 at 1280px). An earlier pass added a `lg:-mt-3`
          nudge here from an eyeballed "reads slightly lower" read; that
          measurement shows the two were already exactly aligned before
          it, so the nudge was pulling the screenshot 12px out of
          alignment rather than into it — removed rather than re-tuned. */}
      <Section background="muted" containerSize="content" spacing="chapter">
        <SectionTitle title="From lesson to challenge" subtitle={lesson.intro} />
        <div className="mt-12 grid gap-12 lg:grid-cols-[0.5fr_0.5fr] lg:items-start">
          <Timeline items={lesson.steps} />
          <PhoneScreen
            screen={{
              ...screens.level2,
              alt: 'Virtual Coach Level 2: Protein screen showing the Watch and Compare tasks.',
            }}
            size="lg"
            crop={{ aspect: '390/950', focus: 0 }}
            className="mx-auto"
          />
        </div>
      </Section>

      {/* 09 — Meet Coach V. STANDARD. A deliberate, restrained pair
          (Welcome + Introduction), UI-focused, no decorative additions —
          sized at `smLg` (see PhoneScreen.jsx), a moderate step up from
          the site's default `sm` so the two screens hold their own
          against the surrounding whitespace without growing large enough
          to compete with the text column they're meant to stay secondary
          to. No manual offset on the screens column: both columns already
          share `lg:items-start` (same grid-row top), and neither the
          "Coach V isn't just a mascot..." paragraph nor the PhoneScreen
          frame carries any extra margin/padding above it, so their top
          edges already land on the same pixel — verified live via
          getBoundingClientRect (both at y=9521.37 at 1280px). An earlier
          pass added a `lg:-mt-2` nudge here from an eyeballed "reads
          slightly lower" read, same as From lesson to challenge's own
          `-mt-3` above; removed for the same reason (it was already
          aligned, so the nudge was working against it). */}
      <Section background="muted" containerSize="content" spacing="chapter">
        <SectionTitle title="Meet Coach V" subtitle={coachV.subtitle} />
        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-ink-soft">{coachV.intro}</p>
            <div className="mt-6">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                {coachV.roles.map((role) => (
                  <li key={role} className="flex gap-2 text-ink-soft">
                    <Dot />
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
            {coachV.states.map((state) => (
              <div key={state.key}>
                <PhoneScreen screen={screens[state.key]} size="smLg" />
                <p className="mt-2 text-center text-caption font-medium uppercase tracking-wide text-ink-muted">
                  {state.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 10 — Testing the original prototype. STANDARD. `testing.badge`
          stays the persistent "this is the original prototype" label,
          placed before any finding. The platform-limitations half uses
          EvidenceResponse with its own column heading ("Designed
          experience" / "Prototype limitation") instead of repeating
          "Designed"/"Prototype limitation" above each of three rows —
          the same shared mapping grammar "What the research told me"
          uses above, not a bordered-card layout. */}
      <Section containerSize="content" spacing="chapter">
        <SectionTitle title="Testing the original prototype" />
        {/* Plain caption, not a pill — this is a one-line disambiguation
            for the whole section (everything below is about the original
            prototype, not the redesign), read once and then held in mind,
            not a short scannable tag the way `needs`/achievement examples
            are. Matches the same caption treatment used for every other
            label on this page. */}
        <p className="mt-6 text-caption font-medium uppercase tracking-wide text-ink-muted">{testing.badge}</p>
        <p className="mt-6 max-w-2xl text-ink-soft">{testing.intro}</p>
        <div className="mt-10 grid gap-10 sm:grid-cols-3">
          {testing.stats.map((stat) => (
            <StatCallout key={stat.value} {...stat} />
          ))}
        </div>
        <p className="mt-6 text-sm text-ink-muted">{testing.note}</p>

        <div className="mt-14 max-w-2xl border-t border-line pt-10">
          <h3 className="font-sans font-medium tracking-normal text-ink">{testing.limitationsHeading}</h3>
          <div className="mt-4">
            <DotList items={testing.limitations} />
          </div>
        </div>

        <div className="mt-14 border-t border-line pt-10">
          <h3 className="font-sans font-medium tracking-normal text-ink">Where the platform fell short</h3>
          <p className="mt-3 max-w-2xl text-ink-soft">{prototypeLimitations.intro}</p>
          <div className="mt-8">
            <EvidenceResponse heading={{ left: 'Designed experience', right: 'Prototype limitation' }} pairs={limitationPairs} />
          </div>
          {/* Was six bordered Badge pills — stronger than six short
              "planned but not built" mentions need, next to a section
              that otherwise has no pill/tag treatment anywhere in it.
              Replaced with the same plain two-column dot list
              `users.needs` (Understanding the users) already uses for a
              comparable short list — communicates the same six items,
              quieter, and consistent with an existing pattern rather
              than a new one. */}
          <div className="mt-10 max-w-2xl">
            <p className="text-caption font-medium uppercase tracking-wide text-ink-muted">
              Also planned, but not functional in the prototype
            </p>
            <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {prototypeLimitations.extra.map((item) => (
                <li key={item} className="flex gap-2 text-ink-soft">
                  <Dot />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 11 — Original → Redesign (Then/Now) — the pivot: everything
          above is the original project, everything below is the response
          to it. mt-16/sm:mt-20 → mt-12/sm:mt-14 above the then/now grid —
          still visibly more than the sitewide "next content block"
          rhythm (mt-10/mt-12), so the boxes still read as a deliberate
          beat, just not far enough below the intro paragraph to feel
          like a second, disconnected section. Then/Now styling itself is
          unchanged — same accent-tinted "Now" card, same content. */}
      <Section background="muted" containerSize="content" spacing="chapter">
        <SectionTitle title="Revisiting Virtual Coach" />
        <div className="mt-10 max-w-2xl space-y-4">
          {revisit.body.map((paragraph) => (
            <p key={paragraph} className="text-ink-soft">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="mt-12 grid gap-6 sm:mt-14 sm:grid-cols-2">
          <div className="rounded-panel border border-line p-6">
            <p className="text-caption font-medium uppercase tracking-wide text-ink-muted">{revisit.then.label}</p>
            <ul className="mt-3 space-y-2">
              {revisit.then.items.map((item) => (
                <li key={item} className="text-ink-soft">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-panel border border-accent-dark/30 bg-accent-soft/30 p-6">
            <p className="text-caption font-medium uppercase tracking-wide text-accent-dark">{revisit.now.label}</p>
            <ul className="mt-3 space-y-2">
              {revisit.now.items.map((item) => (
                <li key={item} className="text-ink">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* 12 — The redesigned interface (climax). BREAKOUT, and the
          highest-priority visual section on the page — the payoff after
          research → learning model → progression → interaction → Coach V
          → testing → the Then/Now pivot immediately above.
          Rebuilt from a dominant-Home + two-tiny-supporting-screens
          hierarchy into a four-screen showcase at one consistent scale
          (all four cropped to a comparable portrait height — see
          `showcaseCrops` below) — the previous composition read as three
          unrelated screenshots on a canvas (one giant, two different
          smaller sizes, no explained relationship between them); this
          reads as one deliberate system shown four ways.
          `size="smLg"` (was `lg`) — at `lg` (256px) each screen filled a
          full 1fr grid column of this section's own `breakout` container,
          so the four read as spread-out, generic image cards rather than
          phone-sized Figma frames, with more empty column padding than
          actual gap between them. `smLg` is the same tier Meet Coach V
          already uses — a real phone scale, not a card. The grid itself
          switched from evenly-stretched `1fr` columns to `max-content`
          columns + `justify-
          center`: each column now sizes to its own phone's real width
          instead of 1/4 of the breakout container, and the whole track
          set centers as one group — this is what makes the four read as
          one tight, curated collection rather than four cards scattered
          across a wide row. Column COUNT per breakpoint is unchanged (1 →
          2 → 4), so the responsive behaviour itself still matches the
          spec; only how much width each column claims changed.
          See the `showcase` comment in virtualCoach.js for why these
          specific four screens (Home/Levels/Profile/Friends) and not
          Habits or Recipes.
          All four now share one crop aspect (`390/540`, see
          `showcaseCrops` above) applied directly through `crop` — no
          `frameAspect` here any more. An earlier version gave each
          screen its own real-content crop height (Profile 300px, Levels
          490px, Home/Friends 540px) and used `frameAspect` to letterbox
          the shorter ones out to a shared 540px outer box; that produced
          a real, reported bug — Profile's actual UI occupied only the
          top ~56% of its frame, with a visibly empty `bg-paper-muted`
          band filling the rest, reading as a small screenshot floating
          in a placeholder rather than a real phone screen. Sharing one
          crop aspect directly removes the letterboxing step entirely:
          every screen's frame is exactly as tall as its own crop window,
          and since all four windows are now the same height at the same
          width, all four frames are identical with no separate
          contain/letterbox math needed. `size="smLg"` stays the same
          tier Meet Coach V already uses — a real phone scale, not a
          card. */}
      <Section background="muted" containerSize="breakout" container={false} spacing="chapter">
        <Container size="content">
          <SectionTitle title="The redesigned interface" subtitle={showcase.intro} />
        </Container>
        <Container size="breakout">
          <div className="mt-14 grid grid-cols-[repeat(1,max-content)] justify-center gap-x-8 gap-y-10 sm:mt-16 sm:grid-cols-[repeat(2,max-content)] lg:grid-cols-[repeat(4,max-content)]">
            {showcase.screens.map((item) => (
              <div key={item.key} className="text-center">
                <PhoneScreen
                  screen={showcaseAltOverrides[item.key] ? { ...screens[item.key], alt: showcaseAltOverrides[item.key] } : screens[item.key]}
                  size="smLg"
                  crop={showcaseCrops[item.key]}
                  className="mx-auto"
                  priority={item.key === 'home'}
                />
                <p className="mt-3 font-medium text-ink">{item.label}</p>
                {item.sublabel && <p className="text-sm text-ink-soft">{item.sublabel}</p>}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 13 — What I'd test next. `content` container, not `narrow` — same
          alignment fix as The Challenge/Understanding the users: `narrow`
          (max-w-3xl/768px) and `content` (max-w-6xl/1152px) center
          independently, so `narrow`'s left edge lands well right of every
          other chapter's. No inner max-w wrapper needed here — unlike a
          flowing-prose section, this content is a 2-column grid of short
          Q&A blocks, so the grid's own column division already keeps each
          cell's line length reasonable; the only prose (`nextSteps.intro`)
          is already width-capped by SectionTitle's own subtitle wrapper.
          A compact numbered editorial list (top rule + number per item)
          instead of a card grid, covering the same 4 themes
          (`nextSteps.items`). No chapter number of its own: from here on,
          this and Reflection are the closing beat. */}
      <Section containerSize="content" spacing="chapter">
        <SectionTitle title="What I'd test next" subtitle={nextSteps.intro} />
        {/* mt-12 → mt-8: a small reduction, this section's own quieter
            role (a deliberate decompression right after the climax) reads
            better with the grid following its intro a little more
            closely — the grid's own gap-y-6 between items is untouched. */}
        <div className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {nextSteps.items.map((question, index) => (
            <div key={question.label} className="border-t border-line pt-4">
              <p className="text-caption font-medium uppercase tracking-wide text-ink-muted">{String(index + 1).padStart(2, '0')}</p>
              <p className="mt-1 font-medium text-ink">{question.label}</p>
              <p className="mt-1 text-ink-soft">{question.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* No background override — 'default' is already ReflectionSection's
          own default, matching "What I'd test next" right above it as the
          closing background group. */}
      <ReflectionSection {...reflection} />
      <ContactCta />
    </>
  )
}

export default VirtualCoachCaseStudy
