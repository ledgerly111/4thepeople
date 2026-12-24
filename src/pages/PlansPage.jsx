import { EXTRAS } from '../data/plans'
import Art from '../ui/Art'
import Title from '../ui/Title'
import Icon from '../ui/Icon'
import Btn from '../ui/Btn'
import Plans, { InAll } from '../sections/Plans'
import Compare from '../sections/Compare'
import Contact from '../sections/Contact'

export default function PlansPage() {
  return (
    <>
      <header className="pagehead">
        <div className="hero__art is-l is-pink"><Art name="price-soon" icon="wallet" eager /></div>
        <div className="hero__art is-r"><Art name="enterprise" icon="building-columns" eager /></div>
        <Title as="h1" lines={['Pick your plan']} className="title--xl" />
        <p className="hero__sub">One monthly subscription for each company, not for each person. We will announce the prices soon. Ask now and we will come back to you with yours.</p>
        <InAll />
      </header>
      <section className="wrap plans"><Plans /></section>
      <section className="wrap morefor is-yellow">
        <div><h2>Send a lot of company invoices?</h2><p>Every plan starts with 200 e-invoices a month. Move up to Plus or Ultra when you need more.</p></div>
        <Btn to="/e-invoicing">E-invoicing plans</Btn>
      </section>
      <section className="wrap compare">
        <Title lines={['Every feature, plan by plan']} />
        <Compare />
      </section>
      <section className="wrap extras">
        <h2>Extras you can add</h2>
        <ul>{EXTRAS.map((e) => <li key={e.name}><span><Icon name={e.icon} size={19} /></span><span><strong>{e.name}</strong><small>{e.copy}</small></span></li>)}</ul>
      </section>
      <Contact />
    </>
  )
}
