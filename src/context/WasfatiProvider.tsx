import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { checkInteractions, type InteractionResult } from '../data/interactions.ts'

interface WasfatiState {
  ids: string[]
  activeId: string | null
  checked: boolean
  results: InteractionResult[]
  add: (id: string) => void
  remove: (id: string) => void
  check: () => void
}

interface Stored {
  ids: string[]
  activeId: string | null
  checked: boolean
}

const KEY = 'aref-wasfati'
const WasfatiContext = createContext<WasfatiState | null>(null)

function readStored(): Stored {
  const fallback = { ids: [], activeId: null, checked: false }
  const raw = sessionStorage.getItem(KEY)
  if (!raw) return fallback
  try {
    const parsed = JSON.parse(raw) as Stored
    return {
      ids: Array.isArray(parsed.ids) ? parsed.ids.filter((id) => typeof id === 'string') : [],
      activeId: typeof parsed.activeId === 'string' ? parsed.activeId : null,
      checked: Boolean(parsed.checked),
    }
  } catch {
    return fallback
  }
}

export function WasfatiProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useState<Stored>(readStored)

  const commit = useCallback((next: Stored) => {
    setStored(next)
    sessionStorage.setItem(KEY, JSON.stringify(next))
  }, [])

  const add = useCallback(
    (id: string) => {
      if (stored.ids.includes(id) && stored.activeId === id) return
      commit({
        ids: stored.ids.includes(id) ? stored.ids : [...stored.ids, id],
        activeId: id,
        checked: false,
      })
    },
    [commit, stored.activeId, stored.ids],
  )

  const remove = useCallback(
    (id: string) => {
      const ids = stored.ids.filter((item) => item !== id)
      commit({
        ids,
        activeId: stored.activeId === id ? (ids.at(-1) ?? null) : stored.activeId,
        checked: false,
      })
    },
    [commit, stored.activeId, stored.ids],
  )

  const check = useCallback(() => {
    if (stored.ids.length < 2) return
    commit({ ...stored, checked: true })
  }, [commit, stored])

  const value = useMemo<WasfatiState>(
    () => ({
      ids: stored.ids,
      activeId: stored.activeId,
      checked: stored.checked,
      results: stored.checked ? checkInteractions(stored.ids) : [],
      add,
      remove,
      check,
    }),
    [add, check, remove, stored],
  )

  return <WasfatiContext.Provider value={value}>{children}</WasfatiContext.Provider>
}

export function useWasfati() {
  const value = useContext(WasfatiContext)
  if (!value) throw new Error('useWasfati must be used within WasfatiProvider')
  return value
}
