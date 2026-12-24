import { useState } from 'react'
import { PACKAGES } from '../data/packages'
import { COMPARE_PLANS, EXTRAS, PLANS } from '../data/plans'
import Art from '../ui/Art'
import Btn from '../ui/Btn'
import Icon from '../ui/Icon'
import Compare from '../sections/Compare'
import { InAll, PlanCard } from '../sections/Plans'
import { usePlan } from '../lib/plan'
import BusinessRow from './BusinessRow'

const ALL = [...PACKAGES, { slug: 'enterprise', name: 'Enterprise', icon: 'building-columns' }]

// One plan at a time, so nobody scrolls past eight plans that are not theirs.
export default function PhonePlans() {
  const { business, setBusiness } = usePlan()
  const [slug, setSlug] = useState(business)
  const [all, setAll] = useState(false)
  const pick = (s) => { setSlug(s); if (s !== 'enterprise') setBusiness(s) }
  return (
    <div className="ph">
      <header className="ph__head is-pink">
        <Art name="price-soon" icon="wallet" eager />
        <h1>Pick your plan</h1>
        <p>One monthly subscription for each company, not for each person. Prices will be announced soon.</p>
      </header>
      <section className="ph__plan">
        <h2>What do you run?</h2>
        <BusinessRow items={ALL} slug={slug} onPick={pick} />
        <ul key={slug} className="ph__set"><PlanCard plan={PLANS.find((p) => p.slug === slug)} full /></ul>
        {COMPARE_PLANS.includes(slug) ? (
          <>
            {all ? <Compare only={slug} /> : null}
            <button type="button" className={`feats__more ${all ? 'is-open' : ''}`} aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Close the feature list' : 'Check every feature'}<Icon name="chevron-down" size={12} /></button>
          </>
        ) : null}
      </section>
      <section className="ph__every is-lilac"><InAll /></section>
      <section className="morefor is-yellow">
        <div><h2>Send a lot of company invoices?</h2><p>Every plan starts with 200 e-invoices a month. Move up to Plus or Ultra when you need more.</p></div>
        <Btn to="/e-invoicing">E-invoicing plans</Btn>
      </section>
      <section className="ph__core">
        <h2>Extras you can add</h2>
        <ul className="rows">{EXTRAS.map((e) => <li key={e.name}><span className="rows__dot"><Icon name={e.icon} size={18} /></span><span><strong>{e.name}</strong><small>{e.copy}</small></span></li>)}</ul>
      </section>
    </div>
  )
}
