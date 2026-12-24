import { COUNTS, DEADLINE_SOURCE, DEADLINE_WHO, DEADLINES, EINVOICE, FAIR_USE, NEVER_COUNTS, PRICE_SOON } from '../data/plans'
import Icon from '../ui/Icon'
import Btn from '../ui/Btn'
import Art from '../ui/Art'
import { usePlan } from '../lib/plan'
import { useContactLink, useSettled } from '../lib/hooks'

export function EinvoicePlans() {
  const { setEinvoice } = usePlan()
  const contact = useContactLink()
  return (
    <>
      <ul className="einv__grid">
        {EINVOICE.map((e) => (
          <li key={e.id} className={`einv is-${e.tone}`}>
            <Art name={e.art} icon="file-signature" />
            <h3>E-invoice {e.id}{e.tag ? <em>{e.tag}</em> : null}</h3>
            <p className="einv__big">{e.big}</p>
            <p className="einv__unit">{e.unit}</p>
            <p className="einv__for">{e.for}</p>
            <ul>{e.points.map((p) => <li key={p}><Icon name="check" size={11} />{p}</li>)}</ul>
            <div className="plan__foot">
              <p className="plan__price">{e.id === 'Base' ? 'No extra charge' : PRICE_SOON}<small>{e.id === 'Base' ? 'Part of your plan' : 'Monthly, change any time'}</small></p>
              <Btn to={contact} variant="mini" onClick={() => setEinvoice(e.id)} aria-label={`Ask for E-invoice ${e.id}`}>Ask</Btn>
            </div>
          </li>
        ))}
      </ul>
      <p className="fair">{FAIR_USE}</p>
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
      <div><h2>The date is set</h2><p>{DEADLINE_WHO} <a href={DEADLINE_SOURCE} target="_blank" rel="noreferrer">Federal Tax Authority</a></p></div>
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
