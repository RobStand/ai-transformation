import type { UserUseCase } from './types'
import { isFullyScored } from './types'
import { scoreAndRank, type ScoredUseCase } from './scoring'

export function buildScored(list: UserUseCase[]): ScoredUseCase[] {
  const inputs = list.filter(isFullyScored).map((uc) => ({
    id: uc.uid,
    name: uc.name,
    businessImpact: uc.scores.businessImpact as number,
    feasibility: uc.scores.feasibility as number,
    risk: uc.scores.risk as number,
    strategicAlignment: uc.scores.strategicAlignment as number,
    industry: uc.industry,
    proofPoints: uc.proofPoints,
    regulatoryNote: uc.regulatoryNote,
  }))
  return scoreAndRank(inputs)
}

export function groupByPhase(
  scored: ScoredUseCase[],
): Record<1 | 2 | 3, ScoredUseCase[]> {
  const groups: Record<1 | 2 | 3, ScoredUseCase[]> = { 1: [], 2: [], 3: [] }
  for (const s of scored) groups[s.recommendedPhase].push(s)
  return groups
}

export function toCSV(scored: ScoredUseCase[]): string {
  const header = [
    'Rank',
    'Use Case',
    'Business Impact',
    'Feasibility',
    'Risk (5=low)',
    'Strategic Alignment',
    'Weighted Score',
    'Quadrant',
    'Recommended Phase',
  ]
  const escape = (v: string | number): string => {
    const s = String(v)
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
  }
  const rows = scored.map((s, i) =>
    [
      i + 1,
      s.name,
      s.businessImpact,
      s.feasibility,
      s.risk,
      s.strategicAlignment,
      s.weightedScore.toFixed(2),
      s.quadrant,
      `Phase ${s.recommendedPhase}`,
    ]
      .map(escape)
      .join(','),
  )
  return [header.join(','), ...rows].join('\n')
}

export function downloadCSV(scored: ScoredUseCase[], filename?: string): void {
  const csv = toCSV(scored)
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename ?? `ai-prioritization-${dateStamp()}.csv`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export async function copyCSVToClipboard(
  scored: ScoredUseCase[],
): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(toCSV(scored))
    return true
  } catch {
    return false
  }
}

export function dateStamp(): string {
  return new Date().toISOString().slice(0, 10)
}
