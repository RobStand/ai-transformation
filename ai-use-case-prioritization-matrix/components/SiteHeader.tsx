import React from 'react'
import Link from 'next/link'

export function SiteHeader({ active }: { active?: 'matrix' | 'results' }) {
  return (
    <header className="sticky top-0 z-30 border-b border-surface-line bg-surface-panel/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-3 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded bg-cobalt font-mono text-xs font-bold text-white">
            AI
          </span>
          <span className="text-sm font-semibold tracking-tight">
            Prioritization Matrix
          </span>
        </Link>
        <nav className="ml-auto flex items-center gap-1 font-mono text-xs">
          <Link
            href="/matrix"
            className={`rounded-md px-3 py-1.5 ${
              active === 'matrix'
                ? 'bg-cobalt-soft text-cobalt-hover'
                : 'text-ink-muted hover:bg-surface-inset'
            }`}
          >
            Matrix
          </Link>
          <Link
            href="/results"
            className={`rounded-md px-3 py-1.5 ${
              active === 'results'
                ? 'bg-cobalt-soft text-cobalt-hover'
                : 'text-ink-muted hover:bg-surface-inset'
            }`}
          >
            Results
          </Link>
        </nav>
      </div>
    </header>
  )
}
