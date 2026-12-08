import { SCORING_DIMENSIONS } from '@/data/scoring-criteria'

export type QuadrantLabel =
  | 'Quick Wins' // High impact, High feasibility
  | 'Strategic Bets' // High impact, Low feasibility
  | 'Fill-ins' // Low impact, High feasibility
  | 'Deprioritize' // Low impact, Low feasibility

export interface UseCaseScore {
  id: string
  name: string
  businessImpact: number // 1-5
  feasibility: number // 1-5
  risk: number // 1-5 (5 = lowest risk)
  strategicAlignment: number // 1-5
}

export interface ScoredUseCase extends UseCaseScore {
  industry: string[]
  weightedScore: number // composite score, 1-5 scale
  quadrant: QuadrantLabel
  recommendedPhase: 1 | 2 | 3
  proofPoints?: string
  regulatoryNote?: string
}

export const WEIGHTS = {
  businessImpact: 0.35,
  feasibility: 0.25,
  risk: 0.2,
  strategicAlignment: 0.2,
} as const

// Keep weights in sync with the dimension definitions.
const WEIGHT_SUM = SCORING_DIMENSIONS.reduce((s, d) => s + d.weight, 0)
if (Math.abs(WEIGHT_SUM - 1) > 0.001) {
  // eslint-disable-next-line no-console
  console.warn(`Scoring weights sum to ${WEIGHT_SUM}, expected 1.0`)
}

export function computeWeightedScore(scores: UseCaseScore): number {
  return (
    scores.businessImpact * WEIGHTS.businessImpact +
    scores.feasibility * WEIGHTS.feasibility +
    scores.risk * WEIGHTS.risk +
    scores.strategicAlignment * WEIGHTS.strategicAlignment
  )
}

export const QUADRANT_THRESHOLD = 3.5

export function assignQuadrant(scores: UseCaseScore): QuadrantLabel {
  const highImpact = scores.businessImpact >= QUADRANT_THRESHOLD
  const highFeasibility = scores.feasibility >= QUADRANT_THRESHOLD
  if (highImpact && highFeasibility) return 'Quick Wins'
  if (highImpact && !highFeasibility) return 'Strategic Bets'
  if (!highImpact && highFeasibility) return 'Fill-ins'
  return 'Deprioritize'
}

/**
 * Phase assignment:
 *  - Phase 1: Quick Wins (high impact + high feasibility) — do first.
 *  - Phase 2: Strategic Bets — high impact, capability building required.
 *  - Phase 3: Fill-ins and Deprioritize — opportunistic / revisit later.
 */
export function assignPhase(useCase: {
  quadrant: QuadrantLabel
}): 1 | 2 | 3 {
  switch (useCase.quadrant) {
    case 'Quick Wins':
      return 1
    case 'Strategic Bets':
      return 2
    case 'Fill-ins':
    case 'Deprioritize':
    default:
      return 3
  }
}

export function rankUseCases(scored: ScoredUseCase[]): ScoredUseCase[] {
  return [...scored].sort((a, b) => b.weightedScore - a.weightedScore)
}

export interface ScoreUseCaseInput extends UseCaseScore {
  industry?: string[]
  proofPoints?: string
  regulatoryNote?: string
}

export function scoreUseCase(input: ScoreUseCaseInput): ScoredUseCase {
  const weightedScore = computeWeightedScore(input)
  const quadrant = assignQuadrant(input)
  const recommendedPhase = assignPhase({ quadrant })
  return {
    ...input,
    industry: input.industry ?? [],
    weightedScore,
    quadrant,
    recommendedPhase,
  }
}

export function scoreAndRank(inputs: ScoreUseCaseInput[]): ScoredUseCase[] {
  return rankUseCases(inputs.map(scoreUseCase))
}
