// Choose the heading tag for the document outline and the style for its role.
function SectionTitle({
  eyebrow,
  title,
  subtitle,
  onDark = false,
  as: Heading = 'h2',
  titleStyle = 'type-section-title',
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow && (
        <p className={`type-label ${onDark ? 'text-paper/70' : ''}`}>
          {eyebrow}
        </p>
      )}
      <Heading className={`${eyebrow ? 'mt-3 ' : ''}${titleStyle}${onDark ? ' text-paper' : ''}`}>
        {title}
      </Heading>
      {subtitle && <p className={`mt-3 type-lead${onDark ? ' text-paper/80' : ''}`}>{subtitle}</p>}
    </div>
  )
}

export default SectionTitle
