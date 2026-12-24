import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ADDONS, CORE, PACKAGES } from '../data/packages'
import Art from '../ui/Art'
import Btn from '../ui/Btn'
import Icon from '../ui/Icon'
import PickButton from '../ui/PickButton'
import { fetchLater } from '../ui/pictures'
import { AddonCard } from '../sections/Addons'
import BusinessRow from './BusinessRow'
import Live from './Live'
import { usePlan } from '../lib/plan'

const POPS = ['Table 4 paid', 'Van 3 at stop 2', 'Stock moved']

export default function PhoneHome() {
  const { business: slug, setBusiness } = usePlan()
  const pkg = PACKAGES.find((p) => p.slug === slug)
  useEffect(() => fetchLater(PACKAGES.map((p) => p.slug)), [])

  return (
    <div className="ph">
      <section className="ph__hero is-lilac">
        <h1>Every counter, one system</h1>
        <p>Business software for UAE shops, kitchens, vans, sites and typing centres.</p>
        <div className="ph__art">
          <Art name="street" icon="store" wide eager />
          {POPS.map((t, i) => <span key={t} className={`ph__pop is-${i + 1}`} style={{ '--i': i }} aria-hidden="true"><i><Icon name="check" size={9} /></i>{t}</span>)}
        </div>
        <Btn to="/plans" className="btn--wide">See the plans</Btn>
      </section>

      <section id="packages" className="ph__pick">
        <h2>What do you run?</h2>
        <BusinessRow items={PACKAGES} slug={slug} onPick={setBusiness} />
        <div key={slug} className={`ph__set is-${pkg.tone}`}>
          <Link to={`/${slug}`} className="ph__card">
            <Art name={slug} icon={pkg.icon} eager />
            <strong>{pkg.name}</strong>
            <span className="ph__line">{pkg.line}</span>
            <small>{pkg.modules.length} tools</small>
            <i className="go"><Icon name="arrow-right" size={14} /></i>
          </Link>
          <Live slug={slug} />
        </div>
        <div className="ph__add"><PickButton slug={slug} /><small>Example figures</small></div>
      </section>

      <Link to="/e-invoicing" className="ph__einv is-yellow">
        <Art name="deadline" icon="clock" />
        <h2>E-invoicing starts 1 July 2027</h2>
        <p>200 a month come with every plan.</p>
        <i className="go"><Icon name="arrow-right" size={14} /></i>
      </Link>

      <section id="addons" className="ph__addons">
        <h2>Add what you need</h2>
        <ul className="swipe">{ADDONS.filter((a) => a.slug !== 'e-invoicing').map((a) => <AddonCard key={a.slug} addon={a} />)}</ul>
      </section>

      <section className="ph__core">
        <h2>In every package</h2>
        <ul className="rows">{CORE.map((c) => <li key={c.name}><span className="rows__dot"><Icon name={c.icon} size={18} /></span><span><strong>{c.name}</strong><small>{c.copy}</small></span></li>)}</ul>
        <Btn to="/features" variant="line" className="btn--wide">All the features</Btn>
      </section>
    </div>
  )
}
