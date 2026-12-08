import React from 'react'
import type { QuadrantLabel } from '@/lib/scoring'
import { QUADRANTS, PHASE_META } from '@/lib/quadrant'

const QUAD_CLASSES: Record<QuadrantLabel, string> = {
  'Quick Wins': 'bg-[#e7f6ef] text-[#136544] border-[#bfe6d4]',
  'Strategic Bets': 'bg-cobalt-soft text-cobalt-hover border-[#c7d2ff]',
  'Fill-ins': 'bg-[#faf1dd] text-[#8a5f0e] border-[#ecd9ad]',
  Deprioritize: 'bg-surface-inset text-ink-muted border-surface-line',
}

export function QuadrantBadge({ label }: { label: QuadrantLabel }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${QUAD_CLASSES[label]}`}
    >
      <span
        className="mr-1.5 h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: QUADRANTS[label].hex }}
      />
      {label}
    </span>
  )
}

export function PhaseBadge({ phase }: { phase: 1 | 2 | 3 }) {
  const meta = PHASE_META[phase]
  const colorMap: Record<string, string> = {
    quick: 'bg-[#e7f6ef] text-[#136544] border-[#bfe6d4]',
    strategic: 'bg-cobalt-soft text-cobalt-hover border-[#c7d2ff]',
    fill: 'bg-[#faf1dd] text-[#8a5f0e] border-[#ecd9ad]',
    deprioritize: 'bg-surface-inset text-ink-muted border-surface-line',
  }
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-mono font-medium ${colorMap[meta.colorKey]}`}
    >
      Phase {phase}
    </span>
  )
}

export function RegulatoryFlag({
  note,
  compact = false,
}: {
  note?: string
  compact?: boolean
}) {
  if (!note) return null
  return (
    <span
      title={note}
      className="inline-flex items-center gap-1 text-warn"
      aria-label="Regulatory note"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
      {!compact && (
        <span className="text-[11px] font-medium">Regulatory</span>
      )}
    </span>
  )
}
