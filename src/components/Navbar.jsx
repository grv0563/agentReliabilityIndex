import { memo, useEffect, useRef, useState } from 'react'
import ariLogo from '../assets/ari_logo.svg'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'insight', label: 'Insight', href: '#insight' },
  { id: 'methodology', label: 'Methodology', href: '#methodology' },
  { id: 'agent-index', label: 'Agent Index', href: '#agent-index' },
]

const Navbar = memo(function Navbar({ activeSection, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const progressRef = useRef(null)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Zero-rerender GPU-composited reading depth progress bar
  useEffect(() => {
    let rafId = 0

    const updateProgress = () => {
      rafId = 0
      const el = progressRef.current
      if (!el) return
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight
      const ratio =
        scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      el.style.transform = `scaleX(${ratio})`
    }

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress)
      }
    }

    updateProgress()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      if (rafId) {
        window.cancelAnimationFrame(rafId)
      }
    }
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
            width="26"
            height="26"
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

      <div className="site-navbar__progress-track" aria-hidden="true">
        <div ref={progressRef} className="site-navbar__progress-fill" />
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
})

export default Navbar
