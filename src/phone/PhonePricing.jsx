import { useState } from 'react'
import { PACKAGES } from '../data/packages'
import { ENTERPRISE_PLAN, PLANS } from '../data/plans'
import { PRICE_LIST } from '../lib/links'
import Art from '../ui/Art'
import Btn from '../ui/Btn'
import Icon from '../ui/Icon'
import Compare from '../sections/Compare'
import { Bundles } from '../sections/Company'
import { EinvoicePlans } from '../sections/Einvoice'
import { MorePrices, PlanCard } from '../sections/Plans'
import { Marketing, Websites } from '../sections/Services'
import { usePlan } from '../lib/plan'
import BusinessRow from './BusinessRow'

const ALL = [...PACKAGES, { slug: 'enterprise', name: 'Enterprise', icon: 'building-columns' }]

// One package at a time, so nobody scrolls past eight prices that are not theirs.
export default function PhonePricing() {
  const { business, setBusiness } = usePlan()
  const [slug, setSlug] = useState(business)
  const [all, setAll] = useState(false)
  const pick = (s) => { setSlug(s); if (s !== 'enterprise') setBusiness(s) }
  return (
    <>
      <div className="ph">
        <header className="ph__head is-pink">
          <Art name="price-soon" icon="wallet" eager />
          <h1>Every price</h1>
          <p>Vans are charged by the van, restaurants by the POS and the kitchen, and everything else by the user.</p>
          <div className="ph__two"><Btn to="/know-your-prices" variant="mini" icon="dirham">Know your prices</Btn><Btn href={PRICE_LIST} download="4TP price list.pdf" variant="mini" className="btn--line" icon="file-arrow-down">PDF</Btn></div>
        </header>
        <section className="ph__plan">
          <h2>What do you run?</h2>
          <BusinessRow items={ALL} slug={slug} onPick={pick} />
          <ul key={slug} className="ph__set"><PlanCard plan={slug === 'enterprise' ? ENTERPRISE_PLAN : PLANS.find((p) => p.slug === slug)} full /></ul>
          {all ? <Compare mine={slug} /> : null}
          <button type="button" className={`feats__more ${all ? 'is-open' : ''}`} aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Close the feature list' : 'Compare every feature'}<Icon name="chevron-down" size={12} /></button>
        </section>
        <section><h2>On top of any package</h2><MorePrices /></section>
        <section id="e-invoicing"><h2>E-invoicing plans</h2><EinvoicePlans /></section>
        <section className="ph__bundles"><h2>Startup plans</h2><Bundles row /></section>
      </div>
      <Websites />
      <Marketing />
      <div className="ph__gap" />
    </>
  )
}
