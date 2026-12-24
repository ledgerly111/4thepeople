import { createContext, use, useCallback, useMemo, useState } from 'react'

// What a visitor has picked; the request form sends it. Retail comes in three sizes, and every plan
// starts with E-invoice Base. `business` is the one shown on the phone's home and plans screens.
const PlanContext = createContext(null)

export function PlanProvider({ children }) {
  const [picked, setPicked] = useState([])
  const [business, setBusiness] = useState('retail')
  const [size, setSize] = useState('Lite')
  const [einvoice, setEinvoice] = useState('Base')
  const toggle = useCallback((slug) => setPicked((all) => (all.includes(slug) ? all.filter((s) => s !== slug) : [...all, slug])), [])
  const add = useCallback((slug) => setPicked((all) => (all.includes(slug) ? all : [...all, slug])), [])
  const value = useMemo(() => ({ picked, toggle, add, business, setBusiness, size, setSize, einvoice, setEinvoice }), [picked, toggle, add, business, size, einvoice])
  return <PlanContext value={value}>{children}</PlanContext>
}

// oxlint-disable-next-line react/only-export-components
export const usePlan = () => use(PlanContext)
