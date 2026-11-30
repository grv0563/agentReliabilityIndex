import { useEffect, useState } from 'react'
import ariLogo from '../assets/ari_logo.svg'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'insight', label: 'Insight', href: '#insight' },
  { id: 'agent-index', label: 'Agent Index', href: '#agent-index' },
]

export default function Navbar({ activeSection, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleLinkClick = (event, sectionId) => {
    event.preventDefault()
    setMenuOpen(false)
    onNavigate(sectionId)
  }

  return (
    <header className="site-navbar">
      <div className="site-navbar__inner">
        <a
          href="#home"
          className="site-navbar__brand"
          onClick={(event) => handleLinkClick(event, 'home')}
        >
          <img
            src={ariLogo}
            alt=""
            className="site-navbar__logo"
            width="28"
            height="28"
          />
          <span className="site-navbar__wordmark">Agent Reliability Index</span>
        </a>

        <nav className="site-navbar__links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                className={`site-navbar__link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(event) => handleLinkClick(event, item.id)}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="site-navbar__actions">
          <button
            type="button"
            className="site-navbar__cta"
            onClick={(event) => handleLinkClick(event, 'agent-index')}
          >
            Explore Index
          </button>

          <button
            type="button"
            className="site-navbar__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={`hamburger${menuOpen ? ' is-open' : ''}`} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="site-navbar__mobile"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={item.href}
                className={`site-navbar__mobile-link${isActive ? ' is-active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={(event) => handleLinkClick(event, item.id)}
              >
                {item.label}
              </a>
            )
          })}
        </nav>
      )}
    </header>
  )
}
