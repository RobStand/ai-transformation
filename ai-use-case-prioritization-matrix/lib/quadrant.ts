import type { QuadrantLabel } from './scoring'

export interface QuadrantMeta {
  label: QuadrantLabel
  short: string
  colorKey: 'quick' | 'strategic' | 'fill' | 'deprioritize'
  hex: string
  description: string
  /** Position on the 2x2 grid for layout helpers. */
  position: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
}

export const QUADRANTS: Record<QuadrantLabel, QuadrantMeta> = {
  'Quick Wins': {
    label: 'Quick Wins',
    short: 'Quick Wins',
    colorKey: 'quick',
    hex: '#1f9d6b',
    description: 'High impact, high feasibility — do these first.',
    position: 'top-right',
  },
  'Strategic Bets': {
    label: 'Strategic Bets',
    short: 'Strategic Bets',
    colorKey: 'strategic',
    hex: '#2348ff',
    description: 'High impact, lower feasibility — invest and build capability.',
    position: 'top-left',
  },
  'Fill-ins': {
    label: 'Fill-ins',
    short: 'Fill-ins',
    colorKey: 'fill',
    hex: '#c98a1a',
    description: 'Lower impact, high feasibility — easy, opportunistic wins.',
    position: 'bottom-right',
  },
  Deprioritize: {
    label: 'Deprioritize',
    short: 'Deprioritize',
    colorKey: 'deprioritize',
    hex: '#7b8595',
    description: 'Lower impact, lower feasibility — revisit when conditions change.',
    position: 'bottom-left',
  },
}

export function quadrantHex(label: QuadrantLabel): string {
  return QUADRANTS[label].hex
}

export const PHASE_META: Record<
  1 | 2 | 3,
  { title: string; window: string; blurb: string; colorKey: QuadrantMeta['colorKey'] }
> = {
  1: {
    title: 'Quick Wins',
    window: '0-6 months',
    blurb:
      'High impact and high feasibility — do these first to build momentum and prove ROI.',
    colorKey: 'quick',
  },
  2: {
    title: 'Strategic Investments',
    window: '6-18 months',
    blurb:
      'High impact but require capability building — start preparing now while Phase 1 is running.',
    colorKey: 'strategic',
  },
  3: {
    title: 'Fill-ins and Longer Horizon',
    window: '18+ months',
    blurb:
      'Remaining items, evaluated opportunistically. Deprioritized items: revisit when strategic priorities or feasibility changes.',
    colorKey: 'fill',
  },
}
