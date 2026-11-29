import { motion, useReducedMotion } from 'framer-motion'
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
function CaseHero({
  title,
  description,
  role,
  focus,
  timeline,
  tools = [],
  team,
  responsibilities,
  heroImage,
  coverAspect = 'aspect-video',
  showCover = true,
  children,
}) {
  const shouldReduceMotion = useReducedMotion()
  const containerMotion = shouldReduceMotion
    ? {}
    : { initial: 'hidden', animate: 'visible', variants: staggerContainer(0.12, 0.1) }
  const itemMotion = shouldReduceMotion ? {} : { variants: fadeInUp }

  return (
    <Section
      animate={false}
      spacing="caseHero"
      className={showCover ? '' : 'pb-8! sm:pb-12!'}
    >
      <motion.div {...containerMotion}>
        <motion.h1 {...itemMotion} className="max-w-3xl type-page-title">
          {title}
        </motion.h1>
        {description && (
          <motion.p {...itemMotion} className="mt-6 max-w-2xl type-lead">
            {description}
          </motion.p>
        )}

        <motion.dl {...itemMotion} className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
          {role && (
            <div>
              <dt className="type-label">Role</dt>
              <dd className="mt-1 type-metadata-value">{role}</dd>
            </div>
          )}
          {focus && (
            <div>
              <dt className="type-label">Focus</dt>
              <dd className="mt-1 type-metadata-value">{focus}</dd>
            </div>
          )}
          {timeline && (
            <div>
              <dt className="type-label">Timeline</dt>
              <dd className="mt-1 type-metadata-value">{timeline}</dd>
            </div>
          )}
          {tools.length > 0 && (
            <div>
              <dt className="type-label">Tools</dt>
              <dd className="mt-1 type-metadata-value">{tools.join(' · ')}</dd>
            </div>
          )}
          {team && (
            <div>
              <dt className="type-label">Team</dt>
              <dd className="mt-1 type-metadata-value">{team}</dd>
            </div>
          )}
          {responsibilities && (
            <div>
              <dt className="type-label">Responsibilities</dt>
              <dd className="mt-1 max-w-xs type-metadata-value">{responsibilities}</dd>
            </div>
          )}
        </motion.dl>

        {children && (
          <motion.p {...itemMotion} className="mt-4 max-w-2xl type-body">
            {children}
          </motion.p>
        )}

        {showCover && (
          <motion.div
            {...itemMotion}
            className="mt-10 overflow-hidden rounded-panel border border-line bg-paper-muted shadow-lifted"
          >
            <div className={coverAspect}>
              {heroImage ? (
                <img src={heroImage} alt={title} className="h-full w-full object-cover" />
              ) : (
                <ImagePlaceholder label="Hero image coming soon" />
              )}
            </div>
          </motion.div>
        )}
      </motion.div>
    </Section>
  )
}

export default CaseHero
