import Icon from '../common/Icon'
import SectionHeading from './SectionHeading'

const roles = [
  {
    title: 'Main Admin',
    tag: 'System-wide oversight',
    icon: 'shield',
    text: 'Creates and manages sectors, assigns Sub-Admins and monitors the overall platform.',
  },
  {
    title: 'Sub-Admin',
    tag: 'Sector management',
    icon: 'users',
    text: 'Manages an assigned sector and manually registers its farmers and coordinators.',
  },
  {
    title: 'Farmer',
    tag: 'Crop information',
    icon: 'sprout',
    text: 'Accesses their sector, maintains crop details and follows relevant mandi updates.',
  },
  {
    title: 'Coordinator',
    tag: 'Daily operations',
    icon: 'calendar',
    text: 'Works with farmer and crop records to coordinate activities within the assigned sector.',
  },
]

export default function RolesSection() {
  return (
    <section className="section roles-section" id="roles">
      <div className="container">
        <SectionHeading
          eyebrow="BUILT AROUND REAL RESPONSIBILITIES"
          title="One platform,"
          highlight="four roles"
          description="Each role has a defined place in the KisanSlot workflow, with access shaped around its responsibilities."
        />

        <div className="roles-grid">
          {roles.map((role, i) => (
            <article className={`role-card role-${i + 1}`} key={role.title}>
              <span className="role-icon">
                <Icon name={role.icon} size={25} />
              </span>
              <span className="role-tag">{role.tag}</span>
              <h3>{role.title}</h3>
              <p>{role.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}