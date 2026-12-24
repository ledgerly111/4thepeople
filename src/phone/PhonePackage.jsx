import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PACKAGES, TYPING_SERVICES } from '../data/packages'
import { PLANS, PRICE_SOON } from '../data/plans'
import Scene from '../scenes/Scene'
import Art from '../ui/Art'
import Btn from '../ui/Btn'
import Icon from '../ui/Icon'
import { usePlan } from '../lib/plan'

const FIRST = 6

// Picture on the colour of the business, with the details on a white sheet over it.
export default function PhonePackage({ pkg }) {
  const [all, setAll] = useState(false)
  const { add } = usePlan()
  const plan = PLANS.find((p) => p.slug === pkg.slug)
  const custom = pkg.slug === 'custom-software'
  const tools = all ? pkg.modules : pkg.modules.slice(0, FIRST)
  return (
    <div className={`pp is-${pkg.tone}`}>
      <div className="pp__top"><Art name={pkg.slug} icon={pkg.icon} eager /></div>
      <div className="pp__sheet">
        <span className="pp__grab" aria-hidden="true" />
        <h1>{pkg.name}</h1>
        <p className="pp__intro">{pkg.intro}</p>
        {plan ? <ul className="pills">{(plan.has ?? plan.sizes.map((s) => s.id)).map((h) => <li key={h}>{h}</li>)}</ul> : null}
        <Btn to="/contact" className="btn--wide" onClick={() => add(pkg.slug)}>{custom ? 'Start a brief' : plan ? 'Ask for this plan' : 'Ask for it'}</Btn>
        {plan ? <p className="pp__price">{PRICE_SOON}. Monthly, per company.</p> : null}

        <div className="pp__scene"><Scene name={pkg.scene} label={`Example of the ${pkg.name} screens in 4TP`} /></div>

        {pkg.slug === 'typing-center-erp' ? (
          <section><h2>Services your counter can run</h2><ul className="pp__tags">{TYPING_SERVICES.map((s) => <li key={s}>{s}</li>)}</ul></section>
        ) : null}

        <section className="pp__day">
          <h2>{pkg.dayTitle}</h2>
          <ol className="swipe">
            {pkg.steps.map((s, i) => <li key={s.id}><b>{i + 1}</b><h3>{s.name}</h3><p>{s.copy}</p></li>)}
          </ol>
        </section>

        <section id="inside">
          <h2>{custom ? 'What you get' : `${pkg.modules.length} tools inside`}</h2>
          <ul className="rows">{tools.map((m) => <li key={m.name}><span className="rows__dot"><Icon name="check" size={13} /></span><span><strong>{m.name}</strong><small>{m.copy}</small></span></li>)}</ul>
          {pkg.modules.length > FIRST ? <button type="button" className={`feats__more ${all ? 'is-open' : ''}`} aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${pkg.modules.length}`}<Icon name="chevron-down" size={12} /></button> : null}
        </section>

        <section>
          <h2>Other packages</h2>
          <div className="swipe pp__others">
            {PACKAGES.filter((p) => p.slug !== pkg.slug).map((p) => <Link key={p.slug} to={`/${p.slug}`} className={`is-${p.tone}`}><Icon name={p.icon} size={22} /><strong>{p.short ?? p.name}</strong></Link>)}
          </div>
        </section>
      </div>
    </div>
  )
}
