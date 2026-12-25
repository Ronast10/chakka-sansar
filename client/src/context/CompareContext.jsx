import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { cars } from '../data/cars'

const MAX = 3
const STORAGE_KEY = 'chakka-compare'
const validSlugs = new Set(cars.map((c) => c.slug))

// Keep only real, unique slugs, and never more than MAX
const clean = (list) => [...new Set(list)].filter((s) => validSlugs.has(s)).slice(0, MAX)

const CompareContext = createContext(null)

export function CompareProvider({ children }) {
  const [slugs, setSlugsState] = useState(() => {
    try {
      return clean(JSON.parse(localStorage.getItem(STORAGE_KEY)) || [])
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs))
    } catch {
      // storage unavailable, ignore
    }
  }, [slugs])

  const setSlugs = useCallback((list) => setSlugsState(clean(list)), [])
  const add = useCallback((slug) => setSlugsState((prev) => clean([...prev, slug])), [])
  const remove = useCallback((slug) => setSlugsState((prev) => prev.filter((s) => s !== slug)), [])
  const toggle = useCallback(
    (slug) =>
      setSlugsState((prev) =>
        prev.includes(slug) ? prev.filter((s) => s !== slug) : clean([...prev, slug])
      ),
    []
  )
  const clear = useCallback(() => setSlugsState([]), [])

  const value = useMemo(
    () => ({
      slugs,
      max: MAX,
      isFull: slugs.length >= MAX,
      has: (slug) => slugs.includes(slug),
      setSlugs,
      add,
      remove,
      toggle,
      clear,
    }),
    [slugs, setSlugs, add, remove, toggle, clear]
  )

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCompare() {
  const ctx = useContext(CompareContext)
  if (!ctx) throw new Error('useCompare must be used inside <CompareProvider>')
  return ctx
}