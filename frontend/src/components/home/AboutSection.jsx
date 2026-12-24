import Icon from '../common/Icon'
import SectionHeading from './SectionHeading'

export default function AboutSection() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="about-visual-inner">
            <div className="about-sun" />
            <div className="about-field field-1" />
            <div className="about-field field-2" />
            <div className="about-field field-3" />

            <div className="about-stamp">
              <Icon name="leaf" size={27} />
              <span>
                Rooted in
                <br />
                agriculture
              </span>
            </div>
          </div>

          <div className="about-note">
            <Icon name="check" size={18} />
            <span>One connected sector workflow</span>
          </div>
        </div>

        <div className="about-copy">
          <SectionHeading
            eyebrow="ABOUT KISANSLOT"
            title="Bringing structure to"
            highlight="agricultural coordination"
            align="left"
            description="Agricultural procurement involves many people, records and moving parts. KisanSlot is designed to make those connections easier to organise through a shared, role-based digital platform."
          />

          <ul className="about-points">
            <li>
              <Icon name="check" size={18} /> Clear sector ownership and
              responsibility
            </li>
            <li>
              <Icon name="check" size={18} /> Organised farmer and coordinator
              records
            </li>
            <li>
              <Icon name="check" size={18} /> A consistent view of crop-related
              information
            </li>
          </ul>

          <a className="button button-primary" href="#roles">
            Meet the platform roles <Icon name="arrow" size={17} />
          </a>
        </div>
      </div>
    </section>
  )
}