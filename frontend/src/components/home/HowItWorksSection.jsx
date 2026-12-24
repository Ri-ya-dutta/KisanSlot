import Icon from '../common/Icon'
import SectionHeading from './SectionHeading'

const steps = [
  {
    n: '01',
    title: 'Main Admin sets up sectors',
    text: 'The Main Admin creates sector records and assigns a Sub-Admin to each sector.',
    icon: 'shield',
  },
  {
    n: '02',
    title: 'Sub-Admin registers the team',
    text: 'The Sub-Admin manually registers farmers and coordinators under the assigned sector.',
    icon: 'users',
  },
  {
    n: '03',
    title: 'Farmers maintain crop details',
    text: 'Farmers access their portal and submit or review their crop information.',
    icon: 'sprout',
  },
  {
    n: '04',
    title: 'Coordinators manage operations',
    text: 'Coordinators work with farmer and crop records to support sector-level mandi activities.',
    icon: 'chart',
  },
]

export default function HowItWorksSection() {
  return (
    <section className="section process-section" id="how-it-works">
      <div className="container">
        <SectionHeading
          eyebrow="A CLEAR WORKFLOW"
          title="How KisanSlot"
          highlight="works"
          description="Responsibilities move through a simple, sector-based structure so every user knows where they fit."
        />

        <div className="process-track">
          {steps.map((step, index) => (
            <article className="process-step" key={step.n}>
              <div className="process-step-head">
                <span className="process-icon">
                  <Icon name={step.icon} size={23} />
                </span>
                <span className="process-number">{step.n}</span>
              </div>

              <div className="process-connector">
                <span />
              </div>

              <h3>{step.title}</h3>
              <p>{step.text}</p>

              {index < steps.length - 1 && (
                <span className="process-arrow">
                  <Icon name="arrow" size={17} />
                </span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}