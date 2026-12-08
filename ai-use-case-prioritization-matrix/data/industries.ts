export interface Industry {
  id: string
  label: string
}

export const INDUSTRIES: Industry[] = [
  { id: 'all', label: 'All' },
  { id: 'financial-services', label: 'Financial Services' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'professional-services', label: 'Professional Services' },
  { id: 'manufacturing', label: 'Manufacturing' },
  { id: 'retail', label: 'Retail' },
  { id: 'cross-industry', label: 'Cross-Industry' },
]

export const INDUSTRY_LABELS: Record<string, string> = INDUSTRIES.reduce(
  (acc, i) => {
    acc[i.id] = i.label
    return acc
  },
  {} as Record<string, string>,
)
