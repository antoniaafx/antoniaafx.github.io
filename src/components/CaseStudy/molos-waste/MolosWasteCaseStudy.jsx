import { useState } from 'react'
import BackToWorkLink from '../BackToWorkLink'
import CaseHero from '../CaseHero'
import ReflectionSection from '../ReflectionSection'
import ImagePlaceholder from '../../ImagePlaceholder'
import Section from '../../Section'
import SectionTitle from '../../SectionTitle'
import molos2050 from '../../../assets/images/projects/molos-waste/molos-2050.webp'
import stakeholderMap from '../../../assets/images/projects/molos-waste/stakeholder-map.webp'
import fieldwork01 from '../../../assets/images/projects/molos-waste/fieldwork-01.png'
import fieldwork05 from '../../../assets/images/projects/molos-waste/fieldwork-05.png'
import fieldwork16 from '../../../assets/images/projects/molos-waste/fieldwork-16.png'
import fieldwork18 from '../../../assets/images/projects/molos-waste/fieldwork-18.png'
import fieldwork35 from '../../../assets/images/projects/molos-waste/fieldwork-35.png'
import fieldwork21 from '../../../assets/images/projects/molos-waste/fieldwork-21.png'

const fieldwork = [
  { value: '5', label: 'Field visits' },
  { value: '7', label: 'Observation zones' },
  { value: '16', label: 'Interviews' },
]

const fieldworkPhotos = [
  {
    date: '8 October 2026',
    dateTime: '2026-10-08',
    photos: [
      { src: fieldwork01, width: 1186, height: 873, alt: 'Cigarette butts and small pieces of litter in the grass beside a path.', caption: 'Cigarette butts on the lawn.' },
      { src: fieldwork05, width: 883, height: 631, alt: 'Three recycling compartments with waste visible inside.', caption: 'Waste inside the recycling compartments.' },
    ],
  },
  {
    date: '9 October 2026',
    dateTime: '2026-10-09',
    photos: [
      { src: fieldwork16, width: 454, height: 604, alt: 'Discarded cigarette butts in the grass.', caption: 'Cigarette butts in the grass.' },
      { src: fieldwork18, width: 720, height: 525, alt: 'Recycling bins with faded labels.', caption: 'Faded labels on the recycling bins.' },
    ],
  },
  {
    date: '15 October 2026',
    dateTime: '2026-10-15',
    photos: [
      { src: fieldwork35, width: 631, height: 616, alt: 'Litter among low bushes.', caption: 'Litter caught in the bushes.' },
      { src: fieldwork21, width: 712, height: 529, alt: 'Recycling compartments containing the wrong types of waste.', caption: 'Waste sorted into the wrong recycling compartments.' },
    ],
  },
]

const icebergLayers = [
  { title: 'Events', detail: 'We found litter on lawns, in bushes and around bins, including cigarette butts on the grass during three separate visits.' },
  { title: 'Patterns', detail: 'Many interviewees considered Molos clean overall. Frequent visitors and cleaning staff reported more litter on busy weekends, especially on Sundays.' },
  { title: 'Structures', detail: 'Bins were harder to reach from some lawns, and faded or unclear recycling signs made correct disposal harder. Cleaning crews worked daily and handed out bags on busy Sundays.' },
  { title: 'Mental models', detail: 'Many people saw cleanliness as a shared responsibility. One interviewee noted that seeing litter already on the ground can make leaving more feel acceptable.' },
]

const empathyMaps = [
  {
    title: 'Residents and frequent visitors',
    insight: 'Easy-to-find bins support people who already take responsibility for their rubbish.',
    entries: [
      ['Say', 'Molos is usually clean. Crowds bring more litter.'],
      ['Think', 'Everyone shares responsibility for keeping the park clean.'],
      ['Do', 'Carry their rubbish until they find a bin. Some also pick up litter left by others.'],
      ['Feel', 'Care about the park and worry about litter on the lawns and rocks.'],
    ],
  },
  {
    title: 'Tourists and occasional visitors',
    insight: 'A clean, shaded waterfront makes a good first impression. One visitor wanted bins closer to benches.',
    entries: [
      ['Say', 'The park is attractive and clean. Some found the existing bins sufficient.'],
      ['Think', 'Cleanliness reflects well on the area, and bin placement makes a difference.'],
      ['Do', 'Use bins, enjoy the waterfront and spend time with other visitors.'],
      ['Feel', 'Enjoy the waterfront and its shade.'],
    ],
  },
  {
    title: 'Migrant visitors',
    insight: 'For one interviewee, the lawns made Molos a regular Sunday meeting place with friends.',
    entries: [
      ['Say', 'Molos is a good place to relax and meet friends. One visitor wanted more grassy areas.'],
      ['Think', 'The lawns give everyone a place to gather.'],
      ['Do', 'Meet friends and picnic on the grass. One visitor reported getting rubbish bags from the cleaning crew.'],
      ['Feel', 'Enjoy spending their day off by the sea and appreciate a clean park.'],
    ],
  },
  {
    title: 'Local workers and professionals',
    insight: 'People working in different parts of Molos had contrasting views of how clean it was.',
    entries: [
      ['Say', 'One restaurant worker called for more cleaning staff. A performer rated cleanliness highly.'],
      ['Think', 'Visitor behaviour affects cleanliness, and businesses can help.'],
      ['Do', 'See Molos at different times. One business joined environmental activities.'],
      ['Feel', 'Value the park and differ in how satisfied they are with its upkeep.'],
    ],
  },
  {
    title: 'Municipal cleaning staff',
    insight: 'Sunday afternoons bring a heavier workload. Staff distribute bags to help visitors collect their rubbish.',
    entries: [
      ['Say', 'More rubbish accumulates on Sunday afternoons. Private crews also help with cleaning.'],
      ['Think', 'Busier periods call for more cleaning, and additional bins could help.'],
      ['Do', 'Clean in shifts, empty bins and give out bags when the lawns are busy.'],
      ['Feel', 'Take responsibility for the space and value seeing people enjoy it.'],
    ],
  },
]

function EmpathyMapCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const count = empathyMaps.length
  const controlClass = 'grid size-11 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-dark'

  function move(offset) {
    setActiveIndex((index) => (index + offset + count) % count)
  }

  function handleKeyDown(event) {
    const offset = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (!offset || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    move(offset)
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Empathy maps"
      className="mt-6"
      onKeyDown={handleKeyDown}
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-1 sm:gap-3">
        <button type="button" aria-label="Previous empathy map" onClick={() => move(-1)} className={controlClass + ' border border-line bg-paper text-accent-dark'}>
          <span aria-hidden="true" className="size-2.5 translate-x-0.5 rotate-45 border-b-2 border-l-2" />
        </button>
        <div className="grid rounded-panel border border-line bg-paper" aria-live="polite">
          {/* Overlapping grid items let the tallest map size the frame at each width. */}
          {empathyMaps.map(({ title, insight, entries }, index) => {
            const isActive = index === activeIndex

            return (
              <div
                key={title}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}`}
                aria-hidden={isActive ? undefined : true}
                className={`col-start-1 row-start-1 min-w-0 ${isActive ? '' : 'invisible'}`}
              >
                <div className="p-4 sm:px-6">
                  <h3 className="type-subsection">{title}</h3>
                  <p className="mt-1 type-body">{insight}</p>
                </div>
                <dl className="grid gap-x-6 gap-y-4 border-t border-line px-4 py-5 sm:grid-cols-2 sm:px-6">
                  {entries.map(([label, detail]) => (
                    <div key={label}>
                      <dt className="font-semibold text-ink">{label}</dt>
                      <dd className="mt-1 type-body">{detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )
          })}
        </div>
        <button type="button" aria-label="Next empathy map" onClick={() => move(1)} className={controlClass + ' border border-line bg-paper text-accent-dark'}>
          <span aria-hidden="true" className="size-2.5 -translate-x-0.5 rotate-45 border-t-2 border-r-2" />
        </button>
      </div>
      <div role="group" aria-label="Choose an empathy map" className="mt-2 flex justify-center">
        {empathyMaps.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            aria-label={`Show map ${index + 1} of ${count}: ${title}`}
            aria-current={index === activeIndex ? 'true' : undefined}
            onClick={() => setActiveIndex(index)}
            className={controlClass}
          >
            <span aria-hidden="true" className={`rounded-full border border-accent-dark ${index === activeIndex ? 'size-3 bg-accent-dark' : 'size-2.5 bg-paper'}`} />
          </button>
        ))}
      </div>
    </div>
  )
}

const scenes = [
  { title: 'A picnic at Molos', detail: 'Friends meet on the grass to unwind and spend time together.' },
  { title: 'What gets left behind', detail: 'Someone drops litter. The group leaves without clearing the picnic spot.' },
  { title: 'Someone else picks it up', detail: 'One friend returns for something she forgot and sees a cleaner dealing with what they left behind.' },
  { title: 'Small acts add up', detail: 'She imagines what Molos could look like if other visitors kept doing the same thing.' },
  { title: 'One person speaks up', detail: 'The story returns to the picnic. She asks her friends to pick up their litter before they leave.' },
]

function ResearchFigure({ src, alt, width, height, caption }) {
  return (
    <figure>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] w-full rounded-panel border border-line bg-paper object-contain"
      />
      <figcaption className="mt-2 type-caption">{caption}</figcaption>
    </figure>
  )
}

function MolosWasteCaseStudy({ project }) {
  return (
    <>
      <BackToWorkLink />
      <CaseHero
        title={project.title}
        description={project.description}
        role="Research and design"
        focus="Environmental communication"
        timeline="Autumn 2026"
        team="Three students"
        showCover={false}
      >
        For a university project, my team and I designed early project artefacts,
        including the Molos 2050 vision and stakeholder map. During fieldwork, I took notes and
        rotated interview roles with my teammates.
      </CaseHero>

      <Section background="muted" spacing="chapter" animate={false}>
        <SectionTitle title="Framing the challenge" />
        <p className="mt-4 max-w-2xl type-body">
          Molos is a waterfront park where people walk, exercise and meet friends. We started by
          imagining a Molos in 2050 with cleaner green spaces, more ways for visitors to take part
          in caring for the park, and continued municipal support.
        </p>
        <p className="mt-4 max-w-2xl type-body">
          We mapped 25 stakeholders, from visitors and cleaning crews to wildlife and the coastal
          environment. Sorting them by who affects the site, who is affected, and who does both
          helped us decide whose experience to seek out in the field.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <ResearchFigure
            src={molos2050}
            alt="The group’s Molos 2050 vision board with notes on nature, social activity and municipal work."
            width={1440}
            height={810}
            caption="Molos 2050, the team’s shared vision for the park."
          />
          <ResearchFigure
            src={stakeholderMap}
            alt="Three overlapping circles grouping stakeholders by whether they affect the site, are affected, or both."
            width={1178}
            height={851}
            caption="The stakeholder map used to plan the fieldwork."
          />
        </div>
      </Section>

      <Section spacing="chapter" animate={false}>
        <SectionTitle title="Research at Molos" />
        <p className="mt-4 max-w-2xl type-body">
          We visited on weekdays and weekends and used a shared interview guide in Greek and
          English. We compared observations and photographs with accounts from people who use,
          work in and maintain the park.
        </p>
        <ul className="mt-6 grid max-w-2xl grid-cols-3 gap-3 rounded-panel border border-line bg-paper p-4 text-center sm:p-6">
          {fieldwork.map(({ value, label }) => (
            <li key={label}>
              <strong className="block type-subsection">{value}</strong>
              <span className="type-caption">{label}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl type-body">
          Across three October visits, we photographed litter on the lawns and checked the recycling bins.
          Revisiting the same areas helped us compare conditions from one visit to the next.
        </p>
        <div className="mt-6 space-y-6">
          {fieldworkPhotos.map(({ date, dateTime, photos }) => (
            <div key={dateTime}>
              <h3 className="type-compact-subsection"><time dateTime={dateTime}>{date}</time></h3>
              <div className="mt-3 grid gap-6 md:grid-cols-2">
                {photos.map((photo) => <ResearchFigure key={photo.src} {...photo} />)}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section background="muted" spacing="chapter" animate={false}>
        <SectionTitle title="Empathy maps" />
        <p className="mt-4 max-w-2xl type-body">
          We used five empathy maps to compare what people said, thought, did and felt about Molos.
        </p>
        <EmpathyMapCarousel />
        <p className="mt-6 max-w-2xl type-body">
          These perspectives helped us examine how Sunday crowds, bin placement and cleaning
          routines shape where and when litter builds up.
        </p>
      </Section>

      <Section spacing="chapter" animate={false}>
        <SectionTitle title="Looking at the system" />
        <p className="mt-4 max-w-2xl type-body">
          We used the Iceberg Model to connect what we saw on the lawns with the conditions and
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
        <p className="mt-6 max-w-2xl type-body">
          Our causal map suggested a possible feedback loop. As litter accumulates, the cleaning
          workload grows and visible litter can make leaving more feel normal. This helped us see
          where infrastructure, municipal services and visitor behaviour could each make a difference.
        </p>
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
            We considered adding benches before deciding to focus on how visitors leave the lawns
            they already use. The park’s value as a meeting place gave the video its starting point.
            A familiar picnic could show how one person’s decision affects the cleaner and the
            people who come next.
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
        <div className="mt-6 aspect-video w-full overflow-hidden rounded-panel border border-line bg-paper">
          <ImagePlaceholder label="Storyboard image coming soon" />
        </div>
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

      <Section background="muted" spacing="chapter" animate={false}>
        <SectionTitle title="Final video" />
        <p className="mt-4 max-w-2xl type-body">
          We’re turning the five-scene storyboard into a short video about leaving Molos’s lawns
          clean. It follows a group of friends on a picnic and shows what they can do before leaving.
        </p>
        <div className="mt-6 grid aspect-video w-full place-items-center overflow-hidden rounded-panel border border-line bg-paper">
          <p className="type-caption">Video coming soon</p>
        </div>
      </Section>

      <ReflectionSection
        challenges="The challenge was turning a broad issue involving bin placement, visitor habits and municipal cleaning into one clear message."
        learned="The fieldwork showed how the same park could feel clean to a first-time visitor and mean a heavier workload for cleaning staff on busy Sundays. That helped us focus the story on what people could do before leaving the lawn."
        improve="Once the video is ready, I’d show it to people who use the lawns and ask what action they took away from the story."
        compactSpacing
      />
    </>
  )
}

export default MolosWasteCaseStudy
