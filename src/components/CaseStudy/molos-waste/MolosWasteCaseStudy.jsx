import BackToWorkLink from '../BackToWorkLink'
import Section from '../../Section'
import SectionTitle from '../../SectionTitle'

const fieldwork = [
  { value: '5', label: 'Field visits' },
  { value: '7', label: 'Observation zones' },
  { value: '16', label: 'Interviews' },
]

const icebergLayers = [
  { title: 'Events', detail: 'We found litter on lawns, in bushes and around bins, including cigarette butts on the grass during three separate visits.' },
  { title: 'Patterns', detail: 'Many interviewees considered Molos clean overall. Frequent visitors and cleaning staff reported more litter on busy weekends, especially on Sundays.' },
  { title: 'Structures', detail: 'Bins were harder to reach from some lawns, and faded or unclear recycling signs made correct disposal harder. Cleaning crews worked daily and handed out bags on busy Sundays.' },
  { title: 'Mental models', detail: 'Many people saw cleanliness as a shared responsibility. One interviewee noted that seeing litter already on the ground can make leaving more feel acceptable.' },
]

const scenes = [
  { title: 'A picnic at Molos', detail: 'Friends meet on the grass to unwind and spend time together.' },
  { title: 'What gets left behind', detail: 'Someone drops litter. The group leaves without clearing the picnic spot.' },
  { title: 'Someone else picks it up', detail: 'One friend returns for something she forgot and sees a cleaner dealing with what they left behind.' },
  { title: 'Small acts add up', detail: 'She imagines what Molos could look like if other visitors kept doing the same thing.' },
  { title: 'One person speaks up', detail: 'The story returns to the picnic. She asks her friends to pick up their litter before they leave.' },
]

function MolosWasteCaseStudy({ project }) {
  return (
    <>
      <BackToWorkLink />
      <Section spacing="caseHero" animate={false}>
        <SectionTitle
          as="h1"
          titleStyle="type-page-title"
          title={project.title}
          subtitle={project.description}
        />
        <p className="mt-5 type-body">
          CIS 445 · Group project at Cyprus University of Technology · Autumn 2026
        </p>
        <p className="mt-4 max-w-2xl type-body">
          <strong>My contribution.</strong> I designed our early project artefacts, including the
          Molos 2050 vision and the stakeholder map. During fieldwork, I took notes and rotated
          interview roles with my teammates.
        </p>
      </Section>

      <Section background="muted" spacing="chapter" animate={false}>
        <SectionTitle title="Understanding how people use Molos" />
        <p className="mt-4 max-w-2xl type-body">
          Molos is a waterfront park where people walk, exercise and meet friends. We wanted to
          understand where litter accumulated, what made disposal easier or harder, and how visitors
          and cleaning staff understood their responsibilities.
        </p>
        <ul className="mt-6 grid max-w-2xl grid-cols-3 gap-3 rounded-panel border border-line bg-paper p-4 sm:p-6">
          {fieldwork.map(({ value, label }) => (
            <li key={label}>
              <strong className="block type-subsection">{value}</strong>
              <span className="type-caption">{label}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl type-body">
          We photographed litter on weekdays and weekends and used a Greek and English interview
          guide. We used empathy maps to compare perspectives from residents, visitors, local
          workers and municipal staff.
        </p>
      </Section>

      <Section spacing="chapter" animate={false}>
        <SectionTitle title="What the litter revealed" />
        <p className="mt-4 max-w-2xl type-body">
          The Iceberg Model helped us connect what we saw on the lawns with the conditions and
          habits that let litter build up.
        </p>
        <dl className="mt-6 max-w-3xl divide-y divide-line border-y border-line">
          {icebergLayers.map(({ title, detail }) => (
            <div key={title} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-5">
              <dt className="type-subsection">{title}</dt>
              <dd className="type-body">{detail}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section background="muted" spacing="chapter" animate={false}>
        <SectionTitle title="Choosing a behaviour the video could address" />
        <div className="mt-4 max-w-2xl space-y-4 type-body">
          <p>
            We focused on people sitting on the grass to relax, picnic or meet friends. The
            behaviour we wanted to encourage was specific. Before leaving, check the grass and
            take your rubbish and cigarette butts with you.
          </p>
          <p>
            The repeated litter on the lawns and interviews about personal responsibility pointed
            us toward that moment. Better bin placement and clearer signs were opportunities for
            the wider site, while the video could show what visitors can do at the end of a picnic.
          </p>
        </div>
      </Section>

      <Section spacing="chapter" animate={false}>
        <SectionTitle title="From fieldwork to storyboard" />
        <p className="mt-4 max-w-2xl type-body">
          We developed a five-scene storyboard and audiovisual script titled{' '}
          <strong lang="el">Άλλαξε εσύ, πριν αλλάξουν όλα γύρω σου</strong>. The story makes the
          cleaner’s work visible and lets one friend model the behaviour we wanted viewers to try.
        </p>
        <ol className="mt-6 max-w-3xl list-decimal space-y-4 pl-6 marker:font-semibold marker:text-accent-dark">
          {scenes.map(({ title, detail }) => (
            <li key={title} className="pl-2 type-body">
              <h3 className="font-semibold text-ink">{title}</h3>
              <p className="mt-1">{detail}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-2xl type-body">
          The storyboard and script are the documented outputs. Whether the message changes what
          visitors do before leaving would need to be tested.
        </p>
      </Section>
    </>
  )
}

export default MolosWasteCaseStudy
