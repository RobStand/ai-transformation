'use client'

import React from 'react'
import type { ScoredUseCase } from '@/lib/scoring'
import { PHASE_META, QUADRANTS } from '@/lib/quadrant'
import { groupByPhase } from '@/lib/results'

const LANE_BORDER: Record<string, string> = {
  quick: '#1f9d6b',
  strategic: '#2348ff',
  fill: '#c98a1a',
  deprioritize: '#7b8595',
}

function PhaseLane({
  phase,
  items,
}: {
  phase: 1 | 2 | 3
  items: ScoredUseCase[]
}) {
  const meta = PHASE_META[phase]
  const accent = LANE_BORDER[meta.colorKey]
  return (
    <div
      className="panel flex flex-col p-5"
      style={{ borderTop: `3px solid ${accent}` }}
    >
      <div className="flex items-baseline justify-between">
        <h3 className="text-sm font-semibold">
          Phase {phase}: {meta.title}
        </h3>
        <span className="font-mono text-[11px] text-ink-faint">
          {meta.window}
        </span>
      </div>
      <p className="mt-1 text-xs leading-relaxed text-ink-muted">{meta.blurb}</p>

      <div className="mt-4 space-y-2">
        {items.length === 0 ? (
          <p className="text-xs italic text-ink-faint">No use cases in this phase.</p>
        ) : (
          items.map((s) => {
            const deprioritized = s.quadrant === 'Deprioritize'
            return (
              <div
                key={s.id}
                className="rounded-lg border border-surface-line bg-surface-inset p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-medium">{s.name}</span>
                  <span
                    className="shrink-0 font-mono text-xs tabular-nums"
                    style={{ color: QUADRANTS[s.quadrant].hex }}
                  >
                    {s.weightedScore.toFixed(1)}
                  </span>
                </div>
                {deprioritized && (
                  <p className="mt-1 text-[11px] italic text-ink-faint">
                    Revisit when strategic priorities or feasibility changes.
                  </p>
                )}
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export function RoadmapView({ scored }: { scored: ScoredUseCase[] }) {
  const groups = groupByPhase(scored)
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <PhaseLane phase={1} items={groups[1]} />
      <PhaseLane phase={2} items={groups[2]} />
      <PhaseLane phase={3} items={groups[3]} />
    </div>
  )
}
