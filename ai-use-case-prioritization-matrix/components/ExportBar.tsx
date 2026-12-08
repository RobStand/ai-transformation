'use client'

import React, { useState } from 'react'
import type { ScoredUseCase } from '@/lib/scoring'
import { downloadCSV, copyCSVToClipboard, dateStamp } from '@/lib/results'
import { exportElementToPdf } from '@/lib/pdf-export'

export function ExportBar({
  scored,
  pdfTargetId,
}: {
  scored: ScoredUseCase[]
  pdfTargetId: string
}) {
  const [copied, setCopied] = useState(false)
  const [pdfBusy, setPdfBusy] = useState(false)

  async function handleCsvCopy() {
    const ok = await copyCSVToClipboard(scored)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    }
  }

  async function handlePdf() {
    const el = document.getElementById(pdfTargetId)
    if (!el) return
    setPdfBusy(true)
    try {
      await exportElementToPdf(el, `ai-prioritization-${dateStamp()}.pdf`)
    } finally {
      setPdfBusy(false)
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        className="btn-primary"
        onClick={handlePdf}
        disabled={pdfBusy}
      >
        {pdfBusy ? 'Preparing PDF…' : 'Export PDF'}
      </button>
      <button className="btn-secondary" onClick={() => downloadCSV(scored)}>
        Download CSV
      </button>
      <button className="btn-ghost" onClick={handleCsvCopy}>
        {copied ? 'Copied ✓' : 'Copy as CSV'}
      </button>
    </div>
  )
}
