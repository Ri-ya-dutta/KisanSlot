import { useState } from 'react'
import Icon from './Icon'

const links = [
  ['Home', '#home'],
  ['Features', '#features'],
  ['How it works', '#how-it-works'],
  ['About', '#about'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">
            <Icon name="leaf" size={22} />
          </span>
          <span>
            Kisan<span className="brand-accent">Slot</span>
            <small>SMART MANDI MANAGEMENT</small>
          </span>
        </a>

        <button
          className="mobile-menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
        </button>

        <div className={`nav-content ${menuOpen ? 'is-open' : ''}`}>
          <div className="nav-links">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </div>

          <a
            className="button button-outline nav-login"
            href="#portal-access"
            onClick={() => setMenuOpen(false)}
          >
            Portal Login <Icon name="arrow" size={16} />
          </a>
        </div>
      </nav>
    </header>
  )
}