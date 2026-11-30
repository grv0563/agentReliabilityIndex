import { memo, useMemo } from 'react'
import { DEFAULT_AGENTS, computeWeightedScore } from '../data/agents.js'

const PRESETS = [
  { label: 'Cost Focus', weight: 25 },
  { label: 'Balanced', weight: 65 },
  { label: 'Mission Critical', weight: 90 },
]

const ARC_RADIUS = 54
const ARC_CIRCUMFERENCE = Math.PI * ARC_RADIUS

const CalibrationDial = memo(function CalibrationDial({
  priorityWeight,
  onPriorityChange,
  onInspectIndex,
}) {
  const rankedTop = useMemo(
    () =>
      DEFAULT_AGENTS.map((agent) => ({
        ...agent,
        composite: computeWeightedScore(agent, priorityWeight),
      }))
        .sort((a, b) => b.composite - a.composite)
        .slice(0, 3),
    [priorityWeight],
  )

  const leader = rankedTop[0]
  const arcOffset = ARC_CIRCUMFERENCE * (1 - (leader.composite / 100))

  return (
    <aside className="calibration-panel" aria-label="Interactive reliability calibration instrument">
      <div className="calibration-panel__head">
        <span className="calibration-panel__eyebrow">Live Index Calibration</span>
        <span className="calibration-panel__ratio">
          {priorityWeight}% Rel / {100 - priorityWeight}% Cost
        </span>
      </div>

      {/* Minimalist Precision Semicircle Gauge */}
      <div className="calibration-gauge">
        <svg
          className="calibration-gauge__svg"
          viewBox="0 0 140 82"
          role="img"
          aria-label={`Top match ${leader.shortName} with composite score ${leader.composite}`}
        >
          <path
            d="M 16 70 A 54 54 0 0 1 124 70"
            className="calibration-gauge__track"
          />
          <path
            d="M 16 70 A 54 54 0 0 1 124 70"
            className="calibration-gauge__fill"
            strokeDasharray={ARC_CIRCUMFERENCE}
            strokeDashoffset={arcOffset}
          />
        </svg>
        <div className="calibration-gauge__readout">
          <span className="calibration-gauge__score">{leader.composite.toFixed(1)}</span>
          <span className="calibration-gauge__leader">{leader.shortName}</span>
        </div>
      </div>

      {/* Priority Slider & Quick Presets */}
      <div className="calibration-controls">
        <div className="calibration-presets" role="group" aria-label="Calibration presets">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              className={`calibration-preset${
                priorityWeight === preset.weight ? ' is-active' : ''
              }`}
              onClick={() => onPriorityChange(preset.weight)}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <label className="calibration-slider-wrap" htmlFor="ari-priority-slider">
          <span className="sr-only">Adjust reliability versus token cost weighting</span>
          <input
            id="ari-priority-slider"
            type="range"
            min="10"
            max="95"
            step="5"
            value={priorityWeight}
            onChange={(event) => onPriorityChange(Number(event.target.value))}
            className="calibration-slider"
          />
          <div className="calibration-slider__scale" aria-hidden="true">
            <span>Token Efficiency</span>
            <span>Peak Reliability</span>
          </div>
        </label>
      </div>

      {/* Ranked Top 3 Readout */}
      <ol className="calibration-list">
        {rankedTop.map((agent, idx) => (
          <li key={agent.id} className="calibration-list__item">
            <span className="calibration-list__rank">0{idx + 1}</span>
            <span className="calibration-list__name">{agent.shortName}</span>
            <span className="calibration-list__meta">
              {agent.reliability.toFixed(1)}% · ${agent.costPerMillion.toFixed(2)}
            </span>
            <span className="calibration-list__score">{agent.composite.toFixed(1)}</span>
          </li>
        ))}
      </ol>

      <button
        type="button"
        className="calibration-panel__link"
        onClick={onInspectIndex}
      >
        Apply calibration to full index →
      </button>
    </aside>
  )
})

export default CalibrationDial
