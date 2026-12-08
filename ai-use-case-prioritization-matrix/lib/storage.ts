import type { UserUseCase, UseCaseScores } from './types'
import { EMPTY_SCORES } from './types'

const STORAGE_KEY = 'aiucpm:list:v1'

export function loadFromStorage(): UserUseCase[] | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return null
    return parsed as UserUseCase[]
  } catch {
    return null
  }
}

export function saveToStorage(list: UserUseCase[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
  } catch {
    /* ignore quota / serialization errors */
  }
}

export function clearStorage(): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* ignore */
  }
}

/* ── URL share/resume encoding ─────────────────────────────────────────
 * Encode a compact representation of the list into a single URL param so a
 * session can be bookmarked or shared. We keep only what's needed to rebuild.
 */

interface CompactUseCase {
  u: string // uid
  l?: string // libraryId
  n: string // name
  d: string // description
  i: string[] // industry
  p?: string // proofPoints
  r?: string // regulatoryNote
  f?: (number | null)[] // defaultScores [bi, fe, ri, sa]
  s: (number | null)[] // scores [bi, fe, ri, sa]
}

function scoresToArr(s: UseCaseScores): (number | null)[] {
  return [s.businessImpact, s.feasibility, s.risk, s.strategicAlignment]
}

function arrToScores(a: (number | null)[] | undefined): UseCaseScores {
  if (!a) return { ...EMPTY_SCORES }
  return {
    businessImpact: a[0] ?? null,
    feasibility: a[1] ?? null,
    risk: a[2] ?? null,
    strategicAlignment: a[3] ?? null,
  }
}

function toBase64Url(str: string): string {
  const b64 =
    typeof window === 'undefined'
      ? Buffer.from(str, 'utf-8').toString('base64')
      : window.btoa(unescape(encodeURIComponent(str)))
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(b64url: string): string {
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/')
  if (typeof window === 'undefined') {
    return Buffer.from(b64, 'base64').toString('utf-8')
  }
  return decodeURIComponent(escape(window.atob(b64)))
}

export function encodeListToParam(list: UserUseCase[]): string {
  const compact: CompactUseCase[] = list.map((uc) => ({
    u: uc.uid,
    l: uc.libraryId,
    n: uc.name,
    d: uc.description,
    i: uc.industry,
    p: uc.proofPoints,
    r: uc.regulatoryNote,
    f: uc.defaultScores ? scoresToArr(uc.defaultScores) : undefined,
    s: scoresToArr(uc.scores),
  }))
  return toBase64Url(JSON.stringify(compact))
}

export function decodeListFromParam(param: string): UserUseCase[] | null {
  try {
    const json = fromBase64Url(param)
    const compact = JSON.parse(json) as CompactUseCase[]
    if (!Array.isArray(compact)) return null
    return compact.map((c) => ({
      uid: c.u,
      libraryId: c.l,
      name: c.n,
      description: c.d,
      industry: c.i ?? [],
      proofPoints: c.p,
      regulatoryNote: c.r,
      defaultScores: c.f ? arrToScores(c.f) : undefined,
      scores: arrToScores(c.s),
    }))
  } catch {
    return null
  }
}

export function buildShareUrl(list: UserUseCase[]): string {
  const param = encodeListToParam(list)
  if (typeof window === 'undefined') return `?s=${param}`
  const url = new URL(window.location.href)
  url.searchParams.set('s', param)
  return url.toString()
}
