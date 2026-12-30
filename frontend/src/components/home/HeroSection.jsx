import Icon from '../common/Icon'

export default function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-glow hero-glow-one" />
      <div className="hero-glow hero-glow-two" />

      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" /> A smarter way to coordinate mandis
          </div>

          <h1>
            Better coordination.
            <br />
            <span>Stronger harvests.</span>
          </h1>

          <p className="hero-description">
            KisanSlot connects farmers and mandi teams with organised sector
            management, digital crop records and a clearer procurement workflow.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#how-it-works">
              Explore how it works <Icon name="arrow" size={17} />
            </a>
            <a className="button button-text" href="#features">
              Discover the platform
            </a>
          </div>

          <div className="hero-trust">
            <div className="trust-avatars">
              <span>F</span>
              <span>S</span>
              <span>M</span>
            </div>
            <p>
              <strong>One connected platform</strong>
              <br />
              for farmers and mandi operations
            </p>
          </div>
        </div>

        <div
          className="hero-visual"
          aria-label="Illustration of connected agricultural operations"
        >
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="sun-disc" />

          <div className="landscape landscape-back">
            <span />
            <span />
            <span />
          </div>
          <div className="landscape landscape-front">
            <span />
            <span />
            <span />
            <span />
          </div>

          <div className="field-lines">
            <i />
            <i />
            <i />
            <i />
          </div>

          <div className="visual-leaf leaf-a">
            <Icon name="sprout" size={44} />
          </div>
          <div className="visual-leaf leaf-b">
            <Icon name="leaf" size={32} />
          </div>

          <div className="floating-card card-sector">
            <span className="float-icon">
              <Icon name="pin" size={18} />
            </span>
            <span>
              <b>Sector-wise</b>
              <small>farmer coordination</small>
            </span>
            <span className="status-dot" />
          </div>

          <div className="floating-card card-record">
            <span className="float-icon float-icon-light">
              <Icon name="calendar" size={18} />
            </span>
            <span>
              <b>Organised records</b>
              <small>Clearer daily operations</small>
            </span>
          </div>

          <div className="hero-caption">
            <span className="caption-line" /> Smart agriculture, connected
          </div>
        </div>
      </div>

      <div className="container hero-bottom">
        <div>
          <strong>01</strong>
          <span>Sector-based management</span>
        </div>
        <div>
          <strong>02</strong>
          <span>Digital crop information</span>
        </div>
        <div>
          <strong>03</strong>
          <span>Coordinated mandi workflow</span>
        </div>
      </div>
    </section>
  )
}