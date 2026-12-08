'use client'

import React, { useMemo, useState } from 'react'
import { USE_CASES } from '@/data/use-cases'
import { INDUSTRIES } from '@/data/industries'
import { useStore } from '@/lib/store'
import { LibraryUseCaseCard } from './UseCaseCard'

export function UseCaseLibrary({ onClose }: { onClose: () => void }) {
  const { state, dispatch } = useStore()
  const [industry, setIndustry] = useState('all')
  const [query, setQuery] = useState('')

  const addedLibraryIds = useMemo(
    () => new Set(state.list.map((x) => x.libraryId).filter(Boolean)),
    [state.list],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return USE_CASES.filter((uc) => {
      const matchesIndustry =
        industry === 'all' || uc.industry.includes(industry)
      const matchesQuery =
        !q ||
        uc.name.toLowerCase().includes(q) ||
        uc.description.toLowerCase().includes(q) ||
        uc.aiType.toLowerCase().includes(q) ||
        uc.category.toLowerCase().includes(q)
      return matchesIndustry && matchesQuery
    })
  }, [industry, query])

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-surface-base"
      role="dialog"
      aria-modal="true"
      aria-label="Use case library"
    >
      {/* Header */}
      <div className="flex items-center gap-4 border-b border-surface-line bg-surface-panel px-6 py-4">
        <div className="flex-1">
          <h2 className="text-lg font-semibold">Use case library</h2>
          <p className="text-xs text-ink-faint">
            {USE_CASES.length} prebuilt AI use cases · {state.list.length} in
            your list
          </p>
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search use cases…"
          className="w-64 rounded-lg border border-surface-line bg-surface-inset px-3 py-2 text-sm outline-none focus:border-cobalt"
        />
        <button className="btn-primary" onClick={onClose}>
          Done
        </button>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Sidebar filter */}
        <aside className="hidden w-56 shrink-0 overflow-y-auto border-r border-surface-line bg-surface-panel p-3 md:block">
          <div className="label-mono mb-2 px-2">Industry</div>
          <nav className="flex flex-col gap-0.5">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind.id}
                onClick={() => setIndustry(ind.id)}
                className={`rounded-md px-3 py-2 text-left text-sm transition-colors ${
                  industry === ind.id
                    ? 'bg-cobalt-soft font-medium text-cobalt-hover'
                    : 'text-ink-muted hover:bg-surface-inset'
                }`}
              >
                {ind.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Grid */}
        <div className="min-w-0 flex-1 overflow-y-auto p-4 md:p-6">
          {/* Mobile industry select */}
          <div className="mb-4 md:hidden">
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full rounded-lg border border-surface-line bg-surface-inset px-3 py-2 text-sm"
            >
              {INDUSTRIES.map((ind) => (
                <option key={ind.id} value={ind.id}>
                  {ind.label}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-ink">
                No use cases match your filters
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                Try a different industry or search term.
              </p>
              <button
                className="btn-secondary mt-4"
                onClick={() => {
                  setIndustry('all')
                  setQuery('')
                }}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((uc) => (
                <LibraryUseCaseCard
                  key={uc.id}
                  useCase={uc}
                  added={addedLibraryIds.has(uc.id)}
                  onAdd={() =>
                    dispatch({ type: 'ADD_FROM_LIBRARY', useCase: uc })
                  }
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
