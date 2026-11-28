import { motion, useReducedMotion } from 'framer-motion'
import Container from './Container'
import { fadeInUp, revealOnce } from '../lib/motion'

// `bg-paper` / `bg-paper-muted` / `bg-ink` (Tailwind, from the theme
// tokens) set background-color only. `bg-texture-*` (hand-written CSS in
// index.css — see the materiality-pass-3 comment there) sets the actual
// visible grain texture plus the section's lighting gradients, as one
// consolidated background-image list. Different properties, so both
// apply with no conflict.
const BACKGROUNDS = {
  default: 'bg-paper bg-texture-paper',
  muted: 'bg-paper-muted bg-texture-paper-muted',
  ink: 'bg-ink text-paper bg-texture-ink',
}

// 'default' is the normal inter-section rhythm (Home, About, Projects,
// Contact — large standalone modules, one per page). 'hero' is for
// whichever section sits first on a page, directly under the sticky nav —
// the same bottom padding as 'default' (still needs to separate from
// whatever follows), but a reduced top (the nav's own height/border
// already provides separation, so a full section's worth of top padding on
// top of that reads as an oversized gap rather than intentional breathing
// room).
//
// 'chapter' and 'caseHero' exist for the two case-study pages specifically
// — a continuous editorial narrative reads differently from a page of
// large standalone modules. Two adjacent 'default' sections combine to a
// 224px (desktop) / 160px (mobile) gap at their shared boundary; measured
// live across Keg & Barrel (7 chapters) and Virtual Coach (13 chapters),
// that reads as generous breathing room once, but as the page's dominant
// rhythm once it repeats 6–12 times — every chapter feels like the start
// of a new page rather than the next beat of the same story. 'chapter'
// combines to 192px/128px instead — still clearly a chapter break
// (background color changes at the same boundary), without dominating a
// long page. 'caseHero' gives a case-study hero the same bottom value as
// 'chapter', so hero → first chapter reads as one consistent rhythm with
// every later chapter → chapter transition, rather than a one-off larger
// gap at the top of the page.
const PADDING = {
  default: 'py-20 sm:py-28',
  hero: 'pt-12 sm:pt-16 pb-20 sm:pb-28',
  chapter: 'py-16 sm:py-24',
  // Paint the opening behind the transparent h-14 BackToWorkLink wrapper.
  caseHero: '-mt-14 pt-17 pb-16 sm:pb-24',
}

// Long chapters may never fit 20% of their height in the viewport.
const chapterReveal = { ...revealOnce, amount: 'some' }

function Section({
  id,
  as = 'section',
  background = 'default',
  containerSize = 'content',
  container = true,
  animate = true,
  spacing = 'default',
  className = '',
  artwork = null,
  children,
  ...props
}) {
  const shouldReduceMotion = useReducedMotion()
  const MotionTag = motion[as]
  const content = container ? <Container size={containerSize}>{children}</Container> : children

  const revealProps =
    animate && !shouldReduceMotion
      ? {
          initial: 'hidden',
          whileInView: 'visible',
          viewport: spacing === 'chapter' ? chapterReveal : revealOnce,
          variants: fadeInUp,
        }
      : {}

  return (
    <MotionTag
      id={id}
      className={`${artwork ? 'relative overflow-hidden' : ''} ${PADDING[spacing]} ${BACKGROUNDS[background]} ${className}`}
      {...revealProps}
      {...props}
    >
      {artwork}
      {/* When artwork is present, content needs its own stacking context
          above it — an absolutely-positioned sibling with z-index:auto
          paints above static in-flow siblings regardless of DOM order
          (a CSS stacking quirk), so without this the artwork could paint
          over the real content instead of behind it. No-op — same
          `content` node as before — when artwork is null, so every
          existing caller renders byte-for-byte identically. */}
      {artwork ? <div className="relative z-10">{content}</div> : content}
    </MotionTag>
  )
}

export default Section
