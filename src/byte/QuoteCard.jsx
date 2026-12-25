import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { withVat } from '../data/prices'
import { quoteOf } from '../lib/quote'
import { reducedMotion } from '../lib/hooks'
import { usePlan } from '../lib/plan'
import Icon from '../ui/Icon'
import Money from '../ui/Money'

// Counts up to the amount, once.
function Rising({ v }) {
  const [at, setAt] = useState(() => (reducedMotion() ? v : 0))
  useEffect(() => {
    if (reducedMotion()) return undefined
    const began = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const k = Math.min(1, (now - began) / 750)
      setAt(Math.round(v * (1 - (1 - k) ** 3)))
      if (k < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [v])
  return <Money v={at} />
}

// The price Byte worked out. The site adds it up itself, with the calculator's own code.
export default function QuoteCard({ q, onLeave }) {
  const { setQuote, add } = usePlan()
  const go = useNavigate()
  const s = quoteOf(q)
  const leave = (to) => { setQuote(q); go(to); onLeave(true) }
  const ask = () => {
    if (s.name) add(q.slug)
    if (s.site) add('website')
    if (q.marketing) add('marketing')
    leave('/contact')
  }
  return (
    <div className="qc">
      <div className="qc__top">
        <span>{s.bundle ?? s.name ?? (s.monthly ? 'Digital marketing' : 'Website')}{s.users ? <small>{s.users} {s.users === 1 ? 'user' : 'users'}</small> : null}</span>
        <p><Rising v={s.monthly || s.once} /><small>{s.monthly ? 'a month' : 'once'}</small></p>
      </div>
      <dl>
        {s.month.map((l) => <div key={l.name} className={`is-${l.part}`}><dt>{l.name}</dt><dd><Money v={l.amount} /></dd></div>)}
        {s.site ? <div className="is-once"><dt>Website, paid once</dt><dd><Money v={s.once} /></dd></div> : null}
        {s.yearly ? <div className="is-once"><dt>Cloud service, a year</dt><dd><Money v={s.yearly} /></dd></div> : null}
        <div className="qc__first"><dt>First payment<small>with 5% VAT <Money v={withVat(s.first)} /></small></dt><dd><Money v={s.first} /></dd></div>
      </dl>
      <div className="qc__do">
        <button type="button" onClick={() => leave('/know-your-prices')}>Change it</button>
        <button type="button" className="is-main" onClick={ask}>Ask for this<Icon name="arrow-right" size={12} /></button>
      </div>
    </div>
  )
}
