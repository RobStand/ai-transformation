'use client'

import React from 'react'
import type { UseCase } from '@/data/use-cases'
import type { UserUseCase } from '@/lib/types'
import { INDUSTRY_LABELS } from '@/data/industries'
import { ScoreDots } from './ScoreViz'
import { RegulatoryFlag } from './Badges'

function industryTag(ids: string[]): string {
  if (ids.length === 0) return 'Custom'
  return INDUSTRY_LABELS[ids[0]] ?? ids[0]
}

/** Library variant — used inside the library modal grid. */
export function LibraryUseCaseCard({
  useCase,
  added,
  onAdd,
}: {
  useCase: UseCase
  added: boolean
  onAdd: () => void
}) {
  return (
    <div className="panel flex flex-col gap-3 p-4">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold leading-snug">{useCase.name}</h3>
        <RegulatoryFlag note={useCase.regulatoryNote} compact />
      </div>
      <div className="flex flex-wrap gap-1.5">
        {useCase.industry.map((i) => (
          <span key={i} className="tag">
            {INDUSTRY_LABELS[i] ?? i}
          </span>
        ))}
        <span className="tag">{useCase.aiType}</span>
        <span className="tag">{useCase.typicalTimeline}</span>
      </div>
      <p className="text-sm text-ink-muted">{useCase.description}</p>
      <p className="text-xs italic text-ink-faint">{useCase.proofPoints}</p>
      <div className="mt-auto pt-1">
        <button
          className={added ? 'btn-secondary w-full' : 'btn-primary w-full'}
          onClick={onAdd}
          disabled={added}
        >
          {added ? 'Added' : '+ Add to my list'}
        </button>
      </div>
    </div>
  )
}

/** List variant — used in the left panel of the matrix page. */
export function ListUseCaseCard({
  item,
  selected,
  onSelect,
  onRemove,
}: {
  item: UserUseCase
  selected: boolean
  onSelect: () => void
  onRemove: () => void
}) {
  return (
    <button
      onClick={onSelect}
      className={`w-full rounded-lg border px-3 py-2.5 text-left transition-colors ${
        selected
          ? 'border-cobalt bg-cobalt-soft'
          : 'border-surface-line bg-surface-panel hover:bg-surface-inset'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-sm font-medium">{item.name}</span>
            <RegulatoryFlag note={item.regulatoryNote} compact />
          </div>
          <div className="mt-0.5 flex items-center gap-2">
            <span className="text-[11px] text-ink-faint">
              {industryTag(item.industry)}
            </span>
            <ScoreDots scores={item.scores} />
          </div>
        </div>
        <span
          role="button"
          tabIndex={0}
          onClick={(e) => {
            e.stopPropagation()
            onRemove()
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.stopPropagation()
              onRemove()
            }
          }}
          className="shrink-0 rounded p-1 text-ink-faint hover:bg-surface-base hover:text-warn"
          aria-label={`Remove ${item.name}`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </span>
      </div>
    </button>
  )
}
