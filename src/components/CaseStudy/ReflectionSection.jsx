import Section from '../Section'
import SectionTitle from '../SectionTitle'

// `background` defaults to 'default' (Virtual Coach's odd content-section
// count already lands correctly on 'default' here) — Keg & Barrel passes
// 'muted' since its even content-section count would otherwise leave two
// 'default' sections adjacent (this one and the one before it). Optional,
// so every other existing caller renders exactly as before.
//
// `spacing="chapter"` — this component is only ever used at the close of a
// case study, so it shares the same reduced case-study rhythm every other
// chapter in both pages now uses (see Section.jsx), rather than the larger
// 'default' padding meant for Home's standalone modules.
function ReflectionSection({ challenges, learned, improve, background = 'default', compactSpacing = false }) {
  const blocks = [
    challenges && { label: 'Challenges', text: challenges },
    learned && { label: 'What I learned', text: learned },
    improve && { label: "What I'd improve", text: improve },
  ].filter(Boolean)

  if (blocks.length === 0) return null

  return (
    <Section background={background} spacing="chapter">
      <SectionTitle title="Reflection" />
      {/* md (768px), not lg (1024px) — this row is always exactly 3 short
          items, so it doesn't need to wait for desktop width to stop
          wasting the whole tablet range as a single stacked column
          (verified live in the case-study audit at 820px). */}
      <div className={`grid gap-6 md:grid-cols-3 ${compactSpacing ? 'mt-3' : 'mt-10'}`}>
        {blocks.map((block) => (
          <div key={block.label} className="rounded-panel border border-line p-6">
            <p className="type-label">{block.label}</p>
            <p className={`type-body ${compactSpacing ? 'mt-2' : 'mt-3'}`}>{block.text}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default ReflectionSection
