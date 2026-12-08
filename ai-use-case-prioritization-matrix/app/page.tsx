import React from 'react'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { USE_CASES } from '@/data/use-cases'
import { SCORING_DIMENSIONS, weightPct } from '@/data/scoring-criteria'

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Hero */}
        <section className="grid gap-10 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col justify-center">
            <span className="label-mono">AI Transformation · Decision Tool</span>
            <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Where do we actually start with AI?
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-muted">
              Evaluate, score, and sequence your AI use cases across business
              impact, feasibility, risk, and strategic alignment. Get a ranked
              prioritization matrix, a phased roadmap, and an advisor-grade
              rationale — the analysis a Big 4 team would take three weeks to
              produce.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/matrix" className="btn-primary">
                Start prioritizing
              </Link>
              <Link href="/matrix" className="btn-secondary">
                Browse {USE_CASES.length} example use cases
              </Link>
            </div>
          </div>

          {/* Quadrant preview */}
          <div className="panel flex flex-col p-6">
            <div className="label-mono mb-4">The 2×2 you will produce</div>
            <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-2 font-mono text-xs">
              <Quad color="#2348ff" name="Strategic Bets" desc="High impact · build capability" />
              <Quad color="#1f9d6b" name="Quick Wins" desc="High impact · high feasibility" />
              <Quad color="#7b8595" name="Deprioritize" desc="Low impact · low feasibility" />
              <Quad color="#c98a1a" name="Fill-ins" desc="Low impact · easy" />
            </div>
            <div className="mt-3 flex justify-between font-mono text-[10px] text-ink-faint">
              <span>← Feasibility →</span>
              <span>↑ Business Impact</span>
            </div>
          </div>
        </section>

        {/* Scoring dimensions */}
        <section className="border-t border-surface-line py-14">
          <h2 className="text-lg font-semibold">Four weighted dimensions</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Every use case is scored 1–5 on each, with transparent weighting.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SCORING_DIMENSIONS.map((d) => (
              <div key={d.key} className="panel p-5">
                <div className="font-mono text-2xl font-semibold text-cobalt">
                  {weightPct(d.weight)}
                </div>
                <div className="mt-1 text-sm font-medium">{d.name}</div>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {d.question}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section className="border-t border-surface-line py-14">
          <h2 className="text-lg font-semibold">How it works</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <Step n={1} title="Add use cases">
              Pull from a library of {USE_CASES.length}+ real-world cases across
              six industries, or add your own.
            </Step>
            <Step n={2} title="Score them">
              Rate each on impact, feasibility, risk, and strategic alignment.
              Defaults are pre-filled and fully editable.
            </Step>
            <Step n={3} title="Get your roadmap">
              See the quadrant chart, ranked list, phased roadmap, and a
              Claude-generated rationale you can export to PDF.
            </Step>
          </div>
        </section>

        <footer className="border-t border-surface-line py-8 text-center font-mono text-[11px] text-ink-faint">
          AI Use Case Prioritization Matrix · a structured method for sequencing
          AI investment
        </footer>
      </main>
    </div>
  )
}

function Quad({
  color,
  name,
  desc,
}: {
  color: string
  name: string
  desc: string
}) {
  return (
    <div
      className="flex flex-col justify-center rounded-lg border p-3"
      style={{ borderColor: color, backgroundColor: `${color}10` }}
    >
      <span className="flex items-center gap-1.5 font-semibold" style={{ color }}>
        <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
        {name}
      </span>
      <span className="mt-0.5 text-[10px] text-ink-faint">{desc}</span>
    </div>
  )
}

function Step({
  n,
  title,
  children,
}: {
  n: number
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="panel p-5">
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-cobalt font-mono text-xs font-bold text-white">
        {n}
      </div>
      <h3 className="mt-3 text-sm font-semibold">{title}</h3>
      <p className="mt-1 text-xs leading-relaxed text-ink-muted">{children}</p>
    </div>
  )
}
