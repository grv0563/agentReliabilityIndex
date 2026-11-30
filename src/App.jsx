import { useCallback, useEffect, useState } from 'react'
import ariLogo from './assets/ari_logo.svg'
import Navbar from './components/Navbar.jsx'
import AgentIndex from './agent_index.jsx'
import './App.css'

const SECTION_IDS = ['home', 'about', 'insight', 'agent-index']

const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Deterministic Task Verification',
    body: 'Every agent is scored on repeatable, multi-step workflows with automated outcome assertions rather than subjective demos.',
  },
  {
    index: '02',
    title: 'Reliability Per Token',
    body: 'We normalize completion accuracy against total prompt, reasoning, and retry token spend so cost predictability is explicit.',
  },
  {
    index: '03',
    title: 'Failure Recovery Telemetry',
    body: 'Real-world tools fail. ARI measures graceful fallback, loop detection, and recovery consistency under injected API faults.',
  },
]

const INSIGHT_NOTES = [
  {
    category: 'Cost Analysis',
    date: 'Q4 2026',
    title: 'Retry loops account for up to 38% of hidden agent token spend',
    summary:
      'Across 100+ evaluated agent configurations, silent tool-call retries create a 3.4x token variance between top-quartile and median builders at identical task accuracy.',
    metric: '3.4x token spread',
  },
  {
    category: 'Orchestration',
    date: 'Q4 2026',
    title: 'Bounded state machines outperform open-ended planners past step 6',
    summary:
      'Agents with explicit step verification retain 90%+ completion reliability in long-horizon tasks, whereas unconstrained loops degrade sharply after six tool invocations.',
    metric: '90.4% vs 61.2%',
  },
  {
    category: 'Selection Framework',
    date: 'Q4 2026',
    title: 'Solving the paralyzing paradox of agent choice',
    summary:
      'Teams evaluating agent providers need transparent signal over hype: matching task complexity, error tolerance, and unit token economics before committing to a stack.',
    metric: '100+ platforms mapped',
  },
]

function App() {
  const [activeSection, setActiveSection] = useState(() => {
    if (typeof window !== 'undefined') {
      const initialHash = window.location.hash.replace('#', '')
      if (SECTION_IDS.includes(initialHash)) {
        return initialHash
      }
    }
    return 'home'
  })

  const handleNavigate = useCallback((sectionId) => {
    const target = document.getElementById(sectionId)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setActiveSection(sectionId)
    if (window.location.hash !== `#${sectionId}`) {
      window.history.replaceState(null, '', `#${sectionId}`)
    }
  }, [])

  useEffect(() => {

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-22% 0px -58% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    )

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="page-main">
        <section id="home" className="page-section hero-section">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-meta">
                <span>Independent Benchmark</span>
                <span aria-hidden="true">·</span>
                <span>Signal over hype</span>
                <span aria-hidden="true">·</span>
                <span>Reliability per token</span>
              </p>
              <h1>Agent Reliability Index</h1>
              <p className="hero-lead">
                The Paralyzing Paradox of Agent Choice: with 100+ agent providers
                and custom builder platforms, choosing a system that fits your
                operational needs and justifies its token cost requires objective
                measurement.
              </p>
              <div className="hero-actions">
                <button
                  type="button"
                  className="primary-btn"
                  onClick={() => handleNavigate('agent-index')}
                >
                  Explore Agent Index
                </button>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => handleNavigate('insight')}
                >
                  Read Research Insights
                </button>
              </div>
            </div>

            <div className="hero-emblem" aria-hidden="true">
              <img src={ariLogo} className="hero-emblem__img" width="176" height="176" alt="" />
              <div className="hero-emblem__caption">
                <span>ARI Standard</span>
                <span aria-hidden="true">/</span>
                <span>Token-Adjusted Reliability</span>
              </div>
            </div>
          </div>
        </section>

        <div className="ticks" aria-hidden="true" />

        <section id="about" className="page-section about-section">
          <div className="section-header">
            <div className="section-header__copy">
              <p className="section-kicker">01. Methodology & Purpose</p>
              <h2>About Agent Reliability Index</h2>
              <p className="section-subtitle">
                ARI evaluates autonomous software, research, and workflow agents
                under reproducible production constraints so engineering teams can
                separate marketing benchmarks from dependable execution.
              </p>
            </div>
          </div>

          <div className="pillars-grid">
            {ABOUT_PILLARS.map((pillar) => (
              <article key={pillar.index} className="pillar-card">
                <span className="pillar-index">{pillar.index}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="ticks" aria-hidden="true" />

        <section id="insight" className="page-section insight-section">
          <div className="section-header">
            <div className="section-header__copy">
              <p className="section-kicker">02. Research Findings</p>
              <h2>Insight</h2>
              <p className="section-subtitle">
                Signal over hype. Field findings on token economics, multi-step
                tool stability, and reliability trade-offs across modern agent
                architectures.
              </p>
            </div>
            <a
              href="https://github.com/grv0563/agentReliabilityIndex"
              target="_blank"
              rel="noreferrer"
              className="section-ext-link"
            >
              View Research Repository
            </a>
          </div>

          <div className="insights-grid">
            {INSIGHT_NOTES.map((item) => (
              <article key={item.title} className="insight-card">
                <div className="insight-meta">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.date}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <div className="insight-metric">{item.metric}</div>
              </article>
            ))}
          </div>
        </section>

        <div className="ticks" aria-hidden="true" />

        <AgentIndex />
      </main>

      <div className="ticks" aria-hidden="true" />

      <footer id="connect" className="site-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <img src={ariLogo} alt="" width="24" height="24" />
            <div>
              <h2>Connect with ARI</h2>
              <p>Join the Agent Reliability Index research community.</p>
            </div>
          </div>

          <ul className="footer-links">
            <li>
              <a
                href="https://github.com/grv0563/agentReliabilityIndex"
                target="_blank"
                rel="noreferrer"
              >
                <svg className="button-icon" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#github-icon" />
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/company/selfdrivingenterprise"
                target="_blank"
                rel="noreferrer"
              >
                <svg className="button-icon" role="presentation" aria-hidden="true">
                  <use href="/icons.svg#linkedin-icon" />
                </svg>
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Agent Reliability Index, Inc. All rights reserved.</p>
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#home" onClick={(e) => { e.preventDefault(); handleNavigate('home') }}>Home</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); handleNavigate('about') }}>About</a>
            <a href="#insight" onClick={(e) => { e.preventDefault(); handleNavigate('insight') }}>Insight</a>
            <a href="#agent-index" onClick={(e) => { e.preventDefault(); handleNavigate('agent-index') }}>Agent Index</a>
          </nav>
        </div>
      </footer>
    </>
  )
}

export default App
