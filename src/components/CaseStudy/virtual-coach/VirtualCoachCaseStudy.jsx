import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Section from '../../Section'
import Container from '../../Container'
import SectionTitle from '../../SectionTitle'
import Timeline from '../../Timeline'
import BackToWorkLink from '../BackToWorkLink'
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
  nextSteps,
  reflection,
  screens,
} from '../../../data/virtualCoach'

// Section order (Hero → Where it started → The challenge → Understanding
// the users → What the research told me → Mapping the experience →
// Designing how users learn → Building progression → From lesson to
// challenge → Meet Coach V → Testing the original prototype → Revisiting
// Virtual Coach → What I'd test next →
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
// the alternation. Shared chapter spacing is paired with 12px from
// headings to their first block, 8px from subsections to their text,
// and 24px after an introduction before a gallery or related block.
// Prose uses the content container; wide and breakout frames let the
// larger visuals keep their own measure.
function Dot() {
  return <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted" aria-hidden="true" />
}

function DotList({ items }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2 type-body">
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
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[6%] -translate-x-1/2 type-body">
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
                <span className="type-label text-accent-dark">{index + 1}</span>
                <p className="mt-0.5 type-compact-subsection">{step.label}</p>
              </div>
            </li>
          )
        })}
      </ol>

      <ol className="max-w-md list-none space-y-0 sm:hidden">
        {steps.map((step, index) => (
          <li key={step.label} className="flex gap-4">
            <div className="flex flex-col items-center">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent type-label text-paper">
                {index + 1}
              </span>
              {index < n - 1 && <span aria-hidden="true" className="mt-1 w-px flex-1 bg-line" />}
            </div>
            <div className="pb-6">
              <p className="type-compact-subsection">{step.label}</p>
              <p className="mt-2 type-body">{step.description}</p>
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
      <p className="mt-4 type-caption sm:mx-auto sm:mt-2.5 sm:max-w-sm sm:text-center md:max-w-md">
        <span aria-hidden="true">↻ </span>
        Reward leads back into the next level's Learn step.
      </p>
    </div>
  )
}

function observeVisibleScroll(element, query, update, onInactive) {
  const media = window.matchMedia(query)
  let visible = false
  let frame = null

  function schedule() {
    if (!visible || !media.matches || frame !== null) return
    frame = requestAnimationFrame(() => {
      frame = null
      update()
    })
  }

  function stop() {
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    if (frame !== null) cancelAnimationFrame(frame)
    frame = null
  }

  function sync() {
    if (!visible || !media.matches) {
      stop()
      onInactive?.()
      return
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
  }

  const observer = new IntersectionObserver((entries) => {
    visible = entries.at(-1).isIntersecting
    sync()
  })
  observer.observe(element)
  media.addEventListener('change', sync)

  return {
    schedule,
    disconnect() {
      observer.disconnect()
      observer.takeRecords()
      media.removeEventListener('change', sync)
      stop()
    },
  }
}

function BuildingProgression() {
  const screenRef = useRef(null)
  const lastNote = useRef(-1)
  const [activeNote, setActiveNote] = useState(-1)

  useEffect(() => {
    const image = screenRef.current?.querySelector('img')
    if (!image) return undefined

    const navbar = document.querySelector('header')

    function selectNote(index) {
      if (index === lastNote.current) return
      lastNote.current = index
      setActiveNote(index)
    }

    function update() {
      const { top, height } = image.getBoundingClientRect()
      const navbarBottom = navbar?.getBoundingClientRect().bottom ?? 0
      const readingPoint = navbarBottom + (window.innerHeight - navbarBottom) * 0.4
      const imageY = height > 0 ? ((readingPoint - top) / height) * screens.levels.height : -1
      selectNote(imageY < screens.levels.height
        ? learningSystem.levelsCallouts.findLastIndex((note) => imageY >= note.imageY)
        : -1)
    }

    const scroll = observeVisibleScroll(image, '(min-width: 64rem)', update, () => selectNote(-1))
    const resizeObserver = new ResizeObserver(scroll.schedule)
    resizeObserver.observe(image)
    const page = image.closest('main')
    if (page) resizeObserver.observe(page)
    return () => {
      resizeObserver.disconnect()
      scroll.disconnect()
    }
  }, [])

  return (
    <div className="mt-8">
      <h3 className="type-subsection">Building progression</h3>
      <p className="mt-2 max-w-2xl type-body">{learningSystem.levelsIntro}</p>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-8">
        <div ref={screenRef} className="relative min-w-0">
          <PhoneScreen
            screen={screens.levels}
            size="lg"
            className="mx-auto max-w-full"
          />
          {/* The final Boss Battle badge starts about 87% down lessons.png. */}
          <span
            id="virtual-coach-boss-battle"
            role="group"
            aria-label="Final Boss Battle on the Lessons screenshot"
            tabIndex={-1}
            className="pointer-events-none absolute top-[87%] left-1/2 h-px w-40 max-w-full -translate-x-1/2 scroll-mt-32"
          />
        </div>
        <div className="max-w-md lg:order-first lg:max-w-none lg:self-stretch">
          <ol role="list" className="divide-y divide-line rounded-panel border border-line">
            {learningSystem.levelsList.map((level, index) => (
              <li key={level} className="flex gap-2 px-4 py-3 type-body">
                <span className="w-5 shrink-0 text-ink-muted">{index + 1}.</span>
                {level}
              </li>
            ))}
          </ol>
          <ol role="list" className="relative mt-6 space-y-3 before:absolute before:inset-y-4.5 before:left-4.5 before:w-px before:bg-line lg:sticky lg:top-32 lg:space-y-5 lg:before:inset-y-5 lg:before:left-5">
            {learningSystem.levelsCallouts.map(({ text }, index) => {
              const isActive = index === activeNote

              return (
                <li
                  key={text}
                  aria-current={isActive ? 'true' : undefined}
                  className="relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4"
                >
                  <span
                    aria-hidden="true"
                    className={`col-start-1 row-start-1 grid size-9 place-items-center rounded-full border type-button-sm transition-none lg:size-10 ${isActive ? 'border-accent bg-accent text-paper' : 'border-line bg-paper text-ink-muted'}`}
                  >
                    {index + 1}
                  </span>
                  <span className={`col-start-2 row-start-1 ${isActive ? 'type-compact-subsection' : 'type-body'}`}>
                    {text}
                  </span>
                  {/* Reserve space for both weights so wrapping never shifts the guide. */}
                  <span aria-hidden="true" className={`invisible col-start-2 row-start-1 select-none ${isActive ? 'type-body' : 'type-compact-subsection'}`}>
                    {text}
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </div>
  )
}

function MotivationProgress({ steps, activeIndex, className }) {
  return (
    <div role="img" aria-label={`Mechanic ${activeIndex + 1} of ${steps.length}`} className={className}>
      {steps.map(({ driver }, index) => (
        <span
          key={driver.label}
          className={`size-2 rounded-full border border-accent${index === activeIndex ? ' bg-accent' : ''}`}
        />
      ))}
    </div>
  )
}

function MotivationMechanics() {
  const driverByLabel = (label) => motivation.drivers.find((driver) => driver.label === label)
  const steps = [
    { driver: driverByLabel('Consistency'), screen: screens.streak },
    { driver: driverByLabel('Progress'), screen: screens.home },
    { driver: driverByLabel('Mastery'), screen: screens.achievements },
    { driver: driverByLabel('Challenge'), placeholder: 'Boss Battles screenshot' },
  ]
  const stackRef = useRef(null)
  const progressRef = useRef(null)
  const lastStep = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)

  useLayoutEffect(() => {
    const stack = stackRef.current
    const progress = progressRef.current
    if (!stack || !progress) return undefined

    const panels = Array.from(stack.children)

    function updateProgress() {
      const { top, height } = progress.getBoundingClientRect()
      const readingPoint = top + height / 2
      const index = Math.max(0, panels.findLastIndex((panel) => panel.getBoundingClientRect().top <= readingPoint))
      if (index === lastStep.current) return
      lastStep.current = index
      setActiveIndex(index)
    }

    // Short panels hold below the Back to work pill. Tall panels keep scrolling
    // until their bottom fits in view, then hold at the resulting offset.
    function measurePanel(panel) {
      panel.style.setProperty('--panel-height', `${panel.offsetHeight}px`)
    }

    const scroll = observeVisibleScroll(
      stack,
      '(min-width: 64rem) and (prefers-reduced-motion: no-preference)',
      updateProgress,
    )
    const observer = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        if (target !== stack) measurePanel(target)
      }
      scroll.schedule()
    })
    for (const panel of panels.slice(0, -1)) {
      measurePanel(panel)
      observer.observe(panel)
    }
    observer.observe(stack)
    return () => {
      observer.disconnect()
      scroll.disconnect()
    }
  }, [])

  return (
    <div className="mt-8 lg:mt-12">
      <Container>
        <div className="border-t border-line pt-6">
          <h3 className="type-subsection">Motivation mechanics</h3>
          <p className="mt-2 max-w-2xl type-body">{motivation.intro}</p>
        </div>
      </Container>

      <div className="isolate mt-6 grid">
        <div ref={stackRef} className="col-start-1 row-start-1 flex flex-col gap-4 lg:motion-safe:gap-12">
          {steps.map(({ driver, screen, placeholder }, index) => (
            <div
              key={driver.label}
              className="relative not-first:rounded-panel not-first:bg-paper
                not-first:before:pointer-events-none not-first:before:absolute not-first:before:inset-0 not-first:before:rounded-panel not-first:before:opacity-20
                not-first:before:shadow-[0_-8px_12px_-6px_var(--color-ink)] not-first:before:[clip-path:inset(-1rem_0_calc(100%_-_var(--radius-panel)))]
                lg:motion-safe:not-last:sticky lg:motion-safe:not-last:top-[min(8rem,calc(100dvh_-_var(--panel-height,0px)_-_1.5rem))]"
            >
              <Container className="py-4">
                <figure className="grid items-start gap-y-3 lg:motion-safe:grid-cols-[auto_minmax(0,1fr)] lg:motion-safe:gap-x-8">
                  <div className="w-60 max-w-full sm:w-64">
                    {screen ? (
                      <PhoneScreen screen={screen} size="lg" className="max-w-full" />
                    ) : (
                      <div className="aspect-[390/844] overflow-hidden rounded-panel border border-line bg-paper-muted text-center shadow-soft">
                        <ImagePlaceholder label={placeholder} />
                      </div>
                    )}
                  </div>
                  <figcaption>
                    <p className="type-label text-accent-dark">{driver.label}</p>
                    <h4 className="mt-1 type-compact-subsection">{driver.title}</h4>
                    <p className="mt-2 type-body">{driver.body}</p>
                    <div aria-hidden="true" className="mt-3 mr-6 hidden h-px bg-line lg:motion-safe:block" />
                    <MotivationProgress steps={steps} activeIndex={index} className="mt-3 flex gap-2 lg:motion-safe:hidden" />
                  </figcaption>
                </figure>
              </Container>
            </div>
          ))}
        </div>

        <div ref={progressRef} className="pointer-events-none sticky top-52 z-10 col-start-1 row-start-1 mt-20 hidden self-start lg:motion-safe:block">
          <Container className="flex justify-end">
            <MotivationProgress steps={steps} activeIndex={activeIndex} className="flex flex-col gap-2" />
          </Container>
        </div>
      </div>
    </div>
  )
}

function VirtualCoachCaseStudy() {
  const limitationPairs = prototypeLimitations.pairs.map((pair) => ({
    evidenceText: pair.designed,
    responseText: pair.limitation,
  }))

  return (
    <>
      <BackToWorkLink />
      <VirtualCoachHero />

      {/* 01 — Where it started. STANDARD. Facts render as a compact,
          divider-separated list (dt/dd, matching the hero's own metadata
          pattern) instead of three bordered cards — this is light context,
          not content that needs a container. */}
      <Section background="muted" containerSize="content" spacing="chapter">
        <SectionTitle title="Where it started" />
        <div className="mt-3 grid gap-12 lg:grid-cols-[0.6fr_0.4fr] lg:items-start">
          <div className="max-w-2xl space-y-4">
            {context.intro.map((paragraph) => (
              <p key={paragraph} className="type-body">
                {paragraph}
              </p>
            ))}
          </div>
          <dl className="divide-y divide-line border-y border-line sm:border-0 sm:divide-y-0 sm:space-y-4">
            {context.facts.map((fact) => (
              <div key={fact.label} className="py-3 sm:border-t sm:border-line sm:py-3 sm:first:border-t-0 sm:first:pt-0">
                <dt className="type-label">{fact.label}</dt>
                <dd className="mt-1 type-metadata-value">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section containerSize="content" spacing="chapter">
        <SectionTitle title="The challenge" />
        <div className="mt-3 max-w-3xl">
          <p className="type-body">{challenge.body}</p>
          <p className="mt-8 max-w-xl type-subsection">{challenge.question}</p>

          <p className="mt-6 type-body">To answer that, the experience needed to help users:</p>
          <ol role="list" className="mt-3 space-y-4">
            {challenge.objectives.map((objective, index) => (
              <li key={objective.label} className="flex items-start gap-3">
                <div aria-hidden="true" className="flex shrink-0 flex-col items-center self-stretch">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-raspberry text-sm font-semibold text-paper">
                    {index + 1}
                  </span>
                  {index < challenge.objectives.length - 1 && <span className="mt-2 -mb-2 w-px flex-1 bg-line" />}
                </div>
                <div>
                  <p className="type-compact-subsection">{objective.label}</p>
                  <p className="mt-1 type-body">{objective.body}</p>
                </div>
              </li>
            ))}
          </ol>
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
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {users.personas.map((persona) => (
            <div key={persona.label} className="rounded-panel border border-line bg-paper-muted p-6">
              <p className="type-label">{persona.label}</p>
              <h3 className="mt-3 type-compact-subsection">{persona.title}</h3>
              <div className="mt-2">
                <DotList items={persona.points} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 max-w-3xl">
          <p className="type-body font-semibold">{users.needsIntro}</p>
          <ul className="mt-2 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {users.needs.map((need) => (
              <li key={need} className="flex gap-2 type-body">
                <Dot />
                {need}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section background="muted" containerSize="content" spacing="chapter">
        <SectionTitle title="What the research told me" subtitle={research.intro} />
        <div className="mt-6 grid divide-y divide-line rounded-panel border border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {research.stats.map((stat) => (
            <div key={stat.value + stat.label} className="p-4 sm:p-5">
              <StatCallout {...stat} />
            </div>
          ))}
        </div>

        <div className="mt-8">
          <p className="max-w-3xl type-body">{decisions.intro}</p>
          <div className="mt-3 overflow-hidden rounded-panel border border-line">
            <table role="table" className="block w-full table-fixed border-collapse wrap-break-word sm:table">
              <caption className="sr-only">Research insights and design responses</caption>
              <thead role="rowgroup" className="block border-b border-line sm:table-header-group">
                <tr role="row" className="grid grid-cols-2 sm:table-row">
                  <th role="columnheader" scope="col" className="px-4 py-3 text-left type-label">Research insight</th>
                  <td aria-hidden="true" className="hidden w-8 sm:table-cell" />
                  <th role="columnheader" scope="col" className="px-4 py-3 text-left type-label">Design response</th>
                </tr>
              </thead>
              <tbody role="rowgroup" className="block divide-y divide-line sm:table-row-group">
                {decisions.pairs.map(({ top, topText, bottomText }) => (
                  <tr key={topText} role="row" className="grid gap-2 px-4 py-3 sm:table-row sm:p-0">
                    <td role="cell" className="align-top type-body sm:px-4 sm:py-3">
                      {topText}
                      {top === 'Design goal' && (
                        <>
                          <sup aria-hidden="true" className="ml-0.5 text-accent-dark">*</sup>
                          <span className="sr-only"> (design goal, not a direct research finding)</span>
                        </>
                      )}
                    </td>
                    <td aria-hidden="true" className="text-center align-middle text-ink-muted">
                      <span className="inline-block rotate-90 sm:rotate-0">→</span>
                    </td>
                    <td role="cell" className="align-top type-body font-semibold sm:px-4 sm:py-3">{bottomText}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 type-caption">* Design goal, not a direct research finding.</p>
        </div>
      </Section>

      <Section background="muted" containerSize="wide" container={false} spacing="chapter">
        <Container size="content">
          <SectionTitle title="Mapping the experience" subtitle={flow.intro} />
        </Container>
        <Container size="wide">
          <figure className="mt-6">
            <div className="relative overflow-hidden rounded-panel border border-line bg-paper shadow-soft">
              <img {...flow.diagram} loading="lazy" className="block h-auto w-full brightness-95" />
              {/* The PNG uses the same pink for the arrows and node fills. Tint only the band between the nodes. */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-accent-dark mask-no-repeat [mask-size:100%_100%] [clip-path:inset(34.5%_0)]"
                style={{ maskImage: `url("${flow.diagram.src}")` }}
              />
            </div>
            <figcaption aria-hidden="true" className="mt-2 type-caption lg:hidden">
              {flow.diagram.alt}
            </figcaption>
          </figure>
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
          <div className="mt-6">
            <LearningLoopDiagram steps={learningSystem.loop} />
          </div>
        </Container>
      </Section>

      {/* Progression, mechanics and supporting features share the chapter. */}
      <Section container={false} spacing="chapter">
        <Container>
          <SectionTitle title="Designing for motivation" subtitle={learningSystem.motivationIntro} />

          <BuildingProgression />
        </Container>

        <MotivationMechanics />

        <Container className="mt-8 lg:mt-12">
          <div className="border-t border-line pt-6">
            <h3 className="type-subsection">{beyondLesson.heading}</h3>
            <p className="mt-2 max-w-2xl type-body">{beyondLesson.sectionIntro}</p>

            <div className="mt-6 grid grid-cols-1 gap-y-6 min-[1152px]:grid-cols-[repeat(2,minmax(0,max-content))] min-[1152px]:items-start min-[1152px]:gap-x-16">
              <div className="flex flex-col gap-y-4 sm:flex-row sm:items-start sm:gap-x-10">
                <PhoneScreen screen={screens.habits} size="md" />
                <div>
                  <p className="type-label">
                    {beyondLesson.items[1].category}
                  </p>
                  <p className="mt-1 type-compact-subsection">{beyondLesson.items[1].label}</p>
                  <p className="mt-2 max-w-3xs type-body">{beyondLesson.items[1].body}</p>
                </div>
              </div>
              <div className="flex flex-col gap-y-4 sm:flex-row sm:items-start sm:gap-x-10">
                <PhoneScreen screen={screens.leaderboard} size="md" />
                <div>
                  <p className="type-label">{social.category}</p>
                  <p className="mt-1 type-compact-subsection">{social.title}</p>
                  <p className="mt-2 max-w-3xs type-body">{social.intro}</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Keep the full Protein activity list beside the lesson timeline. */}
      <Section background="muted" containerSize="content" spacing="chapter">
        <SectionTitle title="From lesson to challenge" subtitle={lesson.intro} />
        <div className="mt-6 grid gap-x-12 gap-y-6 lg:grid-cols-[0.5fr_0.5fr] lg:items-start">
          <Timeline items={lesson.steps} />
          <PhoneScreen
            screen={screens.level2}
            size="lg"
            className="mx-auto"
          />
        </div>
      </Section>

      <Section background="muted" containerSize="content" spacing="chapter">
        <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
          <div>
            <SectionTitle title="Meet Coach V" subtitle={coachV.subtitle} />
            <p className="mt-6 type-body">{coachV.intro}</p>
            <div className="mt-6">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                {coachV.roles.map((role) => (
                  <li key={role} className="flex gap-2 type-body">
                    <Dot />
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex flex-wrap items-start justify-center gap-4 lg:justify-start">
            {coachV.states.map((state) => (
              <figure key={state.key}>
                <PhoneScreen screen={screens[state.key]} size="smLg" />
                <figcaption className="mt-3 text-center type-caption">
                  {state.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="mt-8">
          <h3 id="coach-v-expressions" className="type-subsection">Coach V’s expressions</h3>
          <p className="mt-2 max-w-2xl type-body">
            I designed these expressions to give Coach V a range of reactions, from a friendly welcome to encouragement and celebration.
          </p>
          <ul role="list" aria-labelledby="coach-v-expressions" className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {coachV.expressions.map(({ src, alt, caption }) => (
              <li key={src}>
                <figure className="flex flex-col items-center">
                  <img src={src} alt={alt} width={80} height={95} loading="lazy" className="h-auto w-19 lg:w-20" />
                  <figcaption className="mt-2 text-center type-caption">{caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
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
        <p className="mt-3 type-label">{testing.badge}</p>
        <p className="mt-2 max-w-2xl type-body">{testing.intro}</p>
        <div className="mt-6 grid gap-10 sm:grid-cols-3">
          {testing.stats.map((stat) => (
            <StatCallout key={stat.value} {...stat} />
          ))}
        </div>
        <p className="mt-6 type-caption">{testing.note}</p>

        <div className="mt-6 max-w-2xl border-t border-line pt-6">
          <h3 className="type-compact-subsection">{testing.limitationsHeading}</h3>
          <div className="mt-2">
            <DotList items={testing.limitations} />
          </div>
        </div>

        <div className="mt-6 border-t border-line pt-6">
          <h3 className="type-compact-subsection">Where the platform fell short</h3>
          <p className="mt-2 max-w-2xl type-body">{prototypeLimitations.intro}</p>
          <div className="mt-6">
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
          <div className="mt-6 max-w-2xl">
            <p className="type-label">
              Also planned, but not functional in the prototype
            </p>
            <ul className="mt-2 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {prototypeLimitations.extra.map((item) => (
                <li key={item} className="flex gap-2 type-body">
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
          to it. */}
      <Section background="muted" containerSize="content" spacing="chapter">
        <SectionTitle title="Revisiting Virtual Coach" />
        <div className="mt-3 max-w-2xl space-y-4">
          {revisit.body.map((paragraph) => (
            <p key={paragraph} className="type-body">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-panel border border-line p-6">
            <p className="type-label">{revisit.then.label}</p>
            <ul className="mt-2 space-y-2">
              {revisit.then.items.map((item) => (
                <li key={item} className="type-body">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-panel border border-accent-dark/30 bg-accent-soft/30 p-6">
            <p className="type-label text-accent-dark">{revisit.now.label}</p>
            <ul className="mt-2 space-y-2">
              {revisit.now.items.map((item) => (
                <li key={item} className="type-body">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section containerSize="content" spacing="chapter">
        <SectionTitle title="What I'd test next" subtitle={nextSteps.intro} />
        <div className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {nextSteps.items.map((question, index) => (
            <div key={question.label} className="border-t border-line pt-4">
              <p className="type-label">{String(index + 1).padStart(2, '0')}</p>
              <p className="mt-1 type-compact-subsection">{question.label}</p>
              <p className="mt-2 type-body">{question.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* No background override — 'default' is already ReflectionSection's
          own default, matching "What I'd test next" right above it as the
          closing background group. */}
      <ReflectionSection {...reflection} compactSpacing />
      <ContactCta />
    </>
  )
}

export default VirtualCoachCaseStudy
