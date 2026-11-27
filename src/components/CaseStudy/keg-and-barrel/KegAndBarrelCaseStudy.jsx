import { Link } from 'react-router-dom'
import Container from '../../Container'
import Section from '../../Section'
import SectionTitle from '../../SectionTitle'
import CaseHero from '../CaseHero'
import ReflectionSection from '../ReflectionSection'
import ImagePlaceholder from '../../ImagePlaceholder'
import ContactCta from '../../ContactCta'
import projects from '../../../data/projects'
import { challenge, understanding, structuring, designingExperience, finalWebsite, outcome, reflection } from '../../../data/kegAndBarrel'

// Chapter headings use SectionTitle. Peer headings within each chapter
// use the compact subsection role.
//
// Background rhythm is a plain, gap-free alternation between the two
// existing Section tokens (`default` = bg-paper, `muted` = bg-paper-muted)
// — no new colors. Section boxes sit directly adjacent with no margin
// between them, so a background change happens exactly at the shared
// edge, with each section's own bg-texture-* gradient intact right up to
// that line — never a gap that exposes the plain body background as a
// seam. Sequence (see the top-to-bottom list at each Section below):
//   Hero(unstyled) → Challenge(muted) → Understanding(default) →
//   Structuring(muted) → Designing(default) → Final Website(muted) →
//   Outcome(default) → Reflection(muted) → ContactCta(ink, fixed sitewide).
// Structuring differs from both neighbors, which is what signals "new
// chapter" — no extra margin needed.
//
function Dot() {
  return <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-muted" aria-hidden="true" />
}

function DotList({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-2 type-body">
          <Dot />
          {item}
        </li>
      ))}
    </ul>
  )
}

// A small, deliberately simple site-flow diagram — three nodes, one
// direction, no branching. Not the same component as Virtual Coach's
// VirtualCoachUserFlow (a genuinely different, hub-and-spoke shape) —
// forcing one shared "flow diagram" component across two structurally
// different diagrams would need more configuration surface than either
// one actually needs. A real `<ol>` (this is a genuine sequence, not
// decorative numbering) with the connector glyph switching between ↓
// (mobile, stacked) and → (sm+, row) the same way EvidenceResponse's
// connector does — decorative, aria-hidden, the node labels themselves
// carry the meaning.
function SiteFlowDiagram({ steps }) {
  return (
    <ol className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-4">
      {steps.map((step, index) => (
        <li key={step} className="flex flex-col items-stretch gap-3 sm:flex-1 sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center justify-center rounded-control border border-line bg-paper px-6 py-6 text-center shadow-soft">
            <p className="type-compact-subsection">{step}</p>
          </div>
          {index < steps.length - 1 && (
            <span aria-hidden="true" className="flex items-center justify-center type-body">
              <span className="sm:hidden">↓</span>
              <span className="hidden sm:inline">→</span>
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}

function KegAndBarrelCaseStudy() {
  const project = projects.find((item) => item.id === 'keg-and-barrel')

  return (
    <>
      {/* Match Navbar's h-16 plus its bottom border, below its menu layer. */}
      <div className="pointer-events-none sticky top-[calc(var(--spacing)*16_+_1px)] z-30 pt-3">
        <Container>
          <Link
            to="/#work"
            className="pointer-events-auto inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-paper px-3 type-button-sm text-ink-muted shadow-soft hover:text-ink"
          >
            <span aria-hidden="true">←</span>
            Back to work
          </Link>
        </Container>
      </div>
      <CaseHero {...project} coverAspect="aspect-[3/2]" />

      {/* 01 — Project Foundations. The major-chapter heading uses the same
          SectionTitle/h2 treatment as every other chapter. Under it, The
          Challenge / Target audience / Goals are three peer categories, all
          at the h3 category tier (see the top-of-file note), all at the
          same prose measure, all in the shared `content`-width container
          with prose held to max-w-3xl so this section's left edge and line
          length match every other section. "The Challenge" no longer has
          its own SectionTitle/h2 — that's what previously made Target
          audience and Goals read as subsections underneath it instead of
          peers beside it. All three category paragraphs now share the same
          muted `text-ink-soft` body treatment too — the Challenge statement
          no longer gets its own heavier text-lg/font-medium/text-ink
          styling, so none of the three categories outweighs the others. */}
      <Section background="muted" containerSize="content" spacing="chapter">
        <SectionTitle title="Project Foundations" />
        <div className="mt-3 max-w-3xl">
          <h3 className="type-compact-subsection">The Challenge</h3>
          <p className="mt-2 type-body">{challenge.problem}</p>
        </div>
        <div className="mt-6 max-w-3xl">
          <h3 className="type-compact-subsection">Target audience</h3>
          <p className="mt-2 type-body">{challenge.context}</p>
        </div>
        <div className="mt-6 max-w-3xl">
          <h3 className="type-compact-subsection">Goals</h3>
          <div className="mt-2">
            <DotList items={challenge.goals} />
          </div>
        </div>
      </Section>

      {/* 02 — Understanding the Experience. One research narrative, read
          top to bottom: introductory context (the SectionTitle subtitle),
          the comparative/best-practice research explanation, the
          competitor evidence that backs it up (grouped directly beneath
          the research it supports, not detached behind its own rule), and
          finally Key Insight — the section's one pull-statement, styled
          as the conclusion of everything above it, set off by a single
          rule rather than another mid-section block. */}
      <Section containerSize="content" spacing="chapter">
        <SectionTitle title="Understanding the Experience" subtitle={understanding.intro} />
        <div className="mt-6 max-w-3xl">
          <h3 className="type-compact-subsection">{understanding.research.heading}</h3>
          <p className="mt-2 type-body">{understanding.research.body}</p>
        </div>

        <div className="mt-6 max-w-5xl">
          <h3 className="type-compact-subsection">{understanding.competitors.heading}</h3>
          <div className="mt-6 grid gap-8 sm:grid-cols-2 sm:gap-0 sm:divide-x sm:divide-line">
            {understanding.competitors.items.map((item, index) => (
              <div key={item.name} className={index === 0 ? 'sm:pr-8' : 'sm:pl-8'}>
                <div className="overflow-hidden rounded-panel bg-paper-muted">
                  <div className="aspect-[4/3]">
                    {item.src ? (
                      <img src={item.src} alt={`${item.name} website screenshot`} className="h-full w-full object-cover" />
                    ) : (
                      <ImagePlaceholder label={`${item.name} — screenshot coming soon`} />
                    )}
                  </div>
                </div>
                <p className="mt-3 type-compact-subsection">{item.name}</p>
                <p className="mt-2 type-body">{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 max-w-3xl border-t border-line pt-6">
          <p className="type-label text-accent-dark">{understanding.insight.heading}</p>
          <div className="mt-2 space-y-3">
            {understanding.insight.items.map((item) => (
              <p key={item} className="type-lead">
                {item}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section background="muted" spacing="chapter">
        <SectionTitle title="Structuring the Website" />
        <div className="mt-3 max-w-3xl">
          <p className="type-body">{structuring.description}</p>
          <div className="mt-6">
            <SiteFlowDiagram steps={structuring.flow} />
          </div>
        </div>
      </Section>

      <Section spacing="chapter">
        <SectionTitle title="Designing the Experience" />
        <div className="mt-3 grid gap-x-12 gap-y-6 lg:grid-cols-[0.62fr_0.38fr] lg:items-start">
          <div className="max-w-3xl space-y-6">
            <p className="type-body">{designingExperience.process}</p>
            <p className="type-body">{designingExperience.system}</p>
          </div>
          {designingExperience.images.map((image) => (
            <div key={image.caption} className="mx-auto w-full max-w-sm overflow-hidden rounded-panel border border-line bg-paper shadow-soft">
              <div className="aspect-[3/4]">
                {image.src ? (
                  <img src={image.src} alt={image.caption} className="h-full w-full object-cover" />
                ) : (
                  <ImagePlaceholder label="Menu page coming soon" />
                )}
              </div>
              <p className="border-t border-line p-4 type-caption">{image.caption}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="muted" spacing="chapter">
        <SectionTitle title="Final Website" subtitle={finalWebsite.intro} />
        <div className="mt-6 grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_12rem] lg:grid-cols-[minmax(0,1fr)_14rem]">
          {finalWebsite.images.map((image) => {
            const isDesktop = image.span === 'wide'

            return (
              <figure key={image.caption} className={isDesktop ? 'min-w-0' : 'mx-auto w-40 md:w-full'}>
                <div className="overflow-hidden rounded-panel border border-line bg-paper shadow-lifted">
                  <div className={isDesktop ? 'aspect-[16/10] text-center' : 'aspect-[9/19.5] text-center'}>
                    {image.src ? (
                      <img src={image.src} alt={image.caption} className="h-full w-full object-cover" />
                    ) : (
                      <ImagePlaceholder label={`${image.caption}, coming soon`} />
                    )}
                  </div>
                </div>
                <figcaption className="mt-3 type-caption">{image.caption}</figcaption>
              </figure>
            )
          })}
        </div>
      </Section>

      {/* 06 — Outcome. Same `content`-width container as the rest of the
          case study, prose held to max-w-3xl. No summary paragraph — the
          outcome bullets carry the section on their own, the same closing
          beat as before, just without a lead-in restating what they
          already say. No chapter number: this and Reflection are the
          closing beat, not another numbered chapter. Background is
          `default` (not muted) to differ from Final Website right before
          it; Reflection right after keeps its existing `muted`, so the
          two still differ from each other too — see the top-of-file
          alternation note. */}
      <Section containerSize="content" spacing="chapter">
        <SectionTitle title="Outcome" />
        <div className="mt-3 max-w-3xl">
          <DotList items={outcome.improvements} />
        </div>
      </Section>

      {/* 'muted' — differs from Outcome right before it, continuing the
          alternation through to the end of the page (see the top-of-file
          note). */}
      <ReflectionSection {...reflection} background="muted" compactSpacing />
      <ContactCta />
    </>
  )
}

export default KegAndBarrelCaseStudy
