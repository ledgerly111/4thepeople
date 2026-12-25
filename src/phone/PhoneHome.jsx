import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ADDONS, CORE, PACKAGES } from '../data/packages'
import Art from '../ui/Art'
import Btn from '../ui/Btn'
import Icon from '../ui/Icon'
import PickButton from '../ui/PickButton'
import Film from '../ui/Film'
import Morning from '../ui/Morning'
import { coverOf } from '../ui/films'
import { fetchLater } from '../ui/pictures'
import { FILMS } from '../data/films'
import { AddonCard } from '../sections/Addons'
import BusinessRow from './BusinessRow'
import { usePlan } from '../lib/plan'

export default function PhoneHome() {
  const { business: slug, setBusiness } = usePlan()
  const pkg = PACKAGES.find((p) => p.slug === slug)
  useEffect(() => fetchLater(PACKAGES.map((p) => coverOf(p.slug, 'square'))), [])

  return (
    <div className="ph">
      <section className="ph__hero is-lilac">
        <h1>Every counter, one system</h1>
        <p>Business software for UAE shops, kitchens, vans, sites and typing centres.</p>
        <Morning shape="square" eager />
        <Btn to="/plans" className="btn--wide">See the plans</Btn>
      </section>

      <section id="packages" className="ph__pick">
        <h2>What do you run?</h2>
        <BusinessRow items={PACKAGES} slug={slug} onPick={setBusiness} />
        <article key={slug} className={`ph__card is-${pkg.tone}`}>
          <Film name={slug} shape="square" seconds={FILMS[slug].seconds} still={FILMS[slug].still} eager label={`3D film of ${pkg.name} with 4TP`} />
          <Link to={`/${slug}`}>
            <strong>{pkg.name}</strong>
            <span>{pkg.line}</span>
            <small>{pkg.modules.length} tools</small>
            <i className="go"><Icon name="arrow-right" size={14} /></i>
          </Link>
        </article>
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
