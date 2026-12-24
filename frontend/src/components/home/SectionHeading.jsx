export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
}) {
  return (
    <div className={`section-heading align-${align}`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}

      <h2>
        {title} {highlight && <span>{highlight}</span>}
      </h2>

      {description && <p>{description}</p>}
    </div>
  )
}