export const BENCHMARK_MONTHS = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']

export const AGENT_CATEGORIES = ['All', 'Coding', 'Research', 'Workflow']

export const DEFAULT_AGENTS = [
  {
    id: 'openhands-swe',
    name: 'OpenHands SWE-Run',
    shortName: 'OpenHands',
    provider: 'All Hands AI',
    category: 'Coding',
    color: '#1d4ed8',
    colorKey: 'cobalt',
    reliability: 94.2,
    passAt1: 89.4,
    recoveryRate: 92.8,
    costPerMillion: 4.8,
    avgLatencySec: 18.4,
    retryRate: 3.1,
    history: {
      reliability: [88.4, 89.6, 91.1, 92.4, 93.5, 94.2],
      cost: [5.9, 5.6, 5.4, 5.1, 4.9, 4.8],
    },
  },
  {
    id: 'langgraph-supervisor',
    name: 'LangGraph Supervisor',
    shortName: 'LangGraph',
    provider: 'LangChain',
    category: 'Workflow',
    color: '#047857',
    colorKey: 'emerald',
    reliability: 91.8,
    passAt1: 86.2,
    recoveryRate: 90.5,
    costPerMillion: 3.4,
    avgLatencySec: 11.2,
    retryRate: 4.5,
    history: {
      reliability: [85.2, 86.9, 88.5, 89.4, 90.9, 91.8],
      cost: [4.3, 4.1, 3.9, 3.7, 3.5, 3.4],
    },
  },
  {
    id: 'perplexity-trace',
    name: 'Perplexity Deep Trace',
    shortName: 'Deep Trace',
    provider: 'Perplexity',
    category: 'Research',
    color: '#4338ca',
    colorKey: 'indigo',
    reliability: 90.6,
    passAt1: 87.9,
    recoveryRate: 88.1,
    costPerMillion: 6.2,
    avgLatencySec: 24.7,
    retryRate: 2.8,
    history: {
      reliability: [86.0, 87.4, 88.0, 89.1, 89.8, 90.6],
      cost: [7.1, 6.9, 6.6, 6.5, 6.3, 6.2],
    },
  },
  {
    id: 'autogen-planner',
    name: 'AutoGen Multi-Planner',
    shortName: 'AutoGen',
    provider: 'Microsoft Research',
    category: 'Workflow',
    color: '#b45309',
    colorKey: 'amber',
    reliability: 88.9,
    passAt1: 81.5,
    recoveryRate: 86.4,
    costPerMillion: 2.9,
    avgLatencySec: 14.1,
    retryRate: 6.4,
    history: {
      reliability: [82.1, 83.8, 85.4, 86.7, 87.9, 88.9],
      cost: [3.6, 3.5, 3.3, 3.1, 3.0, 2.9],
    },
  },
  {
    id: 'swe-agent-precision',
    name: 'SWE-Agent Precision',
    shortName: 'SWE-Agent',
    provider: 'Princeton NLP',
    category: 'Coding',
    color: '#0f766e',
    colorKey: 'teal',
    reliability: 87.5,
    passAt1: 82.0,
    recoveryRate: 84.9,
    costPerMillion: 2.1,
    avgLatencySec: 12.6,
    retryRate: 5.9,
    history: {
      reliability: [80.8, 82.4, 84.1, 85.2, 86.6, 87.5],
      cost: [2.8, 2.7, 2.5, 2.4, 2.2, 2.1],
    },
  },
  {
    id: 'crewai-enterprise',
    name: 'CrewAI Enterprise Flow',
    shortName: 'CrewAI',
    provider: 'CrewAI',
    category: 'Research',
    color: '#9f1239',
    colorKey: 'rose',
    reliability: 84.3,
    passAt1: 77.6,
    recoveryRate: 81.2,
    costPerMillion: 3.7,
    avgLatencySec: 16.8,
    retryRate: 8.2,
    history: {
      reliability: [78.4, 79.9, 81.2, 82.1, 83.4, 84.3],
      cost: [4.5, 4.4, 4.2, 4.0, 3.8, 3.7],
    },
  },
]

/**
 * Computes a normalized ARI composite score (0-100) blending task reliability
 * and token cost efficiency based on user priority (0 = Cost Focus, 100 = Reliability Focus).
 */
export function computeWeightedScore(agent, reliabilityWeight = 65) {
  const relWeight = Math.min(100, Math.max(0, reliabilityWeight)) / 100
  const costWeight = 1 - relWeight

  const reliabilityScore = agent.reliability ?? 0
  // Normalize cost ($1.50 -> 100, $7.50 -> 40)
  const costVal = agent.costPerMillion ?? 4.0
  const costEfficiency = Math.max(40, Math.min(100, 100 - ((costVal - 1.5) / 6.0) * 60))

  return Number((reliabilityScore * relWeight + costEfficiency * costWeight).toFixed(1))
}

export function getSixMonthDelta(agent) {
  const series = agent.history?.reliability
  if (!series || series.length < 2) {
    return null
  }
  const delta = series[series.length - 1] - series[0]
  return Number(delta.toFixed(1))
}
