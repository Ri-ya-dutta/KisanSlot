import Icon from '../common/Icon'
import SectionHeading from './SectionHeading'

const features = [
  {
    icon: 'pin',
    number: '01',
    title: 'Sector-based management',
    text: 'Organise mandi operations by sector, with clear responsibilities and assigned teams.',
  },
  {
    icon: 'users',
    number: '02',
    title: 'Farmer & team management',
    text: 'Enable Sub-Admins to register farmers and coordinators within their assigned sector.',
  },
  {
    icon: 'sprout',
    number: '03',
    title: 'Digital crop records',
    text: 'Maintain structured crop information, declarations and sector-wise records.',
  },
  {
    icon: 'chart',
    number: '04',
    title: 'Operational visibility',
    text: 'Give authorised teams a clearer view of crop stock, allocations and daily activity.',
  },
]

export default function FeaturesSection() {
  return (
    <section className="section features-section" id="features">
      <div className="container">
        <SectionHeading
          eyebrow="WHAT KISANSLOT OFFERS"
          title="Tools for a more"
          highlight="connected mandi"
          description="A shared digital workspace designed to bring structure to farmer registration, crop information and sector-level coordination."
        />

        <div className="feature-grid">
          {features.map((item) => (
            <article className="feature-card" key={item.number}>
              <div className="feature-card-top">
                <span className="feature-icon">
                  <Icon name={item.icon} size={24} />
                </span>
                <span className="feature-number">{item.number}</span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.text}</p>

              <a
                href="#how-it-works"
                aria-label={`Learn about ${item.title}`}
              >
                <Icon name="arrow" size={18} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}