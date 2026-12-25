import { Link } from 'react-router-dom'
import { ADDONS, CORE, PACKAGES } from '../data/packages'
import { fromPrice } from '../data/prices'
import Art from '../ui/Art'
import Btn from '../ui/Btn'
import Icon from '../ui/Icon'
import Money from '../ui/Money'
import { perWhat } from '../lib/quote'
import { Marketing, Websites } from '../sections/Services'
import { AddonCard } from '../sections/Addons'

export default function PhoneProducts() {
  return (
    <>
      <div className="ph">
        <header className="ph__head is-lilac">
          <Art name="custom-software" icon="layer-group" eager />
          <h1>Our products</h1>
          <p>Software for your kind of business, a website, and marketing that brings people in.</p>
        </header>
        <section id="packages" className="ph__prods">
          <h2>Business software</h2>
          <ul>{PACKAGES.map((p, i) => (
            <li key={p.slug} style={{ '--i': i }}><Link to={p.to} className={`is-${p.tone}`}><Art name={p.slug} icon={p.icon} eager={i < 4} /><span><strong>{p.name}</strong><small><Money v={fromPrice(p.slug)} /> {perWhat(p.slug)}</small></span><i className="go"><Icon name="arrow-right" size={13} /></i></Link></li>
          ))}</ul>
          <Btn to="/know-your-prices" icon="dirham" className="btn--wide">Know your prices</Btn>
        </section>
      </div>
      <Websites />
      <Marketing />
      <div className="ph is-after">
        <Link to="/e-invoicing" className="ph__einv is-yellow"><Art name="einvoice-base" icon="file-signature" /><h2>UAE e-invoicing</h2><p>Three plans that sit on top of any package.</p><i className="go"><Icon name="arrow-right" size={14} /></i></Link>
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
    </>
  )
}
