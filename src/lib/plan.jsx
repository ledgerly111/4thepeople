import { createContext, use, useCallback, useMemo, useState } from 'react'
import { START } from './quote'

// What a visitor has chosen. `quote` is the price calculator's state (see quote.js) and `priced` says
// they have used it, so the request form can send it. `picked` are the packages and add-ons they
// asked about. `business` is the package shown on the phone's home and pricing screens.
const PlanContext = createContext(null)

export function PlanProvider({ children }) {
  const [picked, setPicked] = useState([])
  const [quote, set] = useState(START)
  const [priced, setPriced] = useState(false)
  const toggle = useCallback((slug) => setPicked((all) => (all.includes(slug) ? all.filter((s) => s !== slug) : [...all, slug])), [])
  const add = useCallback((slug) => setPicked((all) => (all.includes(slug) ? all : [...all, slug])), [])
  const setQuote = useCallback((patch) => { set((q) => ({ ...q, ...patch })); setPriced(true) }, [])
  const setBusiness = useCallback((slug) => set((q) => ({ ...q, slug })), [])
  const value = useMemo(
    () => ({ picked, toggle, add, quote, setQuote, priced, setPriced, business: quote.slug === 'none' ? START.slug : quote.slug, setBusiness }),
    [picked, toggle, add, quote, setQuote, priced, setBusiness],
  )
  return <PlanContext value={value}>{children}</PlanContext>
}

// oxlint-disable-next-line react/only-export-components
export const usePlan = () => use(PlanContext)
