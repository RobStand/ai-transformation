'use client'

import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useRef,
} from 'react'
import type { UserUseCase, UseCaseScores } from './types'
import { EMPTY_SCORES, DIMENSION_KEYS } from './types'
import type { DimensionKey } from '@/data/scoring-criteria'
import {
  loadFromStorage,
  saveToStorage,
  clearStorage,
  decodeListFromParam,
} from './storage'
import { USE_CASE_BY_ID, type UseCase } from '@/data/use-cases'

export interface AppState {
  list: UserUseCase[]
  selectedUid: string | null
  hydrated: boolean
}

type Action =
  | { type: 'HYDRATE'; list: UserUseCase[] }
  | { type: 'ADD_FROM_LIBRARY'; useCase: UseCase }
  | {
      type: 'ADD_CUSTOM'
      name: string
      description: string
      industry: string[]
    }
  | { type: 'REMOVE'; uid: string }
  | { type: 'SELECT'; uid: string | null }
  | { type: 'SET_SCORE'; uid: string; dimension: DimensionKey; value: number }
  | { type: 'SET_SCORES'; uid: string; scores: UseCaseScores }
  | { type: 'RESET_SCORES'; uid: string }
  | { type: 'CLEAR_ALL' }

function uniqueId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`
}

function libraryDefaults(uc: UseCase): UseCaseScores {
  return {
    businessImpact: uc.defaultScores.businessImpact,
    feasibility: uc.defaultScores.feasibility,
    risk: uc.defaultScores.risk,
    strategicAlignment: uc.defaultScores.strategicAlignment,
  }
}

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'HYDRATE':
      return {
        ...state,
        list: action.list,
        hydrated: true,
        selectedUid: action.list[0]?.uid ?? null,
      }

    case 'ADD_FROM_LIBRARY': {
      const uc = action.useCase
      // Avoid duplicate library entries.
      if (state.list.some((x) => x.libraryId === uc.id)) return state
      const defaults = libraryDefaults(uc)
      const item: UserUseCase = {
        uid: uniqueId('uc'),
        libraryId: uc.id,
        name: uc.name,
        description: uc.description,
        industry: uc.industry,
        proofPoints: uc.proofPoints,
        regulatoryNote: uc.regulatoryNote,
        defaultScores: defaults,
        scores: { ...defaults },
      }
      return {
        ...state,
        list: [...state.list, item],
        selectedUid: state.selectedUid ?? item.uid,
      }
    }

    case 'ADD_CUSTOM': {
      const item: UserUseCase = {
        uid: uniqueId('custom'),
        name: action.name,
        description: action.description,
        industry: action.industry,
        scores: { ...EMPTY_SCORES },
      }
      return {
        ...state,
        list: [...state.list, item],
        selectedUid: item.uid,
      }
    }

    case 'REMOVE': {
      const list = state.list.filter((x) => x.uid !== action.uid)
      const selectedUid =
        state.selectedUid === action.uid
          ? (list[0]?.uid ?? null)
          : state.selectedUid
      return { ...state, list, selectedUid }
    }

    case 'SELECT':
      return { ...state, selectedUid: action.uid }

    case 'SET_SCORE':
      return {
        ...state,
        list: state.list.map((x) =>
          x.uid === action.uid
            ? { ...x, scores: { ...x.scores, [action.dimension]: action.value } }
            : x,
        ),
      }

    case 'SET_SCORES':
      return {
        ...state,
        list: state.list.map((x) =>
          x.uid === action.uid ? { ...x, scores: { ...action.scores } } : x,
        ),
      }

    case 'RESET_SCORES':
      return {
        ...state,
        list: state.list.map((x) =>
          x.uid === action.uid
            ? {
                ...x,
                scores: x.defaultScores
                  ? { ...x.defaultScores }
                  : { ...EMPTY_SCORES },
              }
            : x,
        ),
      }

    case 'CLEAR_ALL':
      return { ...state, list: [], selectedUid: null }

    default:
      return state
  }
}

const initialState: AppState = {
  list: [],
  selectedUid: null,
  hydrated: false,
}

interface StoreContextValue {
  state: AppState
  dispatch: React.Dispatch<Action>
}

const StoreContext = createContext<StoreContextValue | null>(null)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const didHydrate = useRef(false)

  // Hydrate once: prefer ?s= share param, then localStorage.
  useEffect(() => {
    if (didHydrate.current) return
    didHydrate.current = true
    let list: UserUseCase[] | null = null
    try {
      const params = new URLSearchParams(window.location.search)
      const shared = params.get('s')
      if (shared) {
        list = decodeListFromParam(shared)
        // Clean the param out of the URL after importing.
        if (list) {
          params.delete('s')
          const clean =
            window.location.pathname +
            (params.toString() ? `?${params.toString()}` : '')
          window.history.replaceState(null, '', clean)
        }
      }
    } catch {
      /* ignore */
    }
    if (!list) list = loadFromStorage()
    dispatch({ type: 'HYDRATE', list: list ?? [] })
  }, [])

  // Autosave to localStorage after hydration.
  useEffect(() => {
    if (!state.hydrated) return
    saveToStorage(state.list)
  }, [state.list, state.hydrated])

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}

export function resetEverything(dispatch: React.Dispatch<Action>) {
  clearStorage()
  dispatch({ type: 'CLEAR_ALL' })
}

export { DIMENSION_KEYS, USE_CASE_BY_ID }
