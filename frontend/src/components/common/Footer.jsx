import Icon from './Icon'

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-main">
        <div className="footer-brand-block">
          <a className="brand brand-light" href="#home">
            <span className="brand-mark"><Icon name="leaf" size={22} /></span>
            <span>Kisan<span className="brand-accent">Slot</span><small>SMART MANDI MANAGEMENT</small></span>
          </a>
          <p>Bringing farmers, sector teams and mandi operations together through a more organised digital workflow.</p>
        </div>
        <div className="footer-column"><h4>Explore</h4><a href="#features">Features</a><a href="#how-it-works">How it works</a><a href="#about">About KisanSlot</a></div>
        <div className="footer-column"><h4>Platform</h4><a href="#roles">User roles</a><a href="#portal-access">Portal access</a><a href="mailto:support@kisanslot.example">Contact support</a></div>
        <div className="footer-contact"><h4>Built for better coordination</h4><p><Icon name="pin" size={17} /> Sector-based mandi operations</p><p><Icon name="shield" size={17} /> Role-based access</p></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} KisanSlot. All rights reserved.</span><span>Designed for a more connected agricultural ecosystem.</span></div>
    </footer>
  )
}
