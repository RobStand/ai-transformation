'use client'

import React, { useState } from 'react'
import { INDUSTRIES } from '@/data/industries'
import { useStore } from '@/lib/store'

export function AddCustomForm({ onClose }: { onClose: () => void }) {
  const { dispatch } = useStore()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [industry, setIndustry] = useState('cross-industry')

  const canSubmit = name.trim().length > 0

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit) return
    dispatch({
      type: 'ADD_CUSTOM',
      name: name.trim(),
      description: description.trim(),
      industry: [industry],
    })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <form
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
        className="panel w-full max-w-md p-6"
      >
        <h2 className="text-base font-semibold">Add custom use case</h2>
        <p className="mt-1 text-xs text-ink-faint">
          You will score it on the same four dimensions.
        </p>

        <div className="mt-4 space-y-4">
          <div>
            <label className="label-mono mb-1 block">Name</label>
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Branch foot-traffic forecasting"
              className="w-full rounded-lg border border-surface-line bg-surface-inset px-3 py-2 text-sm outline-none focus:border-cobalt"
            />
          </div>
          <div>
            <label className="label-mono mb-1 block">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="One or two sentences on what it does."
              className="w-full resize-none rounded-lg border border-surface-line bg-surface-inset px-3 py-2 text-sm outline-none focus:border-cobalt"
            />
          </div>
          <div>
            <label className="label-mono mb-1 block">Industry</label>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full rounded-lg border border-surface-line bg-surface-inset px-3 py-2 text-sm"
            >
              {INDUSTRIES.filter((i) => i.id !== 'all').map((i) => (
                <option key={i.id} value={i.id}>
                  {i.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button type="button" className="btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-primary" disabled={!canSubmit}>
            Add use case
          </button>
        </div>
      </form>
    </div>
  )
}
