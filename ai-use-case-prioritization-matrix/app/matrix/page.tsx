'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { UseCaseLibrary } from '@/components/UseCaseLibrary'
import { AddCustomForm } from '@/components/AddCustomForm'
import { ListUseCaseCard } from '@/components/UseCaseCard'
import { ScoringPanel } from '@/components/ScoringPanel'
import { useStore, resetEverything } from '@/lib/store'
import { scoredCount, readyForResults } from '@/lib/types'
import { buildShareUrl } from '@/lib/storage'

export default function MatrixPage() {
  const { state, dispatch } = useStore()
  const [libraryOpen, setLibraryOpen] = useState(false)
  const [customOpen, setCustomOpen] = useState(false)
  const [shareMsg, setShareMsg] = useState<string | null>(null)

  const selected = useMemo(
    () => state.list.find((x) => x.uid === state.selectedUid) ?? null,
    [state.list, state.selectedUid],
  )

  const total = state.list.length
  const scored = scoredCount(state.list)
  const ready = readyForResults(state.list)
  const needMore = Math.max(0, 2 - scored)
  const readinessHint = ready
    ? null
    : total < 2
      ? 'Add at least 2 use cases to compare.'
      : `Fully score ${needMore} more use case${needMore === 1 ? '' : 's'} to continue — every slider, including Strategic Alignment.`

  async function share() {
    const url = buildShareUrl(state.list)
    try {
      await navigator.clipboard.writeText(url)
      setShareMsg('Share link copied to clipboard')
    } catch {
      setShareMsg(url)
    }
    setTimeout(() => setShareMsg(null), 3000)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader active="matrix" />

      {/* Summary bar */}
      <div className="border-b border-surface-line bg-surface-panel">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 md:px-6">
          <div className="flex items-center gap-4 font-mono text-xs text-ink-muted">
            <Stat label="added" value={total} />
            <Stat label="scored" value={scored} />
            <Stat label="ready" value={ready ? 'yes' : 'no'} />
          </div>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <button className="btn-ghost" onClick={share}>
              Share / Resume
            </button>
            {total > 0 && (
              <button
                className="btn-ghost"
                onClick={() => {
                  if (confirm('Clear all use cases and scores?'))
                    resetEverything(dispatch)
                }}
              >
                Clear all
              </button>
            )}
            <Link
              href="/results"
              aria-disabled={!ready}
              title={
                readinessHint ?? 'See your prioritization results'
              }
              className={`btn-primary ${ready ? '' : 'pointer-events-none opacity-50'}`}
            >
              See prioritization results →
            </Link>
          </div>
        </div>
        {shareMsg && (
          <div className="mx-auto max-w-7xl px-4 pb-2 font-mono text-[11px] text-cobalt md:px-6">
            {shareMsg}
          </div>
        )}
        {readinessHint && (
          <div className="mx-auto max-w-7xl px-4 pb-2 text-[11px] text-ink-muted md:px-6">
            {readinessHint}
          </div>
        )}
      </div>

      {/* Two-panel body */}
      <main className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-4 px-4 py-4 md:px-6 lg:grid-cols-[minmax(320px,380px)_1fr]">
        {/* Left: list */}
        <section className="panel flex max-h-[calc(100vh-160px)] flex-col">
          <div className="border-b border-surface-line p-3">
            <button
              className="btn-secondary w-full"
              onClick={() => setLibraryOpen(true)}
            >
              Browse use case library
            </button>
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto p-3">
            {state.list.length === 0 ? (
              state.hydrated ? (
                <div className="px-3 py-10 text-center">
                  <p className="text-sm font-medium text-ink">No use cases yet</p>
                  <p className="mx-auto mt-1 max-w-[32ch] text-xs leading-relaxed text-ink-muted">
                    Start from 42 real-world examples across six industries, or
                    add your own.
                  </p>
                  <button
                    className="btn-primary mt-4"
                    onClick={() => setLibraryOpen(true)}
                  >
                    Browse use case library
                  </button>
                  <button
                    className="btn-ghost mt-2 w-full"
                    onClick={() => setCustomOpen(true)}
                  >
                    + Add custom use case
                  </button>
                </div>
              ) : (
                <div className="px-2 py-10 text-center text-sm text-ink-faint">
                  Loading…
                </div>
              )
            ) : (
              state.list.map((item) => (
                <ListUseCaseCard
                  key={item.uid}
                  item={item}
                  selected={item.uid === state.selectedUid}
                  onSelect={() =>
                    dispatch({ type: 'SELECT', uid: item.uid })
                  }
                  onRemove={() => dispatch({ type: 'REMOVE', uid: item.uid })}
                />
              ))
            )}
          </div>

          <div className="border-t border-surface-line p-3">
            <button
              className="btn-ghost w-full"
              onClick={() => setCustomOpen(true)}
            >
              + Add custom use case
            </button>
          </div>
        </section>

        {/* Right: scoring */}
        <section className="min-h-[calc(100vh-160px)]">
          <ScoringPanel item={selected} />
        </section>
      </main>

      {libraryOpen && <UseCaseLibrary onClose={() => setLibraryOpen(false)} />}
      {customOpen && <AddCustomForm onClose={() => setCustomOpen(false)} />}
    </div>
  )
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <span className="flex items-baseline gap-1.5">
      <span className="text-base font-semibold text-ink">{value}</span>
      <span className="uppercase tracking-widest text-ink-faint">{label}</span>
    </span>
  )
}
