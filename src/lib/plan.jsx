import { createContext, use, useCallback, useMemo, useState } from 'react'

// The packages and add-ons a visitor has picked; the request form sends them.
const PlanContext = createContext(null)

export function PlanProvider({ children }) {
  const [picked, setPicked] = useState([])
  const toggle = useCallback((slug) => setPicked((all) => (all.includes(slug) ? all.filter((s) => s !== slug) : [...all, slug])), [])
  const add = useCallback((slug) => setPicked((all) => (all.includes(slug) ? all : [...all, slug])), [])
  const value = useMemo(() => ({ picked, toggle, add }), [picked, toggle, add])
  return <PlanContext value={value}>{children}</PlanContext>
}

// oxlint-disable-next-line react/only-export-components
export const usePlan = () => use(PlanContext)
