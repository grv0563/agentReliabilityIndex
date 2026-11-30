import { Fragment, Suspense, lazy, useCallback, useMemo, useState } from 'react'
import {
  AGENT_CATEGORIES,
  BENCHMARK_MONTHS,
  DEFAULT_AGENTS,
  computeWeightedScore,
  getSixMonthDelta,
} from '../data/agents.js'

const AgentCharts = lazy(() => import('./AgentCharts.jsx'))

function ChartsSkeleton() {
  return (
    <div className="charts-grid" aria-busy="true" aria-label="Loading visualizations">
      <div className="chart-panel chart-panel--skeleton">
        <div className="skeleton-line skeleton-line--title" />
        <div className="skeleton-line skeleton-line--sub" />
        <div className="skeleton-canvas" />
      </div>
      <div className="chart-panel chart-panel--skeleton">
        <div className="skeleton-line skeleton-line--title" />
        <div className="skeleton-line skeleton-line--sub" />
        <div className="skeleton-canvas" />
      </div>
    </div>
  )
}

export default function AgentIndex({
  agents = DEFAULT_AGENTS,
  priorityWeight = 65,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [trendMetric, setTrendMetric] = useState('reliability')
  const [benchmarkMode, setBenchmarkMode] = useState('accuracy')
  const [sortBy, setSortBy] = useState('weighted')
  const [query, setQuery] = useState('')
  const [hiddenIds, setHiddenIds] = useState([])
  const [expandedId, setExpandedId] = useState(null)

  const normalizedAgents = useMemo(
    () =>
      agents.map((agent, idx) => {
        const fallback = DEFAULT_AGENTS[idx % DEFAULT_AGENTS.length]
        const merged = {
          ...fallback,
          ...agent,
          id: agent.id ?? agent.name,
          shortName: agent.shortName ?? agent.name,
          history: agent.history ?? fallback.history,
        }
        return {
          ...merged,
          weightedScore: computeWeightedScore(merged, priorityWeight),
          sixMonthDelta: getSixMonthDelta(merged),
        }
      }),
    [agents, priorityWeight],
  )

  const filteredAgents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return [...normalizedAgents]
      .filter((agent) => {
        const matchesCategory =
          selectedCategory === 'All' || agent.category === selectedCategory
        const matchesQuery =
          !normalizedQuery ||
          agent.name.toLowerCase().includes(normalizedQuery) ||
          (agent.provider && agent.provider.toLowerCase().includes(normalizedQuery))
        return matchesCategory && matchesQuery
      })
      .sort((a, b) => {
        if (sortBy === 'weighted') {
          return b.weightedScore - a.weightedScore
        }
        if (sortBy === 'cost') {
          return (a.costPerMillion ?? 999) - (b.costPerMillion ?? 999)
        }
        if (sortBy === 'latency') {
          return (a.avgLatencySec ?? 999) - (b.avgLatencySec ?? 999)
        }
        return (b.reliability ?? 0) - (a.reliability ?? 0)
      })
  }, [normalizedAgents, selectedCategory, sortBy, query])

  const visibleAgents = useMemo(
    () => filteredAgents.filter((agent) => !hiddenIds.includes(agent.id)),
    [filteredAgents, hiddenIds],
  )

  const trendSeriesAgents =
    visibleAgents.length > 0 ? visibleAgents : filteredAgents

  const trendData = useMemo(
    () =>
      BENCHMARK_MONTHS.map((month, monthIdx) => {
        const point = { month }
        trendSeriesAgents.forEach((agent) => {
          const series =
            trendMetric === 'cost'
              ? agent.history?.cost
              : agent.history?.reliability
          if (series && typeof series[monthIdx] === 'number') {
            point[agent.id] = series[monthIdx]
          }
        })
        return point
      }),
    [trendSeriesAgents, trendMetric],
  )

  const benchmarkData = useMemo(
    () =>
      trendSeriesAgents.map((agent) => ({
        name: agent.shortName,
        reliability: agent.reliability,
        passAt1: agent.passAt1,
        recoveryRate: agent.recoveryRate,
        avgLatencySec: agent.avgLatencySec,
        retryRate: agent.retryRate,
      })),
    [trendSeriesAgents],
  )

  const summaryStats = useMemo(() => {
    if (filteredAgents.length === 0) {
      return {
        meanReliability: '—',
        medianCost: '—',
        avgLatency: '—',
        leaderName: 'None',
        leaderScore: '—',
      }
    }

    const totalRel = filteredAgents.reduce(
      (sum, item) => sum + (item.reliability ?? 0),
      0,
    )
    const totalLatency = filteredAgents.reduce(
      (sum, item) => sum + (item.avgLatencySec ?? 0),
      0,
    )
    const sortedCosts = filteredAgents
      .map((item) => item.costPerMillion ?? 0)
      .sort((a, b) => a - b)
    const mid = Math.floor(sortedCosts.length / 2)
    const medianCostVal =
      sortedCosts.length % 2 === 0
        ? (sortedCosts[mid - 1] + sortedCosts[mid]) / 2
        : sortedCosts[mid]

    const topLeader = [...filteredAgents].sort(
      (a, b) => b.weightedScore - a.weightedScore,
    )[0]

    return {
      meanReliability: `${(totalRel / filteredAgents.length).toFixed(1)}%`,
      medianCost: `$${medianCostVal.toFixed(2)}`,
      avgLatency: `${(totalLatency / filteredAgents.length).toFixed(1)}s`,
      leaderName: topLeader.shortName,
      leaderScore: topLeader.weightedScore.toFixed(1),
    }
  }, [filteredAgents])

  const toggleAgentVisibility = useCallback((agentId) => {
    setHiddenIds((prev) =>
      prev.includes(agentId)
        ? prev.filter((id) => id !== agentId)
        : [...prev, agentId],
    )
  }, [])

  const handleShowAllAgents = useCallback(() => {
    setHiddenIds([])
  }, [])

  const handleResetFilters = useCallback(() => {
    setSelectedCategory('All')
    setQuery('')
    setHiddenIds([])
  }, [])

  const toggleExpanded = useCallback((event, agentId) => {
    event.stopPropagation()
    setExpandedId((prev) => (prev === agentId ? null : agentId))
  }, [])

  return (
    <section id="agent-index" className="page-section agent-index">
      <div className="section-header">
        <div className="section-header__copy">
          <p className="section-kicker">03. Benchmark Directory</p>
          <h2>Agent Index</h2>
          <p className="section-subtitle">
            Longitudinal reliability trajectories and head-to-head execution
            benchmarks calibrated to your {priorityWeight}/{100 - priorityWeight}{' '}
            reliability-to-cost weighting.
          </p>
        </div>
        <div className="agent-index__summary" aria-label="Index summary">
          <span className="mono-metric">{filteredAgents.length}</span>
          <span className="summary-label">Evaluated Frameworks</span>
        </div>
      </div>

      {/* Hairline 4-Column KPI Strip */}
      <div className="kpi-strip" aria-label="Aggregate benchmark metrics">
        <div className="kpi-item">
          <span className="kpi-label">Mean Reliability</span>
          <span className="kpi-value">{summaryStats.meanReliability}</span>
          <span className="kpi-meta">6-month rolling suite</span>
        </div>
        <div className="kpi-item">
          <span className="kpi-label">Median Token Cost</span>
          <span className="kpi-value">{summaryStats.medianCost}</span>
          <span className="kpi-meta">Per 1M effective tokens</span>
        </div>
        <div className="kpi-item">
          <span className="kpi-label">Mean Task Latency</span>
          <span className="kpi-value">{summaryStats.avgLatency}</span>
          <span className="kpi-meta">End-to-end tool loop</span>
        </div>
        <div className="kpi-item">
          <span className="kpi-label">Calibrated Leader</span>
          <span className="kpi-value">{summaryStats.leaderScore}</span>
          <span className="kpi-meta">{summaryStats.leaderName}</span>
        </div>
      </div>

      {/* Filter & Sort Controls */}
      <div className="agent-index__toolbar">
        <div className="segmented-control" role="tablist" aria-label="Filter by domain">
          {AGENT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`segmented-control__btn${
                selectedCategory === category ? ' is-active' : ''
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="agent-index__controls">
          <label className="sr-only" htmlFor="agent-search">
            Search agents
          </label>
          <input
            id="agent-search"
            type="search"
            className="agent-index__search"
            placeholder="Filter by agent or provider..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />

          <label className="sr-only" htmlFor="agent-sort">
            Sort agents
          </label>
          <select
            id="agent-sort"
            className="agent-index__select"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value)}
          >
            <option value="weighted">Sort: Calibrated ARI Score</option>
            <option value="reliability">Sort: Highest Reliability</option>
            <option value="cost">Sort: Lowest Token Cost</option>
            <option value="latency">Sort: Lowest Latency</option>
          </select>
        </div>
      </div>

      {filteredAgents.length === 0 ? (
        <div className="agent-index__empty">
          <p>No agents match your current filter criteria.</p>
          <button type="button" className="secondary-btn" onClick={handleResetFilters}>
            Reset Filters
          </button>
        </div>
      ) : (
        <>
          <Suspense fallback={<ChartsSkeleton />}>
            <AgentCharts
              trendData={trendData}
              trendSeriesAgents={trendSeriesAgents}
              filteredAgents={filteredAgents}
              hiddenIds={hiddenIds}
              trendMetric={trendMetric}
              onTrendMetricChange={setTrendMetric}
              benchmarkData={benchmarkData}
              benchmarkMode={benchmarkMode}
              onBenchmarkModeChange={setBenchmarkMode}
              onToggleAgent={toggleAgentVisibility}
              onShowAllAgents={handleShowAllAgents}
            />
          </Suspense>

          {/* High-Density Leaderboard Table with Inline Archival Inspector */}
          <div className="agent-table-wrap">
            <table className="agent-table">
              <thead>
                <tr>
                  <th scope="col">Agent Framework</th>
                  <th scope="col">Domain</th>
                  <th scope="col" className="num-col">
                    ARI Score
                  </th>
                  <th scope="col" className="num-col">
                    Reliability
                  </th>
                  <th scope="col" className="num-col">
                    Cost / 1M
                  </th>
                  <th scope="col" className="num-col">
                    Latency
                  </th>
                  <th scope="col" className="num-col">
                    Dossier
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredAgents.map((agent, index) => {
                  const isHidden = hiddenIds.includes(agent.id)
                  const isExpanded = expandedId === agent.id
                  return (
                    <Fragment key={agent.id}>
                      <tr
                        className={isHidden ? 'agent-row--muted' : ''}
                        onClick={() => toggleAgentVisibility(agent.id)}
                      >
                        <td>
                          <div className="agent-cell">
                            <span className="agent-rank">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span
                              className={`series-swatch series-swatch--${agent.colorKey}`}
                              aria-hidden="true"
                            />
                            <div>
                              <div className="agent-name">{agent.name}</div>
                              <div className="agent-provider">
                                {agent.provider ?? 'Independent'}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="agent-domain">{agent.category ?? 'General'}</td>
                        <td className="num-col mono-cell mono-cell--accent">
                          {agent.weightedScore.toFixed(1)}
                        </td>
                        <td className="num-col">
                          <span className="metric-strong">
                            {typeof agent.reliability === 'number'
                              ? `${agent.reliability.toFixed(1)}%`
                              : agent.reliability ?? '—'}
                          </span>
                        </td>
                        <td className="num-col mono-cell">
                          {typeof agent.costPerMillion === 'number'
                            ? `$${agent.costPerMillion.toFixed(2)}`
                            : '—'}
                        </td>
                        <td className="num-col mono-cell">
                          {typeof agent.avgLatencySec === 'number'
                            ? `${agent.avgLatencySec.toFixed(1)}s`
                            : '—'}
                        </td>
                        <td className="num-col">
                          <button
                            type="button"
                            className="row-inspect-btn"
                            aria-expanded={isExpanded}
                            onClick={(event) => toggleExpanded(event, agent.id)}
                          >
                            {isExpanded ? 'Close' : 'Inspect'}
                          </button>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr className="agent-detail-row">
                          <td colSpan={7}>
                            <dl className="agent-dossier">
                              <div className="agent-dossier__item">
                                <dt>First-Pass Pass@1</dt>
                                <dd>{agent.passAt1.toFixed(1)}%</dd>
                              </div>
                              <div className="agent-dossier__item">
                                <dt>Fault Recovery</dt>
                                <dd>{agent.recoveryRate.toFixed(1)}%</dd>
                              </div>
                              <div className="agent-dossier__item">
                                <dt>Tool Retry Rate</dt>
                                <dd>{agent.retryRate.toFixed(1)}%</dd>
                              </div>
                              <div className="agent-dossier__item">
                                <dt>6-Month Gain</dt>
                                <dd>
                                  {agent.sixMonthDelta !== null
                                    ? `+${agent.sixMonthDelta.toFixed(1)} pts`
                                    : '—'}
                                </dd>
                              </div>
                            </dl>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  )
                })}
              </tbody>
            </table>
          </div>
          <p className="table-footnote">
            Select any row to isolate its curve on the charts above, or choose Inspect for granular telemetry.
          </p>
        </>
      )}
    </section>
  )
}
