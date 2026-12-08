'use client'

import React from 'react'
import type { ScoredUseCase } from '@/lib/scoring'
import { INDUSTRY_LABELS } from '@/data/industries'
import { ScoreBars } from './ScoreViz'
import { QuadrantBadge, PhaseBadge, RegulatoryFlag } from './Badges'

function industryLabel(ids: string[]): string {
  if (!ids || ids.length === 0) return 'Custom'
  return INDUSTRY_LABELS[ids[0]] ?? ids[0]
}

export function RankedList({ scored }: { scored: ScoredUseCase[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-surface-line">
      {scored.map((s, i) => (
        <div
          key={s.id}
          className={`flex items-center gap-4 px-4 py-3 ${
            i % 2 === 0 ? 'bg-surface-panel' : 'bg-surface-inset'
          }`}
        >
          <div className="w-8 shrink-0 text-center font-mono text-lg tabular-nums text-ink-faint">
            {i + 1}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="truncate text-sm font-medium">{s.name}</span>
              <RegulatoryFlag note={s.regulatoryNote} compact />
            </div>
            <div className="mt-0.5 text-[11px] text-ink-faint">
              {industryLabel(s.industry)}
            </div>
          </div>

          <div className="hidden sm:block">
            <ScoreBars
              scores={{
                businessImpact: s.businessImpact,
                feasibility: s.feasibility,
                risk: s.risk,
                strategicAlignment: s.strategicAlignment,
              }}
            />
          </div>

          <div className="hidden w-28 md:block">
            <QuadrantBadge label={s.quadrant} />
          </div>

          <div className="w-16 shrink-0">
            <PhaseBadge phase={s.recommendedPhase} />
          </div>

          <div className="w-16 shrink-0 text-right">
            <div className="font-mono text-base tabular-nums">
              {s.weightedScore.toFixed(1)}
            </div>
            <div className="font-mono text-[10px] text-ink-faint">/ 5.0</div>
          </div>
        </div>
      ))}
    </div>
  )
}
