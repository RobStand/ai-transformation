export type DimensionKey =
  | 'businessImpact'
  | 'feasibility'
  | 'risk'
  | 'strategicAlignment'

export interface ScoringDimension {
  key: DimensionKey
  name: string
  weight: number // 0-1
  question: string
  /** Guidance text keyed by score level 1-5 */
  guidance: Record<1 | 2 | 3 | 4 | 5, string>
  /** If true, a higher number means lower risk (inverted semantics) */
  invertedRisk?: boolean
}

export const SCORING_DIMENSIONS: ScoringDimension[] = [
  {
    key: 'businessImpact',
    name: 'Business Impact',
    weight: 0.35,
    question: 'How much value does this use case deliver if it succeeds?',
    guidance: {
      5: 'Transformational — directly drives major revenue, cost reduction, or competitive differentiation.',
      4: 'Significant — measurable improvement in a core business metric (cost, speed, quality, member/customer experience).',
      3: 'Moderate — meaningful efficiency gain in an important process.',
      2: 'Minor — incremental improvement, limited strategic significance.',
      1: 'Minimal — marginal benefit, hard to measure.',
    },
  },
  {
    key: 'feasibility',
    name: 'Implementation Feasibility',
    weight: 0.25,
    question:
      'How achievable is this given our current data, talent, and technology?',
    guidance: {
      5: 'Very High — data is ready, technology is mature, vendor solutions exist, low integration complexity.',
      4: 'High — some preparation needed but no major blockers.',
      3: 'Moderate — meaningful data or integration work required, or limited internal expertise.',
      2: 'Low — significant gaps in data readiness, talent, or infrastructure.',
      1: 'Very Low — foundational capabilities are missing; major investment required before this is viable.',
    },
  },
  {
    key: 'risk',
    name: 'Risk Level',
    weight: 0.2,
    invertedRisk: true,
    question:
      'What is the regulatory, operational, and reputational risk if this goes wrong? (Higher score = lower risk)',
    guidance: {
      5: 'Very Low Risk — no regulatory exposure, easy to reverse, limited customer impact if errors occur.',
      4: 'Low Risk — minor regulatory exposure, errors are catchable before impact.',
      3: 'Moderate Risk — some regulatory exposure or customer impact from errors; human oversight required.',
      2: 'High Risk — significant regulatory scrutiny, fair lending or privacy implications, errors could cause harm.',
      1: 'Very High Risk — high regulatory sensitivity (credit decisions, health outcomes, employment), major compliance requirements.',
    },
  },
  {
    key: 'strategicAlignment',
    name: 'Strategic Alignment',
    weight: 0.2,
    question:
      "How well does this use case support the organization's stated strategic priorities?",
    guidance: {
      5: 'Core — directly advances a named strategic initiative or OKR.',
      4: 'Strong — clearly supports strategic direction even if not explicitly named.',
      3: 'Moderate — adjacent to strategic priorities; indirect support.',
      2: 'Weak — limited connection to current strategic agenda.',
      1: 'Misaligned — does not support current organizational priorities.',
    },
  },
]

export const DIMENSION_BY_KEY: Record<DimensionKey, ScoringDimension> =
  SCORING_DIMENSIONS.reduce(
    (acc, d) => {
      acc[d.key] = d
      return acc
    },
    {} as Record<DimensionKey, ScoringDimension>,
  )

export function weightPct(weight: number): string {
  return `${Math.round(weight * 100)}%`
}
