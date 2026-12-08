import type { DimensionKey } from '@/data/scoring-criteria'

export type ScoreValue = number | null

export interface UseCaseScores {
  businessImpact: ScoreValue
  feasibility: ScoreValue
  risk: ScoreValue
  strategicAlignment: ScoreValue
}

export const EMPTY_SCORES: UseCaseScores = {
  businessImpact: null,
  feasibility: null,
  risk: null,
  strategicAlignment: null,
}

/** A use case in the user's working list (from library or custom). */
export interface UserUseCase {
  /** Unique instance id within the session. */
  uid: string
  /** Source library id, if added from the prebuilt library. */
  libraryId?: string
  name: string
  description: string
  industry: string[]
  proofPoints?: string
  regulatoryNote?: string
  /** Suggested defaults (from library) used by "Suggest scores"/"Reset". */
  defaultScores?: UseCaseScores
  scores: UseCaseScores
}

export const DIMENSION_KEYS: DimensionKey[] = [
  'businessImpact',
  'feasibility',
  'risk',
  'strategicAlignment',
]

export function isFullyScored(uc: UserUseCase): boolean {
  return DIMENSION_KEYS.every((k) => typeof uc.scores[k] === 'number')
}

export function scoredCount(list: UserUseCase[]): number {
  return list.filter(isFullyScored).length
}

export function readyForResults(list: UserUseCase[]): boolean {
  return scoredCount(list) >= 2
}
