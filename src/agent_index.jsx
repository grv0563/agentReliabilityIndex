import { useMemo, useState } from 'react'

const DEFAULT_AGENTS = [
  {
    id: 'codex-runner',
    name: 'OpenHands SWE-Run',
    provider: 'All Hands AI',
    category: 'Coding',
    reliability: 94.2,
    costPerMillion: 4.8,
    avgLatencySec: 18.4,
    retryRate: 3.1,
  },
  {
    id: 'langgraph-verifier',
    name: 'LangGraph Supervisor',
    provider: 'LangChain',
    category: 'Workflow',
    reliability: 91.8,
    costPerMillion: 3.4,
    avgLatencySec: 11.2,
    retryRate: 4.5,
  },
  {
    id: 'deep-research-pro',
    name: 'Perplexity Deep Trace',
    provider: 'Perplexity',
    category: 'Research',
    reliability: 90.6,
    costPerMillion: 6.2,
    avgLatencySec: 24.7,
    retryRate: 2.8,
  },
  {
    id: 'autogen-orchestrator',
    name: 'AutoGen Multi-Planner',
    provider: 'Microsoft Research',
    category: 'Workflow',
    reliability: 88.9,
    costPerMillion: 2.9,
    avgLatencySec: 14.1,
    retryRate: 6.4,
  },
  {
    id: 'swe-agent-lite',
    name: 'SWE-Agent Precision',
    provider: 'Princeton NLP',
    category: 'Coding',
    reliability: 87.5,
    costPerMillion: 2.1,
    avgLatencySec: 12.6,
    retryRate: 5.9,
  },
  {
    id: 'crew-analyst',
    name: 'CrewAI Enterprise Flow',
    provider: 'CrewAI',
    category: 'Research',
    reliability: 84.3,
    costPerMillion: 3.7,
    avgLatencySec: 16.8,
    retryRate: 8.2,
  },
]

const CATEGORIES = ['All', 'Coding', 'Research', 'Workflow']

export default function AgentIndex({ agents = DEFAULT_AGENTS }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('reliability')
  const [query, setQuery] = useState('')

  const filteredAgents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return [...agents]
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
        if (sortBy === 'cost') {
          return (a.costPerMillion ?? 999) - (b.costPerMillion ?? 999)
        }
        if (sortBy === 'latency') {
          return (a.avgLatencySec ?? 999) - (b.avgLatencySec ?? 999)
        }
        return (b.reliability ?? 0) - (a.reliability ?? 0)
      })
  }, [agents, selectedCategory, sortBy, query])

  return (
    <section id="agent-index" className="page-section agent-index">
      <div className="section-header">
        <div className="section-header__copy">
          <p className="section-kicker">03. Live Benchmark Directory</p>
          <h2>Agent Index</h2>
          <p className="section-subtitle">
            Compare autonomous agent frameworks on deterministic task completion,
            token efficiency, and retry stability across multi-step suites.
          </p>
        </div>
        <div className="agent-index__summary" aria-label="Index summary">
          <span className="mono-metric">{filteredAgents.length}</span>
          <span className="summary-label">Evaluated Agents</span>
        </div>
      </div>

      <div className="agent-index__toolbar">
        <div className="segmented-control" role="tablist" aria-label="Filter by category">
          {CATEGORIES.map((category) => (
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
            <option value="reliability">Sort: Highest Reliability</option>
            <option value="cost">Sort: Lowest Token Cost</option>
            <option value="latency">Sort: Lowest Latency</option>
          </select>
        </div>
      </div>

      {filteredAgents.length === 0 ? (
        <div className="agent-index__empty">
          <p>No agents match your current filter.</p>
          <button
            type="button"
            className="secondary-btn"
            onClick={() => {
              setSelectedCategory('All')
              setQuery('')
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="agent-table-wrap">
          <table className="agent-table">
            <thead>
              <tr>
                <th scope="col">Agent Framework</th>
                <th scope="col">Domain</th>
                <th scope="col" className="num-col">
                  Reliability
                </th>
                <th scope="col" className="num-col">
                  Cost / 1M Tokens
                </th>
                <th scope="col" className="num-col">
                  Avg Latency
                </th>
                <th scope="col" className="num-col">
                  Retry Rate
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredAgents.map((agent, index) => (
                <tr key={agent.id ?? agent.name}>
                  <td>
                    <div className="agent-cell">
                      <span className="agent-rank">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <div className="agent-name">{agent.name}</div>
                        <div className="agent-provider">
                          {agent.provider ?? 'Independent'}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="agent-domain">{agent.category ?? 'General'}</td>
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
                  <td className="num-col mono-cell">
                    {typeof agent.retryRate === 'number'
                      ? `${agent.retryRate.toFixed(1)}%`
                      : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
