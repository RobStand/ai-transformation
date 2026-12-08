'use client'

import React, { useState } from 'react'
import type { ScoredUseCase } from '@/lib/scoring'

export interface RecommendationData {
  overallAssessment: string
  topThreeRationale: { name: string; rationale: string }[]
  riskFlag: { name: string; rationale: string }
}

function tryParse(text: string): RecommendationData | null {
  // Strip markdown fences if the model added them.
  const cleaned = text
    .replace(/^```(?:json)?/i, '')
    .replace(/```$/i, '')
    .trim()
  try {
    const obj = JSON.parse(cleaned)
    if (obj && typeof obj.overallAssessment === 'string') {
      return obj as RecommendationData
    }
  } catch {
    /* not complete yet */
  }
  return null
}

export function Recommendations({
  scored,
  onData,
}: {
  scored: ScoredUseCase[]
  onData?: (d: RecommendationData) => void
}) {
  const [status, setStatus] = useState<
    'idle' | 'streaming' | 'done' | 'error'
  >('idle')
  const [raw, setRaw] = useState('')
  const [data, setData] = useState<RecommendationData | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function generate() {
    setStatus('streaming')
    setRaw('')
    setData(null)
    setError(null)
    try {
      const res = await fetch('/api/prioritize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          useCases: scored.map((s, i) => ({
            rank: i + 1,
            name: s.name,
            businessImpact: s.businessImpact,
            feasibility: s.feasibility,
            risk: s.risk,
            strategicAlignment: s.strategicAlignment,
            weightedScore: Number(s.weightedScore.toFixed(2)),
            quadrant: s.quadrant,
            recommendedPhase: s.recommendedPhase,
            proofPoints: s.proofPoints,
            regulatoryNote: s.regulatoryNote,
          })),
        }),
      })

      if (!res.ok || !res.body) {
        const msg = await res.text().catch(() => '')
        throw new Error(msg || `Request failed (${res.status})`)
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let acc = ''
      // eslint-disable-next-line no-constant-condition
      while (true) {
        const { value, done } = await reader.read()
        if (done) break
        acc += decoder.decode(value, { stream: true })
        setRaw(acc)
      }
      const parsed = tryParse(acc)
      if (parsed) {
        setData(parsed)
        onData?.(parsed)
        setStatus('done')
      } else {
        // Fall back to showing raw text if JSON didn't parse.
        setStatus('done')
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong.')
      setStatus('error')
    }
  }

  if (status === 'idle') {
    return (
      <div className="panel p-6 text-center">
        <p className="text-sm text-ink-muted">
          Generate a senior-advisor narrative: overall assessment, top-3
          rationale, and the key risk flag — specific to your scores.
        </p>
        <button className="btn-primary mt-4" onClick={generate}>
          Generate recommendations
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {status === 'streaming' && !data && (
        <div className="panel p-5">
          <div className="mb-2 flex items-center gap-2 text-xs text-ink-faint">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cobalt" />
            Generating…
          </div>
          <pre className="whitespace-pre-wrap break-words font-mono text-xs text-ink-muted">
            {raw}
          </pre>
        </div>
      )}

      {status === 'error' && (
        <div className="panel border-l-2 border-l-danger p-5">
          <p className="text-sm text-danger">{error}</p>
          <button className="btn-secondary mt-3" onClick={generate}>
            Retry
          </button>
        </div>
      )}

      {data && (
        <>
          <div className="panel p-6">
            <h3 className="label-mono mb-2">Overall assessment</h3>
            <p className="text-sm leading-relaxed text-ink">
              {data.overallAssessment}
            </p>
          </div>

          <div className="panel p-6">
            <h3 className="label-mono mb-3">Top 3 priority rationale</h3>
            <ol className="space-y-4">
              {data.topThreeRationale.map((r, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-0.5 font-mono text-sm tabular-nums text-cobalt">
                    {i + 1}
                  </span>
                  <div>
                    <div className="text-sm font-semibold">{r.name}</div>
                    <p className="mt-0.5 text-sm leading-relaxed text-ink-muted">
                      {r.rationale}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="panel border-[#ecd9ad] bg-[#fdf8ee] p-6">
            <h3 className="label-mono mb-2 text-[#8a5f0e]">Risk flag</h3>
            <div className="text-sm font-semibold text-[#8a5f0e]">
              {data.riskFlag.name}
            </div>
            <p className="mt-0.5 text-sm leading-relaxed text-[#7a5a1c]">
              {data.riskFlag.rationale}
            </p>
          </div>
        </>
      )}

      {status === 'done' && !data && (
        <div className="panel p-5">
          <p className="mb-2 text-sm text-ink-muted">
            Generated narrative (could not parse as structured data):
          </p>
          <pre className="whitespace-pre-wrap break-words font-mono text-xs text-ink-muted">
            {raw}
          </pre>
        </div>
      )}
    </div>
  )
}
