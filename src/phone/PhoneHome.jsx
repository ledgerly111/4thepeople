import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PACKAGES } from '../data/packages'
import { EINVOICE_PRICE, fromPrice, LOWEST, MARKETING, SITES } from '../data/prices'
import Art from '../ui/Art'
import Btn from '../ui/Btn'
import Icon from '../ui/Icon'
import Film from '../ui/Film'
import Money from '../ui/Money'
import Morning from '../ui/Morning'
import SiteDemo from '../ui/SiteDemo'
import PostsDemo from '../ui/PostsDemo'
import { About, Bundles, Steps, Together } from '../sections/Company'
import { coverOf } from '../ui/films'
import { fetchLater } from '../ui/pictures'
import { FILMS } from '../data/films'
import BusinessRow from './BusinessRow'
import AskByte from '../byte/AskByte'
import { usePlan } from '../lib/plan'
import { perWhat } from '../lib/quote'

// The company in a few short screens: what it does, for whom, for how much, and who it is.
export default function PhoneHome() {
  const { business: slug, setBusiness } = usePlan()
  const pkg = PACKAGES.find((p) => p.slug === slug)
  useEffect(() => fetchLater(PACKAGES.map((p) => coverOf(p.slug, 'square'))), [])

  return (
    <div className="ph">
      <section className="ph__hero">
        <h1>Software, website and marketing, from one team</h1>
        <p>4TP is a company in Dubai. We make what your business runs on, and bring people to it.</p>
        <Btn to="/know-your-prices" icon="dirham" className="btn--wide">Know your prices</Btn>
        <Together />
      </section>

      <section id="services" className="ph__does">
        <h2>What we do</h2>
        <article className="is-lilac"><h3>Business software</h3><p>One package for each kind of business, with the accounts behind it.</p><Morning shape="square" /><div className="does__foot"><p>From <Money v={LOWEST} /> a month</p><Btn to="/products" variant="mini">Products</Btn></div></article>
        <article className="is-sky"><h3>Websites</h3><p>In English and Arabic, made for phones, with a WhatsApp button.</p><SiteDemo /><div className="does__foot"><p>From <Money v={SITES[0].price} />, once</p><Btn to="/products#websites" variant="mini">Websites</Btn></div></article>
        <article className="is-pink"><h3>Digital marketing</h3><p>Posts, short videos, Google and one ad campaign every month.</p><PostsDemo /><div className="does__foot"><p><Money v={MARKETING} /> a month</p><Btn to="/products#marketing" variant="mini">Marketing</Btn></div></article>
      </section>

      <AskByte />

      <section id="packages" className="ph__pick">
        <h2>What do you run?</h2>
        <BusinessRow items={PACKAGES} slug={slug} onPick={setBusiness} />
        <article key={slug} className={`ph__card is-${pkg.tone}`}>
          <Film name={slug} shape="square" seconds={FILMS[slug].seconds} still={FILMS[slug].still} label={`3D film of ${pkg.name} with 4TP`} />
          <Link to={`/${slug}`}>
            <strong>{pkg.name}</strong>
            <span>{pkg.line}</span>
            <small><Money v={fromPrice(slug)} /> {perWhat(slug)}</small>
            <i className="go"><Icon name="arrow-right" size={14} /></i>
          </Link>
        </article>
        <p className="ph__eg">The films show example figures.</p>
      </section>

      <section id="startup" className="ph__bundles">
        <h2>Take one, or take it together</h2>
        <Bundles row />
      </section>

      <About />

      <section className="ph__how">
        <h2>How it works</h2>
        <Steps />
      </section>

      <Link to="/e-invoicing" className="ph__einv is-yellow">
        <Art name="deadline" icon="clock" />
        <h2>E-invoicing starts 1 July 2027</h2>
        <p>Three plans, from <Money v={EINVOICE_PRICE.Light} /> a month.</p>
        <i className="go"><Icon name="arrow-right" size={14} /></i>
      </Link>
    </div>
  )
}
