import React from 'react'
import { DIMENSION_BY_KEY } from '@/data/scoring-criteria'
import type { DimensionKey } from '@/data/scoring-criteria'
import type { UseCaseScores } from '@/lib/types'

const DIM_ORDER: DimensionKey[] = [
  'businessImpact',
  'feasibility',
  'risk',
  'strategicAlignment',
]

const DIM_COLOR: Record<DimensionKey, string> = {
  businessImpact: '#2348ff',
  feasibility: '#1f9d6b',
  risk: '#c98a1a',
  strategicAlignment: '#7b8595',
}

/** Tiny status dots — one per dimension, dim when unscored. */
export function ScoreDots({ scores }: { scores: UseCaseScores }) {
  return (
    <div className="flex items-center gap-1" aria-label="scoring status">
      {DIM_ORDER.map((k) => {
        const v = scores[k]
        const scored = typeof v === 'number'
        return (
          <span
            key={k}
            title={`${DIMENSION_BY_KEY[k].name}: ${scored ? v : 'unscored'}`}
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor: scored ? DIM_COLOR[k] : 'transparent',
              border: scored ? 'none' : '1px solid #c5ccd6',
            }}
          />
        )
      })}
    </div>
  )
}

/** Four small bars representing the dimension scores (1-5). */
export function ScoreBars({
  scores,
  height = 28,
}: {
  scores: { [K in DimensionKey]: number }
  height?: number
}) {
  return (
    <div className="flex items-end gap-1" style={{ height }}>
      {DIM_ORDER.map((k) => {
        const v = scores[k]
        const pct = (v / 5) * 100
        return (
          <div
            key={k}
            className="relative w-2 rounded-sm bg-surface-line"
            style={{ height }}
            title={`${DIMENSION_BY_KEY[k].name}: ${v}/5`}
          >
            <div
              className="absolute bottom-0 left-0 right-0 rounded-sm"
              style={{ height: `${pct}%`, backgroundColor: DIM_COLOR[k] }}
            />
          </div>
        )
      })}
    </div>
  )
}

export { DIM_COLOR, DIM_ORDER }
