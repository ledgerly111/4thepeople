import { Link } from 'react-router-dom'
import Title from '../ui/Title'
import Btn from '../ui/Btn'
import Art from '../ui/Art'
import Icon from '../ui/Icon'
import Packages from '../sections/Packages'
import { Marketing, Websites } from '../sections/Services'
import { EinvoicePlans } from '../sections/Einvoice'
import Tags from '../sections/Tags'
import Circuit from '../sections/Circuit'
import Bento from '../sections/Bento'
import Addons from '../sections/Addons'
import Core from '../sections/Core'
import Contact from '../sections/Contact'

const PARTS = [['packages', 'store', 'Business software'], ['websites', 'globe', 'Websites'], ['marketing', 'bullhorn', 'Digital marketing'], ['e-invoicing', 'file-signature', 'E-invoicing'], ['addons', 'puzzle-piece', 'Add-ons']]

export default function ProductsPage() {
  return (
    <>
      <header className="pagehead">
        <div className="hero__art is-l is-orange"><Art name="restaurant" icon="utensils" eager /></div>
        <div className="hero__art is-r is-sky"><Art name="van-sales" icon="truck" eager /></div>
        <Title as="h1" lines={['Our products']} className="title--xl" />
        <p className="hero__sub">Software for your kind of business, a website, and marketing that brings people in. Take one or take them together.</p>
        <nav className="jump" aria-label="On this page">{PARTS.map(([id, icon, name]) => <Link key={id} to={`#${id}`}><Icon name={icon} size={15} />{name}</Link>)}</nav>
      </header>
      <Packages />
      <Websites />
      <Marketing />
      <section id="e-invoicing" className="wrap">
        <div className="addons__head"><Title lines={['Ready for UAE', 'e-invoicing']} /><p className="lede">Three plans that sit on top of any package. Opening soon.</p></div>
        <EinvoicePlans />
        <p className="after"><Btn to="/e-invoicing" variant="line">Dates and what counts</Btn></p>
      </section>
      <Addons />
      <Tags />
      <Circuit />
      <Bento />
      <Core />
      <p className="after"><Btn to="/features" variant="line">Search all the features</Btn></p>
      <Contact />
      <p className="hero__fine is-foot">The films and screens on this site show example figures.</p>
    </>
  )
}
