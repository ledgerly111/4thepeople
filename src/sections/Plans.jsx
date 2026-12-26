import { useState } from 'react'
import { ASK_EXTRAS, ENTERPRISE_PLAN, IN_ALL, PLANS } from '../data/plans'
import { PACKAGES } from '../data/packages'
import { CLOUD, ENTERPRISE, EXTRA_PRICE, SOFTWARE, USER, YEAR_MONTHS, withVat } from '../data/prices'
import Icon from '../ui/Icon'
import Btn from '../ui/Btn'
import Art from '../ui/Art'
import Money from '../ui/Money'
import { usePlan } from '../lib/plan'

const iconOf = (slug) => PACKAGES.find((o) => o.slug === slug)?.icon ?? 'building-columns'

// What the price of a package counts: users, vans, or POS and kitchen screens.
export function Rate({ slug }) {
  const s = SOFTWARE[slug]
  if (!s.counts) return <ul className="rate"><li><Money v={s.price} /><span>with 1 user</span></li><li><Money v={USER} /><span>each user more</span></li></ul>
  return <ul className="rate">{s.counts.map((c) => <li key={c.id}><Money v={c.price} /><span>each {c.one}{c.users ? ', with 1 user' : ''}</span></li>)}{s.counts.filter((c) => c.then).map((c) => <li key="then"><Money v={c.then.price} /><span>each {c.one} from the {c.then.from}</span></li>)}<li><Money v={USER} /><span>each user more</span></li></ul>
}

// `full` opens the list of what is included and drops the button for it.
export function PlanCard({ plan, full = false }) {
  const [open, setOpen] = useState(full)
  const { add, setBusiness } = usePlan()
  const big = plan.slug === 'enterprise'
  const s = SOFTWARE[plan.slug]
  const from = big ? ENTERPRISE : s.price ?? s.counts[0].price
  return (
    <li className={`plan is-${plan.tone}`}>
      <Art name={plan.slug} icon={iconOf(plan.slug)} />
      <h3>{plan.name}</h3>
      <p className="plan__for">{plan.for}</p>
      <p className="plan__big">{big ? <small>From</small> : null}<Money v={from} /><small>a month{s?.per ? ` for each ${s.per}` : ''}</small></p>
      <p className="plan__vat"><Money v={withVat(from)} /> with VAT</p>
      {big ? <p className="plan__ask">We agree the price with you, for the users, branches and companies you have.</p> : <Rate slug={plan.slug} />}
      <div className={`plan__more ${open ? 'is-open' : ''}`} id={`plan-${plan.slug}`} inert={!open}>
        <ul>{plan.gets.map((g) => <li key={g}><Icon name="check" size={10} />{g}</li>)}</ul>
      </div>
      {full ? null : <button type="button" className="plan__see" aria-expanded={open} aria-controls={`plan-${plan.slug}`} onClick={() => setOpen(!open)}>{open ? 'Show less' : 'What is included'}<Icon name="chevron-down" size={12} /></button>}
      <div className="plan__foot">
        {big ? <Btn to="/contact" className="btn--wide" onClick={() => add('enterprise')}>Ask for a quote</Btn> : <Btn to="/know-your-prices" className="btn--wide" onClick={() => setBusiness(plan.slug)} aria-label={`Work out my price for ${plan.name}`}>Work out my price</Btn>}
      </div>
    </li>
  )
}

export function InAll() {
  return <div className="inall"><strong>With every package</strong><ul>{IN_ALL.map((t) => <li key={t}><Icon name="check" size={11} />{t}</li>)}</ul></div>
}

// Everything with one fixed price, in a list.
export function MorePrices() {
  return (
    <ul className="mprices">
      <li><span><Icon name="layer-group" size={18} /></span><div><strong>Cloud service</strong><small>Hosting, for each company</small></div><p><Money v={CLOUD} /><small>a year</small></p></li>
      <li><span><Icon name="users" size={18} /></span><div><strong>Each user more</strong><small>The same for every package</small></div><p><Money v={USER} /><small>a month</small></p></li>
      <li><span><Icon name="check" size={18} /></span><div><strong>Pay for a year</strong><small>For the software. E-invoicing and marketing stay monthly</small></div><p>2 months free<small>pay for {YEAR_MONTHS}, use 12</small></p></li>
      {EXTRA_PRICE.map((e) => <li key={e.id}><span><Icon name={e.icon} size={18} /></span><div><strong>{e.name}</strong><small>{e.copy}</small></div><p><Money v={e.price} /><small>a month</small></p></li>)}
      {ASK_EXTRAS.map((e) => <li key={e.name}><span><Icon name={e.icon} size={18} /></span><div><strong>{e.name}</strong><small>{e.copy}</small></div><p className="is-ask">Ask us</p></li>)}
    </ul>
  )
}

export default function Plans() {
  return <ul className="plans__grid">{[...PLANS, ENTERPRISE_PLAN].map((p) => <PlanCard key={p.slug} plan={p} />)}</ul>
}
