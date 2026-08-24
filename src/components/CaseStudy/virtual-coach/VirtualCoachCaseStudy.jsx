import Section from '../../Section'
import Container from '../../Container'
import SectionTitle from '../../SectionTitle'
import Timeline from '../../Timeline'
import ReflectionSection from '../ReflectionSection'
import ContactCta from '../../ContactCta'
import VirtualCoachHero from './VirtualCoachHero'
import VirtualCoachUserFlow from './VirtualCoachUserFlow'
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

// PHASE 2 — VISUAL HIERARCHY & EDITORIAL SYSTEM. Phase 1 fixed the story
// order and removed repetition (see the Phase 1 report); this pass is
// about how the reader experiences that story — width rhythm, a real
// evidence → response pattern, two new diagrams, and a genuinely curated
// composition for the two densest sections (Building Progression, the
// redesigned-interface showcase). Section order, content, and screen
// usage are UNCHANGED from Phase 1:
//   Hero → Where it started → The challenge → Understanding the users →
//   What the research told me → Mapping the experience → Designing how
//   users learn → Building progression → From lesson to challenge → Meet
//   Coach V → Testing the original prototype → Original → Redesign → The
//   redesigned interface → What I'd test next → Reflection / Contact
//
// VirtualCoachUserFlow is untouched — same import, same component, same
// internal logic. Only its surrounding Section now uses `containerSize=
// "wide"` so the diagram gets more room, from the outside, without
// touching the diagram itself.
//
// PHASE 4 — CASE-STUDY SYSTEM UNIFICATION. Numbered chapter eyebrows
// ("01 — Where It Started" etc.) are removed — Keg & Barrel already made
// this call for its own chapters, and a strong heading doesn't need a
// counter in front of it to read as the start of a new chapter; that job
// now belongs entirely to typography, spacing and the background rhythm
// below. Tags (Badge) are kept only where they're a real short scannable
// list (need/achievement/limitation examples) — the "original prototype"
// disambiguation in Testing the original prototype moved from a Badge pill
// to a plain caption line instead, since it's read once as a one-line
// disambiguation, not scanned as a tag.
//
// Every chapter (Hero through ContactCta) uses `spacing="chapter"` (see
// Section.jsx) — 192px (desktop) / 128px (mobile) combined chapter-to-
// chapter gap, not the sitewide `py-20 sm:py-28` default's 224px/160px.
// At 13 chapters, the default rhythm's cumulative page length (13 × up to
// 224px of pure inter-chapter padding, before any content) was the
// clearest sign the default rhythm — sized for Home's few large standalone
// modules — wasn't right for a long continuous narrative. Keg & Barrel now
// uses the same `chapter` rhythm, so this isn't a Virtual-Coach-specific
// fix — both case studies share one rhythm, distinct from Home's.
//
// One `border-t pt-10` sub-topic rule was removed (personas → needs, in
// Understanding the users) — that transition is a direct continuation of
// the same two personas, not a real pivot in content type the way
// research→decisions or Primary→Supporting mechanics are, so a divider
// there was claiming more of a break than the content actually has.
//
// Background rhythm groups sections by narrative beat instead of
// alternating every single one: Challenge + Understanding the users share
// a background (both are "framing the problem"), Research + Mapping share
// one (both are "what we found/mapped"), the Learning loop + Building
// progression share one (both are "how the system works"), and What I'd
// test next + Reflection share the closing background.
//
// Chapter heading → first content block follows the sitewide two-tier
// rhythm (same convention Keg & Barrel's chapters use): no subtitle → mt-10
// (Where it started, The challenge, Revisiting Virtual Coach); subtitle
// present → mt-12, since the reader has already read one paragraph before
// reaching the next content block (Understanding the users, What the
// research told me, Designing how users learn, From lesson to challenge,
// Meet Coach V, Building progression, What I'd test next). The redesigned
// interface's climax visual is the one deliberate exception (mt-14 sm:16),
// matching Keg & Barrel's own Final Website climax spacing.
//
// PHASE 3 — CONSISTENCY WITH KEG & BARREL. Subsection headings that were
// previously their own larger, semibold h3s (persona titles, the two
// "Testing the original prototype" sub-headings) now use the same small
// `font-sans font-medium tracking-normal text-ink` h3 treatment Keg &
// Barrel's subsections use — spacing at each was already correct, only the
// typography was inconsistent. The recurring "content block → next
// sub-topic, marked by a rule" pattern (`border-t border-line pt-10`) is
// now a uniform `mt-14` everywhere it appears (Understanding the users,
// What the research told me, Building progression, Testing the original
// prototype ×2) — it previously ranged from mt-12 to mt-16/sm:mt-20 for the
// identical relationship; mt-14 matches Keg & Barrel's own Key Insight
// precedent. "What the research told me" and "Building progression" no
// longer split their heading (`content` Container) from their body (`wide`
// Container) — that mismatch (max-w-6xl vs max-w-[74rem], each centered
// independently) is the exact bug Keg & Barrel's Designing-the-Experience
// pass fixed, and it was drifting `decisions.intro` and `motivation.intro`
// 16px left of their chapter headings above ~1184px. Mapping the
// experience, Designing how users learn, and The redesigned interface keep
// their wide/breakout Containers — genuine large-visual cases with no
// stray paragraph to drift.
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
// Timeline was the wrong shape for it even though Phase 1 correctly gave
// it its own section. Positions are plain trigonometry (no library): step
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

  return (
    <div>
      {/* max-w-xs/md:max-w-sm → max-w-sm/md:max-w-md (320→384px,
          384→448px — a ~20% increase at each step) and node width
          w-24/md:w-28 → w-28/md:w-32 (96→112px, 112→128px, ~17%): this
          is a genuine UX/product model, not a decorative aside, and it
          was reading as a small graphic in a wide `Container size="wide"`
          column. sm:block-only, so mobile (the separate numbered-list
          treatment below) is completely unaffected by either change. */}
      <ol className="relative mx-auto hidden aspect-square max-w-sm list-none sm:block md:max-w-md">
        <div aria-hidden="true" className="pointer-events-none absolute inset-[16%] rounded-full border border-dashed border-line" />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[6%] -translate-x-1/2 text-xl text-ink-muted">
          ↻
        </div>
        {steps.map((step, index) => {
          const angle = (index / n) * 2 * Math.PI - Math.PI / 2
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
  const masteryDriver = motivation.drivers.find((driver) => driver.label === 'Mastery')
  const otherDrivers = motivation.drivers.filter((driver) => driver.label !== 'Mastery')

  const limitationPairs = prototypeLimitations.pairs.map((pair) => ({
    evidenceLabel: 'Designed',
    evidenceText: pair.designed,
    responseLabel: 'Prototype limitation',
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
          challenge." Still plain typography, not cards. */}
      <Section containerSize="content" spacing="chapter">
        <SectionTitle title="The challenge" />
        <div className="mt-10 max-w-3xl">
          <p className="text-ink-soft">{challenge.body}</p>
          <p className="mt-8 border-l-2 border-accent pl-6 text-lg font-medium leading-snug text-ink">{challenge.question}</p>
        </div>
        <div className="mt-8">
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
          the root cause). Personas lose their full bordered-card treatment
          for a left accent rule — enough to keep the two clearly separate
          without a box inside a box inside the section container. Shared
          needs render as a real `<ul>` (reusing `Dot`, the same marker
          `DotList` uses elsewhere in this file) instead of `Badge` pills —
          this is research synthesis to read as a list, not a set of tags
          to scan. Two columns at `sm:` keep seven short items compact
          without the single-column list running unnecessarily long. */}
      <Section containerSize="content" spacing="chapter">
        <SectionTitle title="Understanding the users" subtitle={users.intro} />
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {users.personas.map((persona) => (
            <div key={persona.label} className="border-l-2 border-line pl-5">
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
          is still the model "evidence looks like evidence" treatment
          (Phase 1 kept it). The decisions half no longer uses
          EvidenceResponse (still used by Testing the original prototype,
          just not here) — that component's repeated divide-y rows plus an
          embedded phone screenshot read as a mechanical INSIGHT → arrow →
          DESIGN RESPONSE sequence, and this section is meant to be
          research synthesis, not an interface preview. Removed per direct
          feedback after reviewing the live page. See the block below for
          the replacement: a stacked, editorial finding/response pattern
          with no screenshot and no arrows.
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
            it). No repeated INSIGHT → arrow → DESIGN RESPONSE rows either
            — `decisions.intro` already states the Insight/Design-goal
            distinction once in prose, so each row only needs its own
            small type tag, not a restated structural label. The response
            is set off by the same border-l-2 accent rule the HMW
            statement above uses, at plain `font-medium text-ink` (no size
            bump) — distinguishing "the decision" from "the finding" is
            enough; four repeated large statements would read as loud as
            the row-and-arrow pattern this replaces. */}
        {/* space-y-8 → space-y-6, mt-3 → mt-2 on the response line: this
            block was reading as vertically sparse against the dense
            stat-callout row above it — the same four short items, just
            given noticeably more room per item than the content needed.
            Tightened moderately; the insight/design-goal distinction and
            the accent-rule response treatment are otherwise untouched. */}
        <div className="mt-14 max-w-3xl border-t border-line pt-10">
          <p className="text-ink-soft">{decisions.intro}</p>
          <div className="mt-8 space-y-6">
            {decisions.pairs.map((pair) => (
              <div key={pair.topText}>
                <p className="text-caption font-medium uppercase tracking-wide text-ink-muted">{pair.top}</p>
                <p className="mt-2 text-ink-soft">{pair.topText}</p>
                <p className="mt-2 border-l-2 border-accent pl-4 font-medium text-ink">{pair.bottomText}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 05 — Mapping the experience. WIDE — the one change to this
          section is its container. VirtualCoachUserFlow itself, and the
          Section wrapping it, are otherwise untouched: same component,
          same desktop/tablet/mobile logic. The onboarding sequence stays
          compressed to one supporting line, as Phase 1 left it. */}
      <Section background="muted" containerSize="wide" container={false} spacing="chapter">
        <Container size="content">
          <SectionTitle title="Mapping the experience" subtitle={flow.intro} />
          <p className="mt-6 max-w-2xl text-sm text-ink-muted">{flow.steps.map((step) => step.label).join(' → ')}</p>
        </Container>
        <Container size="wide">
          <div className="mt-8">
            <VirtualCoachUserFlow />
          </div>
        </Container>
      </Section>

      {/* 06 — Designing how users learn. WIDE — this content is a loop,
          so it's now a real loop diagram (see LearningLoopDiagram above)
          instead of a linear Timeline, which implied a one-way sequence
          it isn't. Same background group as Building progression below
          (both are "how the system works"). */}
      <Section containerSize="wide" container={false} spacing="chapter">
        <Container size="content">
          <SectionTitle title="Designing how users learn" subtitle={learningSystem.intro} />
        </Container>
        <Container size="wide">
          <div className="mt-12">
            <LearningLoopDiagram steps={learningSystem.loop} />
          </div>
        </Container>
      </Section>

      {/* 07 — Building progression. Hierarchy is explicit in scale, not
          just section order: Levels (Primary) gets the largest screen and
          the most space; the four motivation mechanics (Supporting)
          compress into one compact row, Streak included inline rather than
          as its own centred block; Achievements (Detail) is badges only,
          folded into Mastery; Habit Tracker and Friends/Leaderboard
          (Secondary support) close the section as the smallest, quietest
          items on the page — `xs`-sized screens, not `sm`. This is the
          section Phase 1 measured at ~3,167px on desktop; the goal here is
          the same information taking meaningfully less height and reading
          faster, not less information.
          Single `content` Container for the whole section — same fix as
          "What the research told me" above: this used to split `content`
          (heading) from `wide` (body), which drifted the Supporting
          block's `motivation.intro` paragraph 16px left of the heading
          above ~1184px. The Primary phone is a fixed-width frame (`lg` =
          w-56/w-64, not stretched to fill its column), so it doesn't
          depend on the extra 32px `wide` provided either — one shared
          Container removes the drift without affecting how any of this
          content actually renders. */}
      <Section containerSize="content" spacing="chapter">
        <SectionTitle title="Building progression" subtitle={learningSystem.levelsIntro} />
        {/* Primary. Levels is a long scroll capture (390×2265 — header,
            speech bubble, then 6 level badges + Boss Battle, each ~285px
            tall) — shown uncropped at `lg` width it rendered 1475px tall,
            more than 3x the text column's height and turning "Primary"
            into an unreadable vertical sliver instead of a dominant hero
            visual. Cropped to header + Level 1 (completed) + Level 2
            (current) + Level 3 (locked) — enough to show all three states
            the callouts below actually name ("Completed, current and
            locked states" / "Star performance") in one glance. The
            remaining four locked levels are already named in full by the
            ordered list beside it, so nothing the reader needs is lost —
            only the repetitive tail of near-identical locked circles. Alt
            text is overridden to match: the un-cropped registry alt
            mentions the Boss Battle, which this crop no longer shows. */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[0.4fr_0.6fr] lg:items-start">
          <PhoneScreen
            screen={{
              ...screens.levels,
              alt: 'Virtual Coach Levels screen showing completed, current and locked nutrition learning levels.',
            }}
            size="lg"
            crop={{ aspect: '390/1070', focus: 0 }}
            className="mx-auto"
          />
          {/* `lg:items-start` (was `lg:items-center`) + a `lg:pt-40`
              nudge here, not a mechanical dead-top align. Measured against
              the actual crop (pixel-sampled from the source, not
              eyeballed): the top ~23% of this 390/1070 crop is the header
              plus Coach V's "Let's learn to defeat the Junk Food Boss!"
              speech bubble, not the level badges themselves — Level 1
              only starts at ~164px into the rendered 702px-tall crop at
              1280px. Aligning the list's own top edge to y=0 (mechanical
              top-align) would pair "1. The Basics" with that intro beat
              instead of Level 1's badge; centering the text against the
              crop's full height (the previous behaviour) landed it
              roughly mid-Level-2 instead. The nudge lands the list level
              with where Level 1 actually starts, so the two columns read
              as one relationship from the first glance instead of two
              unrelated blocks that happen to share a row. */}
          <div className="lg:pt-40">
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

        {/* Supporting — four conceptual peers, now sharing one
            presentation pattern (label → title → body), no screenshot
            breaking the parity. The Streak screen used to sit inline with
            Consistency only, giving it materially more visual weight than
            Progress/Challenge/Mastery even though the four are meant to
            read as equal — removed rather than added to the other three,
            since the concept is already carried by the text
            ("Consistency → Daily streak → Encourages users to return."
            needs no screenshot to land). Mastery's achievement examples
            now render as one quiet inline line (`text-xs text-ink-muted`,
            the same muted tone the caption labels above it use) instead
            of the bordered Badge pill `prototypeLimitations.extra` uses
            elsewhere in this file — four bordered chips under just one of
            the four columns would have re-created the exact imbalance
            removing the Streak screen just fixed. */}
        <div className="mt-14 border-t border-line pt-10">
          <p className="text-caption font-medium uppercase tracking-wide text-ink-muted">Motivation mechanics</p>
          <p className="mt-2 max-w-2xl text-ink-soft">{motivation.intro}</p>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[...otherDrivers, masteryDriver].map((driver) => (
              <div key={driver.label}>
                <p className="text-caption font-medium uppercase tracking-wide text-ink-muted">{driver.label}</p>
                <p className="mt-1 font-medium text-ink">{driver.title}</p>
                <p className="mt-1 text-ink-soft">{driver.body}</p>
                {driver.label === 'Mastery' && (
                  <p className="mt-2 text-xs text-ink-muted">{motivation.achievementsExamples.slice(0, 4).join(' · ')}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Secondary support — Habit Tracker and Leaderboard as
            supporting interface examples, one tier below the four
            conceptual mechanics above (no new heading needed: the
            border-t plus the drop back to two items already signal the
            shift). Both screens moved from `xs` (94–110px — small enough
            to be recognisable, not to actually inspect) to `sm` (128px /
            144px at sm+) — still visibly smaller than Levels (`lg`, the
            section's dominant visual), just no longer too small to read.
            "Friends + Leaderboard" is renamed to "Leaderboard" — the
            Friends screen itself was removed in the prior pass, so a
            heading naming two things over one visual overstated what's
            actually shown; the broader social concept (friends, shared
            progress, ranking) stays in the description text below, not
            the heading. The floating `motivation.social` paragraph that
            used to sit between the mechanics above and this row is now
            folded into that same description (see the comment on
            `social` in virtualCoach.js). */}
        <div className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
          <div className="flex min-w-0 items-start gap-4">
            <PhoneScreen screen={screens.habits} size="sm" className="shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink">{beyondLesson.items[1].label}</p>
              <p className="mt-0.5 text-sm text-ink-soft">{beyondLesson.items[1].body}</p>
            </div>
          </div>
          <div className="flex min-w-0 items-start gap-4">
            <PhoneScreen screen={screens.leaderboard} size="sm" className="shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink">Leaderboard</p>
              <p className="mt-0.5 text-sm text-ink-soft">{social.intro}</p>
            </div>
          </div>
        </div>
      </Section>

      {/* 08 — From lesson to challenge. STANDARD. The Learn/Apply/Test
          detail-crop gallery that used to sit below the Level 2 screen
          is removed — it repeated ground already covered three times
          over (the four-step Timeline to its left, the learning loop two
          chapters up, and the Level 2 screen right above it), and with
          the Watch/Compare/Recipe/Boss cards visible one at a time in
          miniature it read as a small screenshot gallery, not evidence.
          The underlying asset (`screens.level2`) is untouched — still
          rendered here, at full size, as the section's one strong
          interface example, and reused again for its own crop windows
          nowhere else, so no shared registry entry was touched.
          Level 2 is a long scroll capture (390×1839 — Watch, Compare,
          Recipe and Boss Battle task cards, ~320px each) — shown in full
          at `lg` width it rendered 1198px tall against a ~450px Timeline,
          leaving the timeline stranded in a huge empty column. Still
          cropped to the header + Watch + Compare cards (the four steps'
          full sequence is already carried by the Timeline text beside
          it) — with the crop gallery gone, this single crop is now the
          section's whole right column, and lands close to the Timeline's
          own height (measured live: ~624px vs ~544px) with no rebalancing
          needed beyond removing the gallery itself. */}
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

      {/* 09 — Meet Coach V. STANDARD. Still the deliberate, restrained
          pair from Phase 1 (Welcome + Introduction), UI-focused, no
          decorative additions — only the screen size changed, from `sm`
          to `smLg` (see PhoneScreen.jsx), a moderate bump so the two
          screens hold their own against the surrounding whitespace
          without growing large enough to compete with the text column
          they're meant to stay secondary to. */}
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

      {/* 10 — Testing the original prototype. STANDARD. The badge stays
          the persistent "this is the original prototype" label, placed
          before any finding. The platform-limitations half now uses
          EvidenceResponse instead of ArrowPair's cards, matching the
          research section's evidence treatment. */}
      <Section containerSize="content" spacing="chapter">
        <SectionTitle title="Testing the original prototype" />
        {/* Plain caption, not a Badge — this is a one-line disambiguation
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
            <EvidenceResponse pairs={limitationPairs} />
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

      {/* 11 — Original → Redesign (Then/Now). NARROW-to-standard, and
          deliberately more breathing room than an ordinary section (larger
          gap before the then/now grid) — this is the pivot: everything
          above is the original project, everything below is the response
          to it. Then/Now styling is UNCHANGED — same accent-tinted "Now"
          card, same content, per the brief. */}
      <Section background="muted" containerSize="content" spacing="chapter">
        <SectionTitle title="Revisiting Virtual Coach" />
        <div className="mt-10 max-w-2xl space-y-4">
          {revisit.body.map((paragraph) => (
            <p key={paragraph} className="text-ink-soft">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="mt-16 grid gap-6 sm:mt-20 sm:grid-cols-2">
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
          → testing → the Then/Now pivot immediately above. Home is the
          one large, dominant anchor (`xl`, now sized specifically for
          this section — see PhoneScreen.jsx — since it's the only `xl`
          usage on the page, widening it here doesn't touch anything
          else); Profile and Edit Profile flank it below, left and right,
          as a genuinely wider composition rather than a single narrow
          column of phones with a large dead breakout margin either side.
          This replaces the previous bottom-center overlap pair (which
          read as a small, tightly clustered group inside a much wider
          container) — Keg & Barrel's Final Website still uses its own
          single bottom-right overlap for its one mobile companion; with
          two supporting screens here, spreading them to flank the anchor
          uses the breakout width the section actually has, rather than
          copying a technique built for one screen. No screens added —
          still exactly the curated set Phase 1 established.
          Home is a long scroll capture (390×1771) whose bottom half is two
          still-empty placeholder cards ("My Perfomance", "Community
          Discussions" — never populated in the source file). Cropped to
          the header, streak card, friends-progress row and the
          Levels/Recipes/Habits quick-links — exactly what the registry's
          own alt text already describes, and the only part of the capture
          that's actually populated. Profile (supporting) has the same
          issue at smaller scale — avatar/name card, then three more empty
          placeholder cards — so it's cropped to just the populated header
          card; Edit Profile is a fully realised screen top to bottom and
          stays uncropped. */}
      <Section background="muted" containerSize="breakout" container={false} spacing="chapter">
        <Container size="content">
          <SectionTitle title="The redesigned interface" subtitle={showcase.intro} />
        </Container>
        <Container size="breakout">
          <div className="mt-14 flex flex-col items-center sm:mt-16">
            <PhoneScreen
              screen={screens[showcase.anchor.key]}
              size="xl"
              crop={{ aspect: '390/760', focus: 0 }}
              priority
            />
            <div className="mt-10 flex w-full max-w-xl justify-center gap-14 sm:mt-12 sm:justify-between sm:gap-6">
              {showcase.supporting.map((item) => (
                <div key={item.key} className="text-center">
                  <PhoneScreen
                    screen={screens[item.key]}
                    size="sm"
                    crop={item.key === 'profile' ? { aspect: '390/300', focus: 0 } : undefined}
                  />
                  <p className="mt-2 text-caption font-medium uppercase tracking-wide text-ink-muted">{item.label}</p>
                </div>
              ))}
            </div>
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
          instead of a card grid — still the same 4 themes Phase 1 curated.
          No chapter number of its own: from here on, this and Reflection
          are the closing beat. */}
      <Section containerSize="content" spacing="chapter">
        <SectionTitle title="What I'd test next" subtitle={nextSteps.intro} />
        <div className="mt-12 grid gap-x-10 gap-y-6 sm:grid-cols-2">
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
