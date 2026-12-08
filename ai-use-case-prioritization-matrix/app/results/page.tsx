'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { QuadrantChart } from '@/components/QuadrantChart'
import { RankedList } from '@/components/RankedList'
import { RoadmapView } from '@/components/RoadmapView'
import {
  Recommendations,
  type RecommendationData,
} from '@/components/Recommendations'
import { ExportBar } from '@/components/ExportBar'
import { useStore } from '@/lib/store'
import { buildScored } from '@/lib/results'
import { readyForResults } from '@/lib/types'

const TABS = [
  { id: 'quadrant', label: 'Quadrant' },
  { id: 'ranked', label: 'Ranked list' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'rationale', label: 'Recommendations' },
] as const

type TabId = (typeof TABS)[number]['id']

export default function ResultsPage() {
  const { state } = useStore()
  const [tab, setTab] = useState<TabId>('quadrant')
  const [rec, setRec] = useState<RecommendationData | null>(null)

  const scored = useMemo(() => buildScored(state.list), [state.list])
  const ready = readyForResults(state.list)
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  if (!state.hydrated) {
    return (
      <div className="min-h-screen">
        <SiteHeader active="results" />
        <div className="p-10 text-center text-sm text-ink-faint">Loading…</div>
      </div>
    )
  }

  if (!ready) {
    return (
      <div className="min-h-screen">
        <SiteHeader active="results" />
        <div className="mx-auto max-w-md px-4 py-24 text-center">
          <h1 className="text-lg font-semibold">Not enough scored use cases</h1>
          <p className="mt-2 text-sm text-ink-muted">
            Add and fully score at least two use cases to generate your
            prioritization results.
          </p>
          <Link href="/matrix" className="btn-primary mt-6">
            Go to the matrix
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <SiteHeader active="results" />

      <main className="mx-auto max-w-7xl px-4 py-6 md:px-6">
        {/* Title + export */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="label-mono">Decision artifact · {today}</span>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">
              AI Use Case Prioritization
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              {scored.length} use cases scored and ranked across four weighted
              dimensions.
            </p>
          </div>
          <ExportBar scored={scored} pdfTargetId="pdf-root" />
        </div>

        {/* Tabs */}
        <div className="mt-6 flex gap-1 border-b border-surface-line">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium transition-colors ${
                tab === t.id
                  ? 'border-cobalt text-cobalt'
                  : 'border-transparent text-ink-muted hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-6">
          {tab === 'quadrant' && (
            <div className="panel p-5">
              <h2 className="mb-3 text-sm font-semibold">
                Impact vs. Feasibility
              </h2>
              {/* Desktop chart */}
              <div className="hidden md:block">
                <QuadrantChart scored={scored} />
              </div>
              {/* Mobile fallback: simplified ranked view */}
              <div className="md:hidden">
                <p className="mb-3 text-xs text-ink-faint">
                  Simplified ranked view (chart available on larger screens).
                </p>
                <RankedList scored={scored} />
              </div>
            </div>
          )}

          {tab === 'ranked' && <RankedList scored={scored} />}

          {tab === 'roadmap' && <RoadmapView scored={scored} />}

          {tab === 'rationale' && (
            <Recommendations scored={scored} onData={setRec} />
          )}
        </div>

        {/* Hidden, print-optimized layout for PDF export */}
        <PdfDocument scored={scored} rec={rec} date={today} />
      </main>
    </div>
  )
}

/* The PDF target renders a clean, linear version of everything.
   Kept off-screen but in the DOM so html2pdf can rasterize it. */
function PdfDocument({
  scored,
  rec,
  date,
}: {
  scored: ReturnType<typeof buildScored>
  rec: RecommendationData | null
  date: string
}) {
  return (
    <div className="absolute -left-[9999px] top-0" aria-hidden>
      <div
        id="pdf-root"
        style={{
          width: '780px',
          padding: '32px',
          background: '#ffffff',
          color: '#0c0e12',
          fontFamily: 'Hanken Grotesk, sans-serif',
        }}
      >
        <div style={{ borderBottom: '2px solid #2348ff', paddingBottom: '12px' }}>
          <div
            style={{
              fontSize: '11px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: '#8a94a3',
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            Decision Artifact · {date}
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: 600, margin: '6px 0 0' }}>
            AI Use Case Prioritization
          </h1>
        </div>

        {rec && (
          <div style={{ marginTop: '20px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: 600 }}>
              Overall Assessment
            </h2>
            <p style={{ fontSize: '12px', lineHeight: 1.6, color: '#333' }}>
              {rec.overallAssessment}
            </p>
          </div>
        )}

        <div style={{ marginTop: '20px' }}>
          <h2 style={{ fontSize: '13px', fontWeight: 600 }}>Ranked Use Cases</h2>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '11px',
              marginTop: '8px',
            }}
          >
            <thead>
              <tr style={{ textAlign: 'left', color: '#5b6573' }}>
                <th style={thStyle}>#</th>
                <th style={thStyle}>Use Case</th>
                <th style={thStyle}>Impact</th>
                <th style={thStyle}>Feas.</th>
                <th style={thStyle}>Risk</th>
                <th style={thStyle}>Strat.</th>
                <th style={thStyle}>Score</th>
                <th style={thStyle}>Quadrant</th>
                <th style={thStyle}>Phase</th>
              </tr>
            </thead>
            <tbody>
              {scored.map((s, i) => (
                <tr key={s.id} style={{ borderTop: '1px solid #dde2e9' }}>
                  <td style={tdStyle}>{i + 1}</td>
                  <td style={tdStyle}>{s.name}</td>
                  <td style={tdStyle}>{s.businessImpact}</td>
                  <td style={tdStyle}>{s.feasibility}</td>
                  <td style={tdStyle}>{s.risk}</td>
                  <td style={tdStyle}>{s.strategicAlignment}</td>
                  <td style={tdStyle}>{s.weightedScore.toFixed(1)}</td>
                  <td style={tdStyle}>{s.quadrant}</td>
                  <td style={tdStyle}>{s.recommendedPhase}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {rec && (
          <div style={{ marginTop: '20px' }}>
            <h2 style={{ fontSize: '13px', fontWeight: 600 }}>
              Top 3 Priority Rationale
            </h2>
            {rec.topThreeRationale.map((r, i) => (
              <div key={i} style={{ marginTop: '8px' }}>
                <div style={{ fontSize: '12px', fontWeight: 600 }}>
                  {i + 1}. {r.name}
                </div>
                <p style={{ fontSize: '11px', lineHeight: 1.6, color: '#333' }}>
                  {r.rationale}
                </p>
              </div>
            ))}
            <div style={{ marginTop: '12px' }}>
              <h2 style={{ fontSize: '13px', fontWeight: 600, color: '#8a5f0e' }}>
                Risk Flag — {rec.riskFlag.name}
              </h2>
              <p style={{ fontSize: '11px', lineHeight: 1.6, color: '#333' }}>
                {rec.riskFlag.rationale}
              </p>
            </div>
          </div>
        )}

        <div style={{ marginTop: '24px' }}>
          <h2 style={{ fontSize: '13px', fontWeight: 600 }}>Phased Roadmap</h2>
          {[1, 2, 3].map((p) => {
            const items = scored.filter((s) => s.recommendedPhase === p)
            return (
              <div key={p} style={{ marginTop: '6px', fontSize: '11px' }}>
                <strong>Phase {p}:</strong>{' '}
                {items.map((s) => s.name).join(', ') || '—'}
              </div>
            )
          })}
        </div>

        <div
          style={{
            marginTop: '28px',
            paddingTop: '10px',
            borderTop: '1px solid #dde2e9',
            fontSize: '10px',
            color: '#8a94a3',
            fontFamily: 'JetBrains Mono, monospace',
          }}
        >
          Generated with the AI Use Case Prioritization Matrix tool.
        </div>
      </div>
    </div>
  )
}

const thStyle: React.CSSProperties = {
  padding: '4px 6px',
  fontWeight: 600,
  fontFamily: 'JetBrains Mono, monospace',
}
const tdStyle: React.CSSProperties = { padding: '4px 6px' }
