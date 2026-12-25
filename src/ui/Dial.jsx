import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { digits } from '../data/prices'
import { reducedMotion } from '../lib/hooks'
import { Dirham } from './Money'

const PARTS = { software: 'Software', people: 'More users', einvoice: 'E-invoicing', extras: 'Extras', marketing: 'Marketing' }
const ENDS = [250, 500, 1000, 2500, 5000, 10000, 25000]
const ARC = 'M 26 150 A 124 124 0 0 1 274 150'

// A number that counts to its new value.
function Rolling({ v }) {
  const node = useRef(null)
  const from = useRef(v)
  const [first] = useState(() => digits(v)) // after this, the counting writes the number
  useEffect(() => {
    const state = { v: from.current }
    const put = () => { node.current.textContent = digits(Math.round(state.v)) }
    if (reducedMotion()) { from.current = v; state.v = v; put(); return undefined }
    const run = gsap.to(state, { v, duration: 0.6, ease: 'power3.out', onUpdate: () => { from.current = state.v; put() } })
    return () => run.kill()
  }, [v])
  return <span ref={node}>{first}</span>
}

// The cost meter: a half circle that fills with the parts of the monthly price. Its end moves up
// (250, 500, 1,000...) when the price outgrows it.
export default function Dial({ quote, children, small = false }) {
  const end = ENDS.find((e) => e >= quote.monthly) ?? Math.ceil(quote.monthly / 25000) * 25000
  const parts = Object.keys(PARTS).map((part) => [part, quote.month.filter((l) => l.part === part).reduce((s, l) => s + l.amount, 0)])
  let start = 0
  return (
    <div className={`dial ${small ? 'is-small' : ''} ${quote.monthly >= 1000 ? 'is-long' : ''}`}>
      <svg viewBox="0 0 300 168" role="img" aria-label={`The meter shows AED ${digits(quote.monthly)} a month, out of ${digits(end)}`}>
        <path d={ARC} className="dial__track" />
        {parts.map(([part, amount]) => {
          const len = (amount / end) * 100
          const at = start
          start += len
          return <path key={part} d={ARC} pathLength="100" className={`dial__part on-${part}`} style={{ strokeDasharray: `${Math.max(0, len - (len > 1.6 ? 0.9 : 0))} 200`, strokeDashoffset: -at, opacity: amount ? 1 : 0 }}><title>{`${PARTS[part]}: AED ${digits(amount)}`}</title></path>
        })}
        <g className="dial__hand" style={{ transform: `rotate(${(quote.monthly / end) * 180}deg)` }}><path d="M 44 150 l 11 -7 v 14 z" /></g>
      </svg>
      <div className="dial__mid"><p className="dial__sum"><span className="money"><Dirham /><Rolling v={quote.monthly} /></span></p>{children}</div>
      {small ? null : <p className="dial__ends" aria-hidden="true"><span>0</span><span>{digits(end)}</span></p>}
    </div>
  )
}
