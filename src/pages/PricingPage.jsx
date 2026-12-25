import { PRICE_LIST } from '../lib/links'
import Art from '../ui/Art'
import Title from '../ui/Title'
import Btn from '../ui/Btn'
import Plans, { InAll, MorePrices } from '../sections/Plans'
import { Bundles } from '../sections/Company'
import { EinvoicePlans } from '../sections/Einvoice'
import { Marketing, Websites } from '../sections/Services'
import Compare from '../sections/Compare'
import Contact from '../sections/Contact'

export default function PricingPage() {
  return (
    <>
      <header className="pagehead">
        <div className="hero__art is-l is-pink"><Art name="price-soon" icon="wallet" eager /></div>
        <div className="hero__art is-r"><Art name="enterprise" icon="building-columns" eager /></div>
        <Title as="h1" lines={['Every price,', 'in one place']} className="title--xl" />
        <p className="hero__sub">Vans are charged by the van and restaurants by the POS and the kitchen. Everything else is by the user, and the first user is in the price.</p>
        <div className="hero__cta"><Btn to="/know-your-prices" icon="dirham">Know your prices</Btn><Btn href={PRICE_LIST} download="4TP price list.pdf" variant="line" icon="file-arrow-down">Price list, PDF</Btn></div>
        <InAll />
      </header>
      <section className="wrap plans"><Plans /><MorePrices /></section>
      <section id="e-invoicing" className="wrap"><Title lines={['Three e-invoicing plans']} /><EinvoicePlans /></section>
      <section className="wrap"><Title lines={['Startup plans']} /><Bundles /></section>
      <Websites />
      <Marketing />
      <section className="wrap compare"><Title lines={['Every feature, package by package']} /><Compare /></section>
      <Contact />
    </>
  )
}
