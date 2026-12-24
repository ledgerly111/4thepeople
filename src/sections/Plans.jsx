import { useState } from 'react'
import { IN_ALL, PLANS, PRICE_SOON } from '../data/plans'
import { OFFERS } from '../data/packages'
import Icon from '../ui/Icon'
import Btn from '../ui/Btn'
import Art from '../ui/Art'
import { usePlan } from '../lib/plan'
import { useContactLink } from '../lib/hooks'

const iconOf = (slug) => OFFERS.find((o) => o.slug === slug)?.icon ?? 'building-columns'

// `full` opens the list of what is included and drops the button for it.
export function PlanCard({ plan, full = false }) {
  const [open, setOpen] = useState(full)
  const { add, size, setSize } = usePlan()
  const contact = useContactLink()
  const sized = plan.sizes?.find((s) => s.id === size)
  return (
    <li className={`plan is-${plan.tone}`}>
      <Art name={plan.slug} icon={iconOf(plan.slug)} />
      <h3>{plan.name}</h3>
      <p className="plan__for">{sized?.for ?? plan.for}</p>
      {plan.sizes ? (
        <div className="plan__sizes" role="group" aria-label="Shop size">
          <i aria-hidden="true" style={{ '--at': plan.sizes.indexOf(sized) }} />
          {plan.sizes.map((s) => <button key={s.id} type="button" aria-pressed={s.id === size} onClick={() => setSize(s.id)}>{s.id}</button>)}
        </div>
      ) : null}
      <ul className="pills">{(sized?.has ?? plan.has).map((h) => <li key={h}>{h}</li>)}</ul>
      <div className={`plan__more ${open ? 'is-open' : ''}`} id={`plan-${plan.slug}`} inert={!open}>
        <ul>{plan.gets.map((g) => <li key={g}><Icon name="check" size={10} />{g}</li>)}</ul>
      </div>
      {full ? null : <button type="button" className="plan__see" aria-expanded={open} aria-controls={`plan-${plan.slug}`} onClick={() => setOpen(!open)}>{open ? 'Show less' : 'What is included'}<Icon name="chevron-down" size={12} /></button>}
      <div className="plan__foot">
        <p className="plan__price">{PRICE_SOON}<small>Monthly, per company</small></p>
        <Btn to={contact} variant="mini" onClick={() => add(plan.slug)} aria-label={`Ask for the ${plan.name} plan`}>Ask</Btn>
      </div>
    </li>
  )
}

export function InAll() {
  return <div className="inall"><strong>In every plan</strong><ul>{IN_ALL.map((t) => <li key={t}><Icon name="check" size={11} />{t}</li>)}</ul></div>
}

export default function Plans() {
  return <ul className="plans__grid">{PLANS.map((p) => <PlanCard key={p.slug} plan={p} />)}</ul>
}
