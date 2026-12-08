'use client'

import React from 'react'
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import type { ScoredUseCase } from '@/lib/scoring'
import { QUADRANT_THRESHOLD } from '@/lib/scoring'
import { quadrantHex } from '@/lib/quadrant'

interface Point extends ScoredUseCase {
  x: number
  y: number
  z: number
}

function jitter(value: number, seed: string): number {
  // Small deterministic jitter so co-located dots don't fully overlap.
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 1000
  return value + (h / 1000 - 0.5) * 0.18
}

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload || !payload.length) return null
  const p: Point = payload[0].payload
  return (
    <div className="panel max-w-[220px] p-3 text-xs">
      <div className="mb-1 font-semibold">{p.name}</div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 font-mono text-ink-muted">
        <span>Impact</span>
        <span className="text-right">{p.businessImpact}/5</span>
        <span>Feasibility</span>
        <span className="text-right">{p.feasibility}/5</span>
        <span>Risk</span>
        <span className="text-right">{p.risk}/5</span>
        <span>Strategic</span>
        <span className="text-right">{p.strategicAlignment}/5</span>
        <span>Weighted</span>
        <span className="text-right">{p.weightedScore.toFixed(2)}</span>
      </div>
      <div className="mt-1.5 flex items-center justify-between">
        <span style={{ color: quadrantHex(p.quadrant) }}>{p.quadrant}</span>
        <span className="font-mono text-ink-faint">Phase {p.recommendedPhase}</span>
      </div>
    </div>
  )
}

const cornerLabels = [
  { text: 'Strategic Bets', x: '12%', y: '8%' },
  { text: 'Quick Wins', x: '88%', y: '8%' },
  { text: 'Deprioritize', x: '12%', y: '92%' },
  { text: 'Fill-ins', x: '88%', y: '92%' },
]

export function QuadrantChart({ scored }: { scored: ScoredUseCase[] }) {
  const data: Point[] = scored.map((s) => ({
    ...s,
    x: jitter(s.feasibility, s.id + 'x'),
    y: jitter(s.businessImpact, s.id + 'y'),
    z: s.weightedScore,
  }))

  return (
    <div className="relative">
      {/* Quadrant corner labels */}
      <div className="pointer-events-none absolute inset-0 z-10">
        {cornerLabels.map((c) => (
          <span
            key={c.text}
            className="absolute -translate-x-1/2 -translate-y-1/2 font-mono text-[10px] uppercase tracking-widest text-ink-faint"
            style={{ left: c.x, top: c.y }}
          >
            {c.text}
          </span>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={440}>
        <ScatterChart margin={{ top: 24, right: 28, bottom: 36, left: 8 }}>
          <CartesianGrid stroke="#eef1f5" />
          <XAxis
            type="number"
            dataKey="x"
            name="Feasibility"
            domain={[0.5, 5.5]}
            ticks={[1, 2, 3, 4, 5]}
            tick={{ fontSize: 11, fontFamily: 'var(--font-mono)', fill: '#8a94a3' }}
            label={{
              value: 'Feasibility →',
              position: 'bottom',
              offset: 14,
              fontSize: 11,
              fill: '#5b6573',
            }}
          />
          <YAxis
            type="number"
            dataKey="y"
            name="Business Impact"
            domain={[0.5, 5.5]}
            ticks={[1, 2, 3, 4, 5]}
            tick={{ fontSize: 11, fontFamily: 'var(--font-mono)', fill: '#8a94a3' }}
            label={{
              value: 'Business Impact →',
              angle: -90,
              position: 'insideLeft',
              offset: 16,
              fontSize: 11,
              fill: '#5b6573',
            }}
          />
          <ZAxis type="number" dataKey="z" range={[80, 360]} name="Weighted" />
          <ReferenceLine
            x={QUADRANT_THRESHOLD}
            stroke="#c5ccd6"
            strokeDasharray="4 4"
          />
          <ReferenceLine
            y={QUADRANT_THRESHOLD}
            stroke="#c5ccd6"
            strokeDasharray="4 4"
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ strokeDasharray: '3 3', stroke: '#c5ccd6' }}
          />
          <Scatter data={data} fillOpacity={0.82}>
            {data.map((p) => (
              <Cell
                key={p.id}
                fill={quadrantHex(p.quadrant)}
                stroke="#ffffff"
                strokeWidth={1.5}
              />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  )
}
