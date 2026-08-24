import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Section from '../Section'
import ImagePlaceholder from '../ImagePlaceholder'
import { fadeInUp, staggerContainer } from '../../lib/motion'

// Mount-triggered stagger, same rationale as the homepage Hero — this is
// the first thing visible when the page loads, not something scrolled into.
// `responsibilities` is optional — a single short scope/ownership line
// (e.g. "Led solo, end to end") that a project can fold into the hero's
// own metadata row instead of repeating in a separate section further
// down the page. Renders nothing when omitted, so every existing caller
// is unaffected.
// `spacing="caseHero"` (not the generic `"hero"` every other page's hero
// uses) gives this section's bottom padding the same value as every later
// case-study chapter's own top/bottom padding — hero → first chapter reads
// as the same rhythm as chapter → chapter, not a one-off larger gap.
function CaseHero({ title, description, role, timeline, tools = [], responsibilities, heroImage }) {
  const shouldReduceMotion = useReducedMotion()
  const containerMotion = shouldReduceMotion
    ? {}
    : { initial: 'hidden', animate: 'visible', variants: staggerContainer(0.12, 0.1) }
  const itemMotion = shouldReduceMotion ? {} : { variants: fadeInUp }

  return (
    <Section animate={false} spacing="caseHero">
      <motion.div {...containerMotion}>
        <motion.div {...itemMotion}>
          {/* The homepage's Work section (`id="work"`, see Home.jsx) is the
              only place project cards live now — the standalone /projects
              route is intentionally hidden from navigation, so this must
              not send visitors back there. `scroll-mt-16` on that section
              plus ScrollToTop's own hash handling (see ScrollToTop.jsx)
              already land the scroll position correctly below the sticky
              navbar, on both a same-page and cross-page jump. */}
          <Link to="/#work" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink">
            <span aria-hidden="true">←</span>
            Back to work
          </Link>
        </motion.div>

        <motion.p {...itemMotion} className="mt-6 text-caption font-medium uppercase tracking-wide text-accent-dark">
          Case Study
        </motion.p>
        <motion.h1 {...itemMotion} className="mt-3 max-w-3xl text-display-md sm:text-display-lg">
          {title}
        </motion.h1>
        {description && (
          <motion.p {...itemMotion} className="mt-6 max-w-2xl text-lg text-ink-soft">
            {description}
          </motion.p>
        )}

        <motion.dl {...itemMotion} className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
          {role && (
            <div>
              <dt className="text-caption font-medium uppercase tracking-wide text-ink-muted">Role</dt>
              <dd className="mt-1 text-sm text-ink-soft">{role}</dd>
            </div>
          )}
          {timeline && (
            <div>
              <dt className="text-caption font-medium uppercase tracking-wide text-ink-muted">Timeline</dt>
              <dd className="mt-1 text-sm text-ink-soft">{timeline}</dd>
            </div>
          )}
          {tools.length > 0 && (
            <div>
              <dt className="text-caption font-medium uppercase tracking-wide text-ink-muted">Tools</dt>
              <dd className="mt-1 text-sm text-ink-soft">{tools.join(' · ')}</dd>
            </div>
          )}
          {responsibilities && (
            <div>
              <dt className="text-caption font-medium uppercase tracking-wide text-ink-muted">Responsibilities</dt>
              <dd className="mt-1 max-w-xs text-sm text-ink-soft">{responsibilities}</dd>
            </div>
          )}
        </motion.dl>

        <motion.div
          {...itemMotion}
          className="mt-10 overflow-hidden rounded-panel border border-line bg-paper-muted shadow-lifted"
        >
          <div className="aspect-[16/9]">
            {heroImage ? (
              <img src={heroImage} alt={title} className="h-full w-full object-cover" />
            ) : (
              <ImagePlaceholder label="Hero image coming soon" />
            )}
          </div>
        </motion.div>
      </motion.div>
    </Section>
  )
}

export default CaseHero
