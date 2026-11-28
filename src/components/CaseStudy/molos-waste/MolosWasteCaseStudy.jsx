import BackToWorkLink from '../BackToWorkLink'
import Section from '../../Section'
import SectionTitle from '../../SectionTitle'

function MolosWasteCaseStudy({ project }) {
  return (
    <>
      <BackToWorkLink />
      <Section spacing="caseHero" animate={false}>
        <SectionTitle
          as="h1"
          titleStyle="type-page-title"
          eyebrow="CIS 445 · Design for Social Impact"
          title={project.title}
          subtitle={project.description}
        />
        <p className="mt-5 type-body">Group project · Cyprus University of Technology</p>
      </Section>

      <Section background="muted" spacing="chapter" animate={false}>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="type-subsection">What we found at Molos</h2>
            <p className="mt-3 max-w-prose type-body">
              Our team gathered perspectives from 16 participants. We used empathy maps and the
              Iceberg Model to connect visible litter with recurring patterns and conditions,
              including busier weekends, bin placement and faded signs.
            </p>
          </div>
          <div>
            <h2 className="type-subsection">From fieldwork to storyboard</h2>
            <p className="mt-3 max-w-prose type-body">
              We focused the message on people who spend time on the lawns. The storyboard opens
              with friends setting up a picnic and uses that familiar scene to ask visitors to
              pick up their litter before they leave.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}

export default MolosWasteCaseStudy
