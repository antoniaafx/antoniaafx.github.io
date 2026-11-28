import BackToWorkLink from '../BackToWorkLink'
import CaseHero from '../CaseHero'
import Button from '../../Button'
import Section from '../../Section'
import SectionTitle from '../../SectionTitle'
import soldiers from '../../../assets/images/projects/estonia-1944/soldiers.webp'
import map from '../../../assets/images/projects/estonia-1944/map.webp'
import villagers from '../../../assets/images/projects/estonia-1944/villagers.webp'
import ending from '../../../assets/images/projects/estonia-1944/ending.webp'

const figmaUrl = 'https://www.figma.com/design/k0ad0piZNEMbjzfVyCGTUU/Estonia-1944?node-id=0-1'

const changes = [
  {
    title: 'Make the clue easier to discover',
    finding: 'Players sometimes missed the clue because the soldier scene relied on hover and the click that opened the hint was easy to overlook.',
    response: 'We made the soldiers clickable so players could inspect each character and discover the clue.',
    image: soldiers,
    alt: 'Four soldiers in a tent in the character interaction scene.',
  },
  {
    title: 'Show players where to act and which input to use',
    finding: 'Players spent time searching for the map, then tried clicking when the scene expected keyboard input.',
    response: 'We added a glow to draw attention to the map and named the keyboard arrow keys in the route instructions.',
    image: map,
    alt: 'Route selection screen with a map of Estonia and instructions to use the arrow keys.',
  },
  {
    title: 'Give the demo a clear ending',
    finding: 'Some players waited for another scene and needed the facilitator to tell them the demo was over.',
    response: 'We added scenes after the villagers’ decision and a dedicated end screen with an option to play again.',
    image: ending,
    alt: 'End screen thanking players and offering a Play Again button.',
  },
]

function PrototypeFrame({ src, alt }) {
  return (
    <img
      src={src}
      alt={alt}
      width={1280}
      height={911}
      loading="lazy"
      decoding="async"
      className="w-full rounded-panel border border-line bg-black"
    />
  )
}

function Estonia1944CaseStudy({ project }) {
  return (
    <>
      <BackToWorkLink />
      <CaseHero {...project} coverAspect="aspect-[1280/911]" />

      <Section background="muted" spacing="chapter" animate={false}>
        <SectionTitle title="Project foundations" />
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <div className="max-w-prose space-y-4 type-body">
            <p>
              We developed Estonia 1944 as a team in Tallinn University’s Interactive Environments
              for Virtualization of Cultural Heritage course. The demo follows an Estonian soldier
              travelling from Narva to Tallinn during World War II. We visited museums to learn about
              the people and events that informed the story.
            </p>
            <p>
              Our design challenge was to make the choices understandable for players coming to
              Baltic history for the first time, while giving them space to reflect on what those
              choices meant for the characters.
            </p>
          </div>
          <div>
            <h3 className="type-subsection">Who we designed for</h3>
            <p className="mt-3 max-w-prose type-body">
              We designed for historically curious players aged 17–35, including Estonian and
              international audiences. Our fictional persona, Haotian, helped us consider how to
              introduce the setting to a player who enjoys games and has little prior knowledge of
              the conflict.
            </p>
          </div>
        </div>
      </Section>

      <Section spacing="chapter" animate={false}>
        <SectionTitle title="Designing the branching story" />
        <div className="mt-6 grid items-center gap-8 md:grid-cols-2">
          <div className="max-w-prose space-y-4 type-body">
            <p>
              We mapped the scenes in FigJam and prototyped them in Figma. Players talk to fellow
              soldiers for clues, use a map to choose a route, then decide whether to give their
              truck to villagers travelling on foot.
            </p>
            <p>
              The route choice asks players to put clues together. The villagers’ scene asks
              them to weigh their own journey against someone else’s needs. We used dialogue and
              illustrated scenes to make that decision part of the story.
            </p>
          </div>
          <figure>
            <PrototypeFrame src={villagers} alt="Villagers wait by the road while the player decides whether to give them the truck." />
            <figcaption className="mt-2 type-caption">The decision to offer the villagers transport.</figcaption>
          </figure>
        </div>
      </Section>

      <Section background="muted" spacing="chapter" animate={false}>
        <SectionTitle title="How we tested the prototype" />
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <div className="max-w-prose space-y-4 type-body">
            <p>
              We asked players to work out a route from Narva to Tallinn and decide how to help
              the villagers. The team documented eight evaluations across two versions. Three people
              tried the low-fidelity prototype. Three players and two reviewers with expertise in
              interaction or storytelling evaluated the higher-fidelity version.
            </p>
            <p>
              We reviewed gameplay recordings with gaze overlays and facial-expression tracking
              in iMotions 10, alongside feedback from a short post-session survey. We matched comments
              to moments in the recording and grouped recurring points of confusion. We also ran two
              follow-up think-aloud sessions.
            </p>
          </div>
          <aside className="self-start rounded-panel border border-line bg-paper p-6">
            <h3 className="type-subsection">What we looked for</h3>
            <p className="mt-3 type-body">
              Could players spot interactive elements, tell when the controls changed, and recognise
              when the demo was over? The recordings helped locate moments of hesitation. Player
              feedback gave us context for what they were trying to do.
            </p>
          </aside>
        </div>
      </Section>

      <Section spacing="chapter" animate={false}>
        <SectionTitle title="What changed after playtesting" />
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {changes.map(({ title, finding, response, image, alt }) => (
            <article key={title} className="flex flex-col overflow-hidden rounded-panel border border-line bg-paper shadow-soft">
              <PrototypeFrame src={image} alt={alt} />
              <div className="space-y-3 p-5 sm:p-6">
                <h3 className="type-subsection">{title}</h3>
                <p className="type-body"><strong>Observed.</strong> {finding}</p>
                <p className="type-body"><strong>Changed.</strong> {response}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section background="muted" spacing="chapter" animate={false}>
        <SectionTitle title="Outcome and next steps" />
        <div className="mt-6 max-w-prose space-y-4 type-body">
          <p>
            The team produced an interactive Figma demo with clearer clues, more explicit
            controls, and a complete ending. The study focused on how players navigated the
            demo. A follow-up could check which revisions help players progress independently
            and what they take away about the historical setting.
          </p>
          <p>
            <strong>Team 06.</strong> Antonia Afxentiou, Anirban Tasfin Azad, Eduardo Castillo,
            and Jian Gong.
          </p>
        </div>
        <Button href={figmaUrl} target="_blank" rel="noreferrer" className="mt-6">
          View prototype in Figma
        </Button>
      </Section>
    </>
  )
}

export default Estonia1944CaseStudy
