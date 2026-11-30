import { memo } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

function TrendTooltip({ active, payload, label, metric }) {
  if (!active || !payload || payload.length === 0) {
    return null
  }

  const sorted = [...payload].sort((a, b) =>
    metric === 'cost' ? (a.value ?? 0) - (b.value ?? 0) : (b.value ?? 0) - (a.value ?? 0),
  )

  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip__title">{label} 2026</div>
      <div className="chart-tooltip__list">
        {sorted.map((entry) => (
          <div key={entry.dataKey} className="chart-tooltip__row">
            <span className="chart-tooltip__label">{entry.name}</span>
            <span className="chart-tooltip__val">
              {metric === 'cost'
                ? `$${Number(entry.value).toFixed(2)}`
                : `${Number(entry.value).toFixed(1)}%`}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function BenchmarkTooltip({ active, payload, label, mode }) {
  if (!active || !payload || payload.length === 0) {
    return null
  }

  return (
    <div className="chart-tooltip">
      <div className="chart-tooltip__title">{label}</div>
      <div className="chart-tooltip__list">
        {payload.map((entry) => {
          const suffix =
            mode === 'efficiency' && entry.dataKey === 'avgLatencySec' ? 's' : '%'
          return (
            <div key={entry.dataKey} className="chart-tooltip__row">
              <span className="chart-tooltip__label">{entry.name}</span>
              <span className="chart-tooltip__val">
                {Number(entry.value).toFixed(1)}
                {suffix}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

const AgentCharts = memo(function AgentCharts({
  trendData,
  trendSeriesAgents,
  filteredAgents,
  hiddenIds,
  trendMetric,
  onTrendMetricChange,
  benchmarkData,
  benchmarkMode,
  onBenchmarkModeChange,
  onToggleAgent,
  onShowAllAgents,
}) {
  return (
    <div className="charts-grid">
      {/* 6-Month Longitudinal Trend Lines */}
      <div className="chart-panel">
        <div className="chart-panel__header">
          <div>
            <h3>6-Month Trajectory</h3>
            <p className="chart-panel__sub">
              {trendMetric === 'reliability'
                ? 'Task completion reliability (%) · 90% threshold'
                : 'Effective cost per 1M tokens ($) · $4.00 target'}
            </p>
          </div>
          <div className="segmented-control segmented-control--sm" role="group" aria-label="Trend metric">
            <button
              type="button"
              className={`segmented-control__btn${
                trendMetric === 'reliability' ? ' is-active' : ''
              }`}
              onClick={() => onTrendMetricChange('reliability')}
            >
              Reliability
            </button>
            <button
              type="button"
              className={`segmented-control__btn${
                trendMetric === 'cost' ? ' is-active' : ''
              }`}
              onClick={() => onTrendMetricChange('cost')}
            >
              Token Cost
            </button>
          </div>
        </div>

        <div className="chart-canvas" aria-label="Agent performance trend line chart">
          <ResponsiveContainer width="100%" height={280} minWidth={0}>
            <LineChart
              data={trendData}
              margin={{ top: 10, right: 12, left: -4, bottom: 4 }}
            >
              <CartesianGrid
                stroke="var(--border)"
                strokeDasharray="2 4"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                stroke="var(--text-muted)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="var(--text-muted)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                width={44}
                domain={trendMetric === 'reliability' ? [76, 98] : [1.5, 7.5]}
                tickFormatter={(val) =>
                  trendMetric === 'reliability' ? `${val}%` : `$${val}`
                }
              />
              <Tooltip content={<TrendTooltip metric={trendMetric} />} />
              <ReferenceLine
                y={trendMetric === 'reliability' ? 90 : 4}
                stroke="var(--text-muted)"
                strokeDasharray="3 4"
                strokeOpacity={0.65}
              />
              {trendSeriesAgents.map((agent) => (
                <Line
                  key={agent.id}
                  type="monotone"
                  dataKey={agent.id}
                  name={agent.shortName}
                  stroke={agent.color}
                  strokeWidth={2}
                  dot={{ r: 2.5, strokeWidth: 1.5, fill: 'var(--bg)' }}
                  activeDot={{ r: 4.5 }}
                  isAnimationActive={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-legend" role="group" aria-label="Toggle agents on charts">
          {filteredAgents.map((agent) => {
            const isHidden = hiddenIds.includes(agent.id)
            return (
              <button
                key={agent.id}
                type="button"
                className={`legend-toggle${isHidden ? ' is-muted' : ''}`}
                aria-pressed={!isHidden}
                onClick={() => onToggleAgent(agent.id)}
              >
                <span
                  className={`series-swatch series-swatch--${agent.colorKey}`}
                  aria-hidden="true"
                />
                <span>{agent.shortName}</span>
              </button>
            )
          })}
          {hiddenIds.length > 0 && (
            <button
              type="button"
              className="legend-reset"
              onClick={onShowAllAgents}
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Head-to-Head Comparison Benchmarks */}
      <div className="chart-panel">
        <div className="chart-panel__header">
          <div>
            <h3>Comparison Benchmarks</h3>
            <p className="chart-panel__sub">
              {benchmarkMode === 'accuracy'
                ? 'Reliability, Pass@1, and Fault Recovery (%)'
                : 'Mean Latency (s) and Tool Retry Rate (%)'}
            </p>
          </div>
          <div className="segmented-control segmented-control--sm" role="group" aria-label="Benchmark view">
            <button
              type="button"
              className={`segmented-control__btn${
                benchmarkMode === 'accuracy' ? ' is-active' : ''
              }`}
              onClick={() => onBenchmarkModeChange('accuracy')}
            >
              Accuracy
            </button>
            <button
              type="button"
              className={`segmented-control__btn${
                benchmarkMode === 'efficiency' ? ' is-active' : ''
              }`}
              onClick={() => onBenchmarkModeChange('efficiency')}
            >
              Latency & Retries
            </button>
          </div>
        </div>

        <div className="chart-canvas" aria-label="Agent comparison benchmark bar chart">
          <ResponsiveContainer width="100%" height={280} minWidth={0}>
            <BarChart
              data={benchmarkData}
              margin={{ top: 10, right: 12, left: -4, bottom: 4 }}
              barGap={4}
            >
              <CartesianGrid
                stroke="var(--border)"
                strokeDasharray="2 4"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                stroke="var(--text-muted)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="var(--text-muted)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                width={40}
                domain={benchmarkMode === 'accuracy' ? [60, 100] : [0, 30]}
                tickFormatter={(val) =>
                  benchmarkMode === 'accuracy' ? `${val}%` : `${val}`
                }
              />
              <Tooltip
                cursor={{ fill: 'var(--accent-bg)' }}
                content={<BenchmarkTooltip mode={benchmarkMode} />}
              />
              {benchmarkMode === 'accuracy' ? (
                <>
                  <Bar
                    dataKey="reliability"
                    name="Reliability"
                    fill="#1d4ed8"
                    radius={[3, 3, 0, 0]}
                    maxBarSize={16}
                    isAnimationActive={false}
                  />
                  <Bar
                    dataKey="passAt1"
                    name="Pass@1"
                    fill="#047857"
                    radius={[3, 3, 0, 0]}
                    maxBarSize={16}
                    isAnimationActive={false}
                  />
                  <Bar
                    dataKey="recoveryRate"
                    name="Fault Recovery"
                    fill="#4338ca"
                    radius={[3, 3, 0, 0]}
                    maxBarSize={16}
                    isAnimationActive={false}
                  />
                </>
              ) : (
                <>
                  <Bar
                    dataKey="avgLatencySec"
                    name="Avg Latency (s)"
                    fill="#1d4ed8"
                    radius={[3, 3, 0, 0]}
                    maxBarSize={20}
                    isAnimationActive={false}
                  />
                  <Bar
                    dataKey="retryRate"
                    name="Retry Rate (%)"
                    fill="#b45309"
                    radius={[3, 3, 0, 0]}
                    maxBarSize={20}
                    isAnimationActive={false}
                  />
                </>
              )}
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="benchmark-key" aria-hidden="true">
          {benchmarkMode === 'accuracy' ? (
            <>
              <span className="benchmark-key__item">
                <span className="series-swatch series-swatch--cobalt" />
                Reliability
              </span>
              <span className="benchmark-key__item">
                <span className="series-swatch series-swatch--emerald" />
                Pass@1
              </span>
              <span className="benchmark-key__item">
                <span className="series-swatch series-swatch--indigo" />
                Fault Recovery
              </span>
            </>
          ) : (
            <>
              <span className="benchmark-key__item">
                <span className="series-swatch series-swatch--cobalt" />
                Avg Latency (s)
              </span>
              <span className="benchmark-key__item">
                <span className="series-swatch series-swatch--amber" />
                Retry Rate (%)
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  )
})

export default AgentCharts
