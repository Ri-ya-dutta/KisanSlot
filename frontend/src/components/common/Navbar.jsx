import { useState } from 'react'
import { Link } from 'react-router-dom'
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
        <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark">
            <Icon name="leaf" size={22} />
          </span>
          <span>
            Kisan<span className="brand-accent">Slot</span>
            <small>SMART MANDI MANAGEMENT</small>
          </span>
        </Link>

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

          <Link
            className="button button-outline nav-login"
            to="/login"
            onClick={() => setMenuOpen(false)}
          >
            Portal Login <Icon name="arrow" size={16} />
          </Link>
        </div>
      </nav>
    </header>
  )
}