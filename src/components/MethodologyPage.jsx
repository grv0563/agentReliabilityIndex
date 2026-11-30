import { useMemo, useState } from 'react'
import {
  ADOPTION_PILLARS,
  ASSURANCE_PILLARS,
  BENCHMARKING_LAYERS,
  SYSTEM_FRAMEWORKS_OVERVIEW,
} from '../data/methodology.js'

const FRAMEWORK_FILTERS = [
  { id: 'all', label: 'All Frameworks' },
  { id: 'benchmarking', label: '01. Benchmarking' },
  { id: 'adoption', label: '02. Adoption' },
  { id: 'assurance', label: '03. Reliability & Assurance' },
]

const BENCHMARK_LAYER_TABS = [
  { id: 'all', label: 'All Layers' },
  { id: 'science', label: 'Science' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'technology', label: 'Technology' },
  { id: 'harness', label: 'Agent Harness' },
]

function matchesSearch(text, query) {
  if (!query) return true
  return text.toLowerCase().includes(query)
}

export default function MethodologyPage({ onNavigateToIndex }) {
  const [activeFramework, setActiveFramework] = useState('all')
  const [activeLayer, setActiveLayer] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedSubsystem, setExpandedSubsystem] = useState('Core Architecture Components')

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredBenchmarkingLayers = useMemo(() => {
    return BENCHMARKING_LAYERS.filter(
      (layer) => activeLayer === 'all' || layer.id === activeLayer,
    )
      .map((layer) => {
        if (!normalizedQuery) return layer

        if (layer.id === 'science' || layer.id === 'technology') {
          const items = layer.items.filter(
            (item) =>
              matchesSearch(item.title, normalizedQuery) ||
              matchesSearch(item.detail, normalizedQuery),
          )
          if (items.length === 0 && !matchesSearch(layer.title, normalizedQuery)) {
            return null
          }
          return { ...layer, items: items.length > 0 ? items : layer.items }
        }

        if (layer.id === 'engineering') {
          const stages = layer.stages
            .map((stage) => {
              if (!stage.subsystems) {
                return matchesSearch(stage.title, normalizedQuery) ||
                  matchesSearch(stage.detail, normalizedQuery)
                  ? stage
                  : null
              }

              const matchedSubsystems = stage.subsystems
                .map((sub) => {
                  const subMatches =
                    matchesSearch(sub.title, normalizedQuery) ||
                    matchesSearch(sub.detail, normalizedQuery)
                  const matchedChildren = sub.children
                    ? sub.children.filter((child) =>
                        matchesSearch(child, normalizedQuery),
                      )
                    : []
                  if (!subMatches && matchedChildren.length === 0) return null
                  return {
                    ...sub,
                    children:
                      matchedChildren.length > 0 ? matchedChildren : sub.children,
                  }
                })
                .filter(Boolean)

              if (
                matchedSubsystems.length === 0 &&
                !matchesSearch(stage.title, normalizedQuery)
              ) {
                return null
              }

              return {
                ...stage,
                subsystems:
                  matchedSubsystems.length > 0
                    ? matchedSubsystems
                    : stage.subsystems,
              }
            })
            .filter(Boolean)

          if (stages.length === 0 && !matchesSearch(layer.title, normalizedQuery)) {
            return null
          }
          return { ...layer, stages: stages.length > 0 ? stages : layer.stages }
        }

        if (layer.id === 'harness') {
          const items = layer.items.filter((item) =>
            matchesSearch(item, normalizedQuery),
          )
          const trilemma = layer.trilemma.filter(
            (t) =>
              matchesSearch(t.axis, normalizedQuery) ||
              matchesSearch(t.friction, normalizedQuery) ||
              matchesSearch(t.detail, normalizedQuery),
          )
          const tiers = layer.archetypes.userTiers.filter((t) =>
            matchesSearch(t, normalizedQuery),
          )
          const modeMatches = matchesSearch(
            layer.archetypes.operationalMode,
            normalizedQuery,
          )

          if (
            items.length === 0 &&
            trilemma.length === 0 &&
            tiers.length === 0 &&
            !modeMatches &&
            !matchesSearch(layer.title, normalizedQuery)
          ) {
            return null
          }

          return {
            ...layer,
            items: items.length > 0 ? items : layer.items,
            trilemma: trilemma.length > 0 ? trilemma : layer.trilemma,
          }
        }

        return layer
      })
      .filter(Boolean)
  }, [activeLayer, normalizedQuery])

  const filteredAdoption = useMemo(() => {
    if (!normalizedQuery) return ADOPTION_PILLARS
    return ADOPTION_PILLARS.filter(
      (pillar) =>
        matchesSearch(pillar.title, normalizedQuery) ||
        matchesSearch(pillar.summary, normalizedQuery) ||
        pillar.items.some(
          (item) =>
            matchesSearch(item.title, normalizedQuery) ||
            matchesSearch(item.detail, normalizedQuery),
        ),
    )
  }, [normalizedQuery])

  const filteredAssurance = useMemo(() => {
    if (!normalizedQuery) return ASSURANCE_PILLARS
    return ASSURANCE_PILLARS.filter(
      (pillar) =>
        matchesSearch(pillar.title, normalizedQuery) ||
        matchesSearch(pillar.summary, normalizedQuery) ||
        pillar.checkpoints.some((cp) => matchesSearch(cp, normalizedQuery)),
    )
  }, [normalizedQuery])

  const showBenchmarking =
    activeFramework === 'all' || activeFramework === 'benchmarking'
  const showAdoption =
    activeFramework === 'all' || activeFramework === 'adoption'
  const showAssurance =
    activeFramework === 'all' || activeFramework === 'assurance'

  const noSearchResults =
    normalizedQuery.length > 0 &&
    (!showBenchmarking || filteredBenchmarkingLayers.length === 0) &&
    (!showAdoption || filteredAdoption.length === 0) &&
    (!showAssurance || filteredAssurance.length === 0)

  return (
    <div className="methodology-page">
      {/* Editorial Page Header */}
      <section className="page-section methodology-hero">
        <div className="methodology-hero__top">
          <p className="hero-meta">
            <span>ARI Architecture</span>
            <span aria-hidden="true">·</span>
            <span>Integrated Agent Evaluation and Assurance System</span>
          </p>
          <h1>Methodology</h1>
          <p className="hero-lead">
            Three foundational frameworks of an integrated Agent Evaluation and
            Assurance System — connecting scientific evidence, adoption
            economics, and continuous production reliability into a single
            decision architecture.
          </p>
        </div>

        {/* Architectural Distinction & Strategic Positioning Synthesis */}
        <div className="framework-triad" role="region" aria-label="Three foundational frameworks">
          {SYSTEM_FRAMEWORKS_OVERVIEW.map((fw) => {
            const isSelected = activeFramework === fw.id
            return (
              <button
                key={fw.id}
                type="button"
                className={`framework-pillar-card${isSelected ? ' is-selected' : ''}`}
                onClick={() =>
                  setActiveFramework((prev) => (prev === fw.id ? 'all' : fw.id))
                }
              >
                <div className="framework-pillar-card__top">
                  <span className="framework-pillar-card__index">{fw.index}</span>
                  <span className="framework-pillar-card__role">{fw.positioning}</span>
                </div>
                <h2>{fw.title}</h2>
                <p className="framework-pillar-card__question">{fw.question}</p>
                <p className="framework-pillar-card__summary">{fw.summary}</p>
              </button>
            )
          })}
        </div>

        {/* Filter & Instant Search Controls */}
        <div className="methodology-controls">
          <div className="segmented-control" role="tablist" aria-label="Filter methodology framework">
            {FRAMEWORK_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={activeFramework === filter.id}
                className={`segmented-control__btn${
                  activeFramework === filter.id ? ' is-active' : ''
                }`}
                onClick={() => setActiveFramework(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="methodology-search-wrap">
            <label className="sr-only" htmlFor="methodology-search">
              Search methodology dimensions
            </label>
            <input
              id="methodology-search"
              type="search"
              className="agent-index__search methodology-search"
              placeholder="Search dimensions (e.g. Attention, Trilemma, Commitment)..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </div>
        </div>
      </section>

      {noSearchResults ? (
        <section className="page-section">
          <div className="agent-index__empty">
            <p>No methodology dimensions match “{searchQuery}”.</p>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => {
                setSearchQuery('')
                setActiveFramework('all')
                setActiveLayer('all')
              }}
            >
              Reset Methodology View
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* FRAMEWORK 1: AGENT BENCHMARKING FRAMEWORK */}
          {showBenchmarking && filteredBenchmarkingLayers.length > 0 && (
            <>
              <hr className="section-rule" />
              <section id="framework-benchmarking" className="page-section">
                <div className="section-header">
                  <div className="section-header__copy">
                    <p className="section-kicker">
                      01. Evaluation and Evidence · What can the agent do?
                    </p>
                    <h2>Agent Benchmarking Framework</h2>
                    <p className="section-subtitle">
                      A four-layer evaluation hierarchy spanning first-principles
                      science, cognitive system engineering, applied technology
                      economics, and runtime agent harnesses.
                    </p>
                  </div>

                  <div
                    className="segmented-control segmented-control--sm"
                    role="tablist"
                    aria-label="Filter benchmarking layers"
                  >
                    {BENCHMARK_LAYER_TABS.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={activeLayer === tab.id}
                        className={`segmented-control__btn${
                          activeLayer === tab.id ? ' is-active' : ''
                        }`}
                        onClick={() => setActiveLayer(tab.id)}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="methodology-layers">
                  {filteredBenchmarkingLayers.map((layer) => (
                    <div key={layer.id} className="taxonomy-layer">
                      <div className="taxonomy-layer__head">
                        <span className="taxonomy-layer__index">{layer.index}</span>
                        <div>
                          <h3>{layer.title}</h3>
                          <p className="taxonomy-layer__sub">{layer.subtitle}</p>
                        </div>
                      </div>

                      {/* Science & Technology — Crisp 2-Column Hairline Ledger */}
                      {(layer.id === 'science' || layer.id === 'technology') && (
                        <div className="taxonomy-pair-grid">
                          {layer.items.map((item, idx) => (
                            <div key={item.title} className="taxonomy-cell">
                              <div className="taxonomy-cell__head">
                                <span className="taxonomy-cell__num">
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                                <h4>{item.title}</h4>
                              </div>
                              <p>{item.detail}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Engineering — 7-Stage Pipeline + Interactive Cognitive System Architecture */}
                      {layer.id === 'engineering' && (
                        <div className="engineering-stack">
                          {layer.stages.map((stage) => (
                            <div key={stage.id} className="engineering-stage">
                              <div className="engineering-stage__head">
                                <span className="engineering-stage__tag">
                                  {stage.index}
                                </span>
                                <div>
                                  <h4>{stage.title}</h4>
                                  <p>{stage.detail}</p>
                                </div>
                              </div>

                              {stage.subsystems && (
                                <div className="architecture-blueprint">
                                  {stage.subsystems.map((sub, subIdx) => {
                                    const hasChildren = Boolean(sub.children?.length)
                                    const isExpanded =
                                      normalizedQuery.length > 0 ||
                                      expandedSubsystem === sub.title ||
                                      !hasChildren
                                    return (
                                      <div
                                        key={sub.title}
                                        className={`blueprint-node${
                                          hasChildren ? ' blueprint-node--deep' : ''
                                        }`}
                                      >
                                        <div className="blueprint-node__header">
                                          <div className="blueprint-node__title-row">
                                            <span className="blueprint-node__step">
                                              {String(subIdx + 1).padStart(2, '0')}
                                            </span>
                                            <h5>{sub.title}</h5>
                                          </div>
                                          {hasChildren && (
                                            <button
                                              type="button"
                                              className="row-inspect-btn"
                                              aria-expanded={isExpanded}
                                              onClick={() =>
                                                setExpandedSubsystem((prev) =>
                                                  prev === sub.title ? null : sub.title,
                                                )
                                              }
                                            >
                                              {isExpanded
                                                ? 'Collapse'
                                                : `Inspect (${sub.children.length})`}
                                            </button>
                                          )}
                                        </div>
                                        <p className="blueprint-node__desc">
                                          {sub.detail}
                                        </p>

                                        {hasChildren && isExpanded && (
                                          <ol className="blueprint-matrix">
                                            {sub.children.map((child, childIdx) => (
                                              <li key={child} className="blueprint-matrix__item">
                                                <span className="blueprint-matrix__num">
                                                  {String(childIdx + 1).padStart(2, '0')}
                                                </span>
                                                <span>{child}</span>
                                              </li>
                                            ))}
                                          </ol>
                                        )}
                                      </div>
                                    )
                                  })}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Agent Harness — 19 Runtime Dimensions + Archetypes + Technology Trilemma */}
                      {layer.id === 'harness' && (
                        <div className="harness-layout">
                          <ol className="harness-index-grid">
                            {layer.items.map((item, idx) => (
                              <li key={item} className="harness-index-item">
                                <span className="harness-index-item__num">
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                                <span className="harness-index-item__label">
                                  {item}
                                </span>
                              </li>
                            ))}
                          </ol>

                          <div className="harness-archetypes">
                            <div className="archetype-block">
                              <span className="archetype-label">
                                Operational Archetype
                              </span>
                              <p className="archetype-value">
                                {layer.archetypes.operationalMode}
                              </p>
                              <p className="archetype-note">
                                Persistent background execution with event triggers,
                                stateful continuity, and bounded autonomy.
                              </p>
                            </div>
                            <div className="archetype-block">
                              <span className="archetype-label">
                                User Spectrum — Types of Agent
                              </span>
                              <p className="archetype-spectrum">
                                {layer.archetypes.userTiers.join(' · ')}
                              </p>
                              <p className="archetype-note">
                                Reliability thresholds, governance depth, and tolerance
                                for latency scale monotonically across user cohorts.
                              </p>
                            </div>
                          </div>

                          <div className="trilemma-band">
                            <div className="trilemma-band__head">
                              <h4>Trilemma of Technology</h4>
                              <p>
                                Structural tensions that agent harnesses must explicitly
                                balance rather than ignore.
                              </p>
                            </div>
                            <div className="trilemma-grid">
                              {layer.trilemma.map((node, idx) => (
                                <div key={node.axis} className="trilemma-cell">
                                  <span className="trilemma-cell__index">
                                    0{idx + 1}
                                  </span>
                                  <h5>{node.axis}</h5>
                                  <span className="trilemma-cell__friction">
                                    {node.friction}
                                  </span>
                                  <p>{node.detail}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* FRAMEWORK 2: AGENT ADOPTION FRAMEWORK */}
          {showAdoption && filteredAdoption.length > 0 && (
            <>
              <hr className="section-rule" />
              <section id="framework-adoption" className="page-section">
                <div className="monograph-grid">
                  <div className="monograph-lead">
                    <p className="section-kicker">
                      02. Decision and Investment Framework · Should we use and commit?
                    </p>
                    <h2>Agent Adoption Framework</h2>
                    <p className="section-subtitle">
                      Translates technical benchmark evidence into disciplined
                      adoption decisions by weighing use-case fitness, total
                      commitment economics, and governance readiness.
                    </p>
                    <blockquote className="editorial-quote">
                      “Adoption is not a model selection problem — it is a
                      commitment across cost, expense, realized value, and enduring
                      strategic worth.”
                    </blockquote>
                  </div>

                  <div className="methodology-ledger">
                    {filteredAdoption.map((pillar) => (
                      <article key={pillar.index} className="ledger-row">
                        <span className="ledger-row__index">{pillar.index}</span>
                        <div className="ledger-row__content">
                          <h3>{pillar.title}</h3>
                          <p className="ledger-row__summary">{pillar.summary}</p>
                          <dl className="subdimension-list">
                            {pillar.items.map((item) => (
                              <div key={item.title} className="subdimension-list__item">
                                <dt>{item.title}</dt>
                                <dd>{item.detail}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}

          {/* FRAMEWORK 3: AGENT RELIABILITY AND ASSURANCE FRAMEWORK */}
          {showAssurance && filteredAssurance.length > 0 && (
            <>
              <hr className="section-rule" />
              <section id="framework-assurance" className="page-section">
                <div className="section-header">
                  <div className="section-header__copy">
                    <p className="section-kicker">
                      03. Continuous Value Assurance & Lifecycle Management · Does it
                      keep delivering?
                    </p>
                    <h2>Agent Reliability and Assurance Framework</h2>
                    <p className="section-subtitle">
                      Ensures that committed agents maintain reliability, policy
                      conformance, and positive unit economics throughout production
                      operation and model evolution.
                    </p>
                  </div>
                </div>

                <div className="assurance-grid">
                  {filteredAssurance.map((pillar) => (
                    <article key={pillar.index} className="assurance-col">
                      <span className="ledger-row__index">{pillar.index}</span>
                      <h3>{pillar.title}</h3>
                      <p className="assurance-col__summary">{pillar.summary}</p>
                      <ul className="assurance-checkpoints">
                        {pillar.checkpoints.map((cp) => (
                          <li key={cp}>{cp}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* Closing Strategic Synthesis Band */}
          <hr className="section-rule" />
          <section className="page-section methodology-synthesis">
            <div className="synthesis-header">
              <div>
                <p className="section-kicker">Strategic Positioning Summary</p>
                <h2>From Evidence to Continuous Assurance</h2>
              </div>
              <button
                type="button"
                className="primary-btn"
                onClick={onNavigateToIndex}
              >
                Explore Live Agent Index
              </button>
            </div>

            <div className="synthesis-table-wrap">
              <table className="agent-table synthesis-table">
                <thead>
                  <tr>
                    <th scope="col">Framework</th>
                    <th scope="col">Core Architectural Question</th>
                    <th scope="col">Strategic Positioning</th>
                  </tr>
                </thead>
                <tbody>
                  {SYSTEM_FRAMEWORKS_OVERVIEW.map((fw) => (
                    <tr key={fw.id}>
                      <td>
                        <div className="agent-cell">
                          <span className="agent-rank">{fw.index}</span>
                          <span className="agent-name">{fw.title}</span>
                        </div>
                      </td>
                      <td className="synthesis-question">{fw.question}</td>
                      <td className="synthesis-role">{fw.positioning}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  )
}
