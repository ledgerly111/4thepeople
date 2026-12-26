import { COUNTS, DEADLINE_SOURCE, DEADLINE_WHO, DEADLINES, EINVOICE, EINVOICE_INVITE, FAIR_USE, NEVER_COUNTS } from '../data/plans'
import { BRANCH_MORE, EINVOICE_MORE, EINVOICE_PRICE, digits, withVat } from '../data/prices'
import Icon from '../ui/Icon'
import Btn from '../ui/Btn'
import Art from '../ui/Art'
import Money, { Words } from '../ui/Money'
import { usePlan } from '../lib/plan'
import { useSettled } from '../lib/hooks'

export function EinvoicePlans() {
  const { setQuote, add } = usePlan()
  const u = EINVOICE_INVITE
  return (
    <>
      <ul className="einv__grid">
        {EINVOICE.map((e) => (
          <li key={e.id} className={`einv is-${e.tone}`}>
            <Art name={e.art} icon="file-signature" />
            <h3>E-invoice {e.id}</h3>
            <p className="einv__big">{e.big}</p>
            <p className="einv__unit">{e.unit}</p>
            <p className="einv__for">{e.for}</p>
            <ul>{e.points.map((p) => <li key={p}><Icon name="check" size={11} />{p}</li>)}</ul>
            <div className="plan__foot">
              <p className="einv__price"><Money v={EINVOICE_PRICE[e.id]} /><small>a month, {digits(withVat(EINVOICE_PRICE[e.id]))} with VAT</small></p>
              <Btn to="/know-your-prices" variant="mini" onClick={() => setQuote({ einvoice: e.id })} aria-label={`Add E-invoice ${e.id} to my price`}>Add</Btn>
            </div>
          </li>
        ))}
      </ul>
      <section className={`invite is-${u.tone}`}>
        <Art name={u.art} icon="file-signature" />
        <div><h3>E-invoice {u.id}</h3><p className="invite__by">By invitation</p><p>{u.line}</p><p className="invite__not">{u.except}</p></div>
        <Btn to="/contact" onClick={() => add(u.slug)}>Ask us about it</Btn>
      </section>
      <p className="fair">{FAIR_USE} On Light, Plus and Ultra, each e-invoice above the plan is <Money v={EINVOICE_MORE} />. On Plus, each unlimited branch after the first is <Money v={BRANCH_MORE} /> a month.</p>
    </>
  )
}

const TRIP = [['receipt', 'You make it', 'in 4TP'], ['file-signature', 'It is checked', 'before it leaves'], ['right-left', 'Your provider', 'sends it on'], ['check', 'Accepted', 'by the customer']]
export function Trip() {
  const [ref, on] = useSettled({ threshold: 0.5 })
  return (
    <div ref={ref} className={`trip ${on ? 'is-on' : ''}`} role="img" aria-label="An invoice is made in 4TP, checked, sent on by your provider and accepted by the customer">
      <i />
      {TRIP.map(([icon, name, more], i) => <div key={name} style={{ '--i': i }}><b><Icon name={icon} size={19} /></b><span>{name}<small>{more}</small></span></div>)}
    </div>
  )
}

export function Deadline() {
  return (
    <section className="dates is-yellow">
      <div><h2>The date is set</h2><p><Words>{DEADLINE_WHO}</Words> <a href={DEADLINE_SOURCE} target="_blank" rel="noreferrer">Federal Tax Authority</a></p></div>
      {DEADLINES.map((d) => <div key={d.date} className="dates__day"><strong>{d.date}</strong><p>{d.copy}</p></div>)}
      <Art name="deadline" icon="clock" />
    </section>
  )
}

export function WhatCounts() {
  return (
    <div className="duo">
      <section><h2>What counts as one</h2><ul>{COUNTS.map((c) => <li key={c}><Icon name="check" size={13} />{c}</li>)}</ul></section>
      <section><h2>What never counts</h2><ul>{NEVER_COUNTS.map((c) => <li key={c}><Icon name="minus" size={13} />{c}</li>)}</ul></section>
    </div>
  )
}
