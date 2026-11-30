import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import ariLogo from './assets/ari_logo.svg'
import Navbar from './components/Navbar.jsx'
import CalibrationDial from './components/CalibrationDial.jsx'
import AgentIndex from './components/AgentIndex.jsx'
import './App.css'

const MethodologyPage = lazy(() => import('./components/MethodologyPage.jsx'))

const SECTION_IDS = ['home', 'about', 'insight', 'agent-index']

const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Deterministic Task Verification',
    summary:
      'Every framework is evaluated on reproducible multi-step workflows with automated state assertions rather than curated demos.',
    detail: '240 sandboxed end-to-end tasks across repository repair, structured synthesis, and API orchestration.',
  },
  {
    index: '02',
    title: 'Reliability Per Token',
    summary:
      'Completion accuracy is normalized against total prompt, reasoning, and retry token spend so operational economics stay transparent.',
    detail: 'Accounts for hidden planner loops, re-contexting overhead, and tool schema token inflation.',
  },
  {
    index: '03',
    title: 'Fault Injection & Recovery',
    summary:
      'Production tools time out and return malformed responses. ARI measures loop detection and graceful fallback under controlled faults.',
    detail: 'Injects transient 429/503 responses and schema drift mid-run to score recovery discipline.',
  },
]

const INSIGHT_DISPATCHES = [
  {
    id: 'retry-spend',
    tier: 'lead',
    category: 'Token Economics',
    date: 'November 2026',
    readTime: '3 min note',
    title: 'Silent retry loops account for up to 38% of hidden agent token spend',
    summary:
      'Across 100+ evaluated agent configurations, unconstrained tool-call retries create a 3.4× token spread between top-quartile and median builders at identical task accuracy.',
    metric: '3.4×',
    metricCaption: 'Token variance at equal accuracy',
    fieldNote:
      'Most agent frameworks report only happy-path prompt cost. When tool calls fail on step 4 or 5, naive ReAct loops replay full conversation histories 2–4 times before timing out. Bounding state transitions and compacting failed tool traces cut median token spend by 31% without reducing Pass@1.',
  },
  {
    id: 'state-machines',
    tier: 'secondary',
    category: 'Architecture',
    date: 'October 2026',
    readTime: '2 min note',
    title: 'Bounded state graphs outperform open-ended planners past step six',
    summary:
      'Explicit step verification preserves 90%+ completion reliability in long-horizon tasks, while unconstrained autonomous loops degrade sharply after six tool invocations.',
    metric: '90.4% vs 61.2%',
    metricCaption: 'Long-horizon completion rate',
    fieldNote:
      'Beyond six sequential tool calls, error compounding dominates raw model intelligence. Agents that enforce typed handoffs and deterministic validator nodes maintain stable reliability even on smaller, lower-cost reasoning backbones.',
  },
  {
    id: 'paradox-choice',
    tier: 'secondary',
    category: 'Selection Standard',
    date: 'October 2026',
    readTime: '2 min note',
    title: 'Resolving the paralyzing paradox of agent platform choice',
    summary:
      'Matching task complexity, fault tolerance, and unit token economics replaces vendor marketing claims with reproducible engineering criteria.',
    metric: '100+ systems',
    metricCaption: 'Catalogued under ARI v1 criteria',
    fieldNote:
      'No single agent architecture leads every workload. Coding repair rewards strong recovery telemetry, while high-volume workflow triage rewards low median token cost and predictable tail latency.',
  },
]

function getInitialRoute() {
  if (typeof window === 'undefined') {
    return { page: 'home', section: 'home' }
  }
  const hash = window.location.hash.replace('#', '')
  const path = window.location.pathname.replace(/\/+$/, '')
  if (hash === 'methodology' || path === '/methodology') {
    return { page: 'methodology', section: 'methodology' }
  }
  if (SECTION_IDS.includes(hash)) {
    return { page: 'home', section: hash }
  }
  return { page: 'home', section: 'home' }
}

function MethodologySkeleton() {
  return (
    <section className="page-section" aria-busy="true" aria-label="Loading methodology">
      <div className="skeleton-line skeleton-line--title" />
      <div className="skeleton-line skeleton-line--sub" />
      <div className="skeleton-canvas methodology-skeleton-block" />
    </section>
  )
}

function App() {
  const initialRoute = getInitialRoute()
  const [currentPage, setCurrentPage] = useState(initialRoute.page)
  const [activeSection, setActiveSection] = useState(initialRoute.section)
  const [priorityWeight, setPriorityWeight] = useState(65)
  const [openInsightId, setOpenInsightId] = useState('retry-spend')
  const pendingScrollRef = useRef(null)

  const handleNavigate = useCallback(
    (targetId) => {
      if (targetId === 'methodology') {
        pendingScrollRef.current = null
        setCurrentPage('methodology')
        setActiveSection('methodology')
        if (window.location.hash !== '#methodology') {
          window.history.pushState(null, '', '#methodology')
        }
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      setActiveSection(targetId)
      if (window.location.hash !== `#${targetId}`) {
        window.history.pushState(null, '', `#${targetId}`)
      }

      if (currentPage !== 'home') {
        pendingScrollRef.current = targetId
        setCurrentPage('home')
        return
      }

      const target = document.getElementById(targetId)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    },
    [currentPage],
  )

  const handleInspectIndex = useCallback(() => {
    handleNavigate('agent-index')
  }, [handleNavigate])

  // Complete deferred smooth scroll after returning from Methodology page to Home
  useEffect(() => {
    if (currentPage === 'home' && pendingScrollRef.current) {
      const targetId = pendingScrollRef.current
      pendingScrollRef.current = null
      const frameId = window.requestAnimationFrame(() => {
        const target = document.getElementById(targetId)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      })
      return () => window.cancelAnimationFrame(frameId)
    }
    return undefined
  }, [currentPage])

  // Sync browser back/forward navigation
  useEffect(() => {
    const syncFromLocation = () => {
      const next = getInitialRoute()
      setCurrentPage(next.page)
      setActiveSection(next.section)
      if (next.page === 'methodology') {
        window.scrollTo({ top: 0, behavior: 'auto' })
      } else {
        pendingScrollRef.current = next.section
      }
    }

    window.addEventListener('popstate', syncFromLocation)
    window.addEventListener('hashchange', syncFromLocation)
    return () => {
      window.removeEventListener('popstate', syncFromLocation)
      window.removeEventListener('hashchange', syncFromLocation)
    }
  }, [])

  // Observe visible sections on the main landing page
  useEffect(() => {
    if (currentPage !== 'home') {
      return undefined
    }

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
        rootMargin: '-20% 0px -60% 0px',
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
  }, [currentPage])

  const leadDispatch = INSIGHT_DISPATCHES[0]
  const secondaryDispatches = INSIGHT_DISPATCHES.slice(1)

  return (
    <>
      <Navbar
        activeSection={currentPage === 'methodology' ? 'methodology' : activeSection}
        onNavigate={handleNavigate}
      />

      <main className="page-main">
        {currentPage === 'methodology' ? (
          <Suspense fallback={<MethodologySkeleton />}>
            <MethodologyPage onNavigateToIndex={handleInspectIndex} />
          </Suspense>
        ) : (
          <>
            {/* Home — Editorial Thesis + Live Calibration Instrument */}
            <section id="home" className="page-section hero-section">
              <div className="hero-grid">
                <div className="hero-copy">
                  <p className="hero-meta">
                    <span>Independent Standard</span>
                    <span aria-hidden="true">·</span>
                    <span>Signal over hype</span>
                    <span aria-hidden="true">·</span>
                    <span>Reliability per token</span>
                  </p>
                  <h1>
                    Measure what agents actually deliver per token.
                  </h1>
                  <p className="hero-lead">
                    With 100+ agent providers and custom builder platforms, teams face
                    a paralyzing paradox of choice. Agent Reliability Index replaces
                    anecdotal demos with repeatable task verification, fault telemetry,
                    and cost-adjusted benchmarks.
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
                      onClick={() => handleNavigate('methodology')}
                    >
                      Read Methodology
                    </button>
                  </div>
                </div>

                <CalibrationDial
                  priorityWeight={priorityWeight}
                  onPriorityChange={setPriorityWeight}
                  onInspectIndex={handleInspectIndex}
                />
              </div>
            </section>

            <hr className="section-rule" />

            {/* About — Asymmetric Institutional Monograph */}
            <section id="about" className="page-section about-section">
              <div className="monograph-grid">
                <div className="monograph-lead">
                  <p className="section-kicker">01. Methodology & Purpose</p>
                  <h2>About Agent Reliability Index</h2>
                  <p className="section-subtitle">
                    Benchmark leaderboards rarely reflect production reality. ARI
                    isolates repeatability, recovery discipline, and true token
                    economics across multi-step execution traces.
                  </p>
                  <blockquote className="editorial-quote">
                    “An agent that succeeds once in a showcase is a prototype; an agent
                    that recovers predictably at bounded token cost is infrastructure.”
                  </blockquote>
                  <button
                    type="button"
                    className="text-action-btn monograph-action"
                    onClick={() => handleNavigate('methodology')}
                  >
                    Explore the full 3-framework Methodology →
                  </button>
                </div>

                <div className="methodology-ledger">
                  {ABOUT_PILLARS.map((pillar) => (
                    <article key={pillar.index} className="ledger-row">
                      <span className="ledger-row__index">{pillar.index}</span>
                      <div className="ledger-row__content">
                        <h3>{pillar.title}</h3>
                        <p className="ledger-row__summary">{pillar.summary}</p>
                        <p className="ledger-row__detail">{pillar.detail}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <hr className="section-rule" />

            {/* Insight — 3-Tier Editorial Dispatches */}
            <section id="insight" className="page-section insight-section">
              <div className="section-header">
                <div className="section-header__copy">
                  <p className="section-kicker">02. Research Dispatches</p>
                  <h2>Insight</h2>
                  <p className="section-subtitle">
                    Empirical findings from production-grade agent traces, highlighting
                    where token budgets leak and where execution reliability holds.
                  </p>
                </div>
                <a
                  href="https://github.com/grv0563/agentReliabilityIndex"
                  target="_blank"
                  rel="noreferrer"
                  className="section-ext-link"
                >
                  Open Research Repository →
                </a>
              </div>

              {/* Lead Dispatch */}
              <article className="dispatch-lead">
                <div className="dispatch-lead__body">
                  <p className="dispatch-meta">
                    <span>{leadDispatch.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadDispatch.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadDispatch.readTime}</span>
                  </p>
                  <h3>{leadDispatch.title}</h3>
                  <p className="dispatch-summary">{leadDispatch.summary}</p>

                  {openInsightId === leadDispatch.id && (
                    <p className="dispatch-note">{leadDispatch.fieldNote}</p>
                  )}

                  <button
                    type="button"
                    className="text-action-btn"
                    aria-expanded={openInsightId === leadDispatch.id}
                    onClick={() =>
                      setOpenInsightId((prev) =>
                        prev === leadDispatch.id ? null : leadDispatch.id,
                      )
                    }
                  >
                    {openInsightId === leadDispatch.id
                      ? 'Hide field note'
                      : 'Read field note'}
                  </button>
                </div>

                <div className="dispatch-lead__figure">
                  <span className="dispatch-figure__value">{leadDispatch.metric}</span>
                  <span className="dispatch-figure__caption">
                    {leadDispatch.metricCaption}
                  </span>
                </div>
              </article>

              {/* Secondary Dispatches */}
              <div className="dispatch-secondary-grid">
                {secondaryDispatches.map((item) => {
                  const isOpen = openInsightId === item.id
                  return (
                    <article key={item.id} className="dispatch-item">
                      <div className="dispatch-item__top">
                        <p className="dispatch-meta">
                          <span>{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.date}</span>
                        </p>
                        <span className="dispatch-item__metric">{item.metric}</span>
                      </div>
                      <h3>{item.title}</h3>
                      <p className="dispatch-summary">{item.summary}</p>
                      {isOpen && <p className="dispatch-note">{item.fieldNote}</p>}
                      <button
                        type="button"
                        className="text-action-btn"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenInsightId((prev) => (prev === item.id ? null : item.id))
                        }
                      >
                        {isOpen ? 'Hide field note' : 'Read field note'}
                      </button>
                    </article>
                  )
                })}
              </div>
            </section>

            <hr className="section-rule" />

            {/* Agent Index — Code-Split Recharts Telemetry & Tabular Leaderboard */}
            <AgentIndex priorityWeight={priorityWeight} />
          </>
        )}
      </main>

      <hr className="section-rule" />

      <footer id="connect" className="site-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <img src={ariLogo} alt="" width="24" height="24" />
            <div>
              <h2>Agent Reliability Index</h2>
              <p>Independent benchmarks · Signal over hype.</p>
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
            <a href="#methodology" onClick={(e) => { e.preventDefault(); handleNavigate('methodology') }}>Methodology</a>
            <a href="#agent-index" onClick={(e) => { e.preventDefault(); handleNavigate('agent-index') }}>Agent Index</a>
          </nav>
        </div>
      </footer>
    </>
  )
}

export default App
