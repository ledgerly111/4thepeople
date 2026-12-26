import { createContext, use, useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import ByteAurora from '../components/byte/ByteAurora'
import { useIsPhone } from '../lib/hooks'

const load = () => import('./ByteChat').then((m) => m.default)
const ByteContext = createContext(null)

// Byte's button and chat, on every page. `openByte('a question')` opens the chat and asks it.
export function ByteProvider({ children }) {
  const [open, setOpen] = useState(false)
  const [Chat, setChat] = useState(null) // the chat's code, fetched once the page has settled
  const [first, setFirst] = useState(null)
  // On the calculator the price stands on the right, so Byte moves to the left.
  const left = useLocation().pathname === '/know-your-prices' ? 'is-left' : ''
  const phone = useIsPhone() // there its light turns and the rest stays still, to keep scrolling smooth
  const openByte = useCallback((question) => {
    if (typeof question === 'string') setFirst({ text: question, at: Date.now() })
    setOpen(true)
    // Without a connection the button comes back, and the next tap tries again.
    load().then((c) => setChat(() => c), () => setOpen(false))
  }, [])
  const close = useCallback(() => setOpen(false), [])
  useEffect(() => {
    const timer = setTimeout(() => load().catch(() => {}), 1500)
    return () => clearTimeout(timer)
  }, [])
  const value = useMemo(() => ({ openByte }), [openByte])
  return (
    <ByteContext value={value}>
      {children}
      <button type="button" className={`askb ${left} ${open ? 'is-away' : ''}`} onClick={() => openByte()} aria-haspopup="dialog" aria-label="Ask Byte, the 4TP assistant">
        <ByteAurora size={46} state={open || phone ? 'static' : 'idle'} title="" /><span>Ask Byte</span>
      </button>
      {Chat ? <Chat open={open} side={left} onClose={close} first={first} /> : null}
    </ByteContext>
  )
}

// oxlint-disable-next-line react/only-export-components
export const useByteChat = () => use(ByteContext)
