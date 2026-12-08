'use client'

import React from 'react'
import { SCORING_DIMENSIONS, weightPct } from '@/data/scoring-criteria'
import type { DimensionKey, ScoringDimension } from '@/data/scoring-criteria'
import type { UserUseCase } from '@/lib/types'
import { isFullyScored, DIMENSION_KEYS } from '@/lib/types'
import { useStore } from '@/lib/store'
import { RegulatoryFlag } from './Badges'

function DimensionSlider({
  dim,
  value,
  hasDefault,
  onChange,
}: {
  dim: ScoringDimension
  value: number | null
  hasDefault: boolean
  onChange: (v: number) => void
}) {
  const level = (value ?? 3) as 1 | 2 | 3 | 4 | 5
  const scored = typeof value === 'number'
  return (
    <div
      className={`rounded-lg border p-4 ${
        scored
          ? 'border-surface-line bg-surface-inset'
          : 'border-cobalt/40 bg-cobalt-soft'
      }`}
    >
      <div className="flex items-baseline justify-between">
        <label className="text-sm font-medium">
          {dim.name}
          <span className="ml-2 font-mono text-[11px] text-ink-faint">
            {weightPct(dim.weight)}
            {dim.invertedRisk ? ' · 5 = lowest risk' : ''}
          </span>
        </label>
        <span
          className={`font-mono tabular-nums ${
            scored ? 'text-lg text-cobalt' : 'text-[11px] uppercase tracking-wide text-cobalt-hover'
          }`}
        >
          {scored ? value : 'Set score'}
        </span>
      </div>
      <input
        type="range"
        min={1}
        max={5}
        step={1}
        value={value ?? 3}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 w-full"
        aria-label={dim.name}
      />
      <div className="mt-1 flex justify-between font-mono text-[10px] text-ink-faint">
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>
      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
        {scored
          ? dim.guidance[level]
          : hasDefault
            ? 'Drag to score, or use “Suggest scores”.'
            : 'Set this based on your strategy — there’s no suggested default.'}
      </p>
    </div>
  )
}

export function ScoringPanel({
  item,
}: {
  item: UserUseCase | null
}) {
  const { dispatch } = useStore()

  if (!item) {
    return (
      <div className="panel flex h-full flex-col items-center justify-center p-10 text-center">
        <p className="text-sm text-ink-muted">
          Select a use case from the list to score it, or browse the library to
          add one.
        </p>
      </div>
    )
  }

  const riskValue = item.scores.risk
  const highRisk = typeof riskValue === 'number' && riskValue <= 2
  const itemUnscored = DIMENSION_KEYS.filter(
    (k) => typeof item.scores[k] !== 'number',
  ).length

  return (
    <div className="panel flex h-full flex-col">
      {/* Header */}
      <div className="border-b border-surface-line p-5">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-base font-semibold">{item.name}</h2>
          <RegulatoryFlag note={item.regulatoryNote} />
        </div>
        <p className="mt-1 text-sm text-ink-muted">{item.description}</p>
        {item.proofPoints && (
          <p className="mt-2 text-xs italic text-ink-faint">
            {item.proofPoints}
          </p>
        )}
      </div>

      {/* Scrollable scoring body */}
      <div className="flex-1 space-y-3 overflow-y-auto p-5">
        {highRisk && (
          <div className="flex items-start gap-2 rounded-lg border border-[#ecd9ad] bg-[#faf1dd] p-3 text-xs text-[#8a5f0e]">
            <span className="mt-0.5">
              <RegulatoryFlag note="high risk" compact />
            </span>
            <span>
              <strong>High regulatory sensitivity.</strong> Review with
              compliance before prioritizing.
            </span>
          </div>
        )}
        {SCORING_DIMENSIONS.map((dim) => (
          <DimensionSlider
            key={dim.key}
            dim={dim}
            value={item.scores[dim.key as DimensionKey]}
            hasDefault={
              typeof item.defaultScores?.[dim.key as DimensionKey] === 'number'
            }
            onChange={(v) =>
              dispatch({
                type: 'SET_SCORE',
                uid: item.uid,
                dimension: dim.key,
                value: v,
              })
            }
          />
        ))}
      </div>

      {/* Footer actions */}
      <div className="flex items-center justify-between gap-2 border-t border-surface-line p-4">
        <div className="flex gap-2">
          {item.defaultScores && (
            <button
              className="btn-secondary"
              onClick={() =>
                dispatch({
                  type: 'SET_SCORES',
                  uid: item.uid,
                  scores: item.defaultScores!,
                })
              }
            >
              Suggest scores
            </button>
          )}
          <button
            className="btn-ghost"
            onClick={() => dispatch({ type: 'RESET_SCORES', uid: item.uid })}
          >
            Reset scores
          </button>
        </div>
        <span
          className={`font-mono text-[11px] ${
            isFullyScored(item) ? 'text-ink-faint' : 'text-cobalt-hover'
          }`}
        >
          {isFullyScored(item)
            ? 'Scored ✓'
            : `${itemUnscored} dimension${itemUnscored === 1 ? '' : 's'} left to score`}
        </span>
      </div>
    </div>
  )
}
