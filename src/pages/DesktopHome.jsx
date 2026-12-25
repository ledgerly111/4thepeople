import { MARKETING, LOWEST, SITES } from '../data/prices'
import AskByte from '../byte/AskByte'
import { About, Bundles, BusinessGrid, Steps, Together } from '../sections/Company'
import Contact from '../sections/Contact'
import { Deadline } from '../sections/Einvoice'
import Title from '../ui/Title'
import Reveal from '../ui/Reveal'
import Btn from '../ui/Btn'
import Money from '../ui/Money'
import Morning from '../ui/Morning'
import SiteDemo from '../ui/SiteDemo'
import PostsDemo from '../ui/PostsDemo'

// The company: who 4TP is, what it does and how to start. The products have their own page.
export default function DesktopHome() {
  return (
    <>
      <section className="co"><div className="co__in">
        <div className="co__copy">
          <Title as="h1" lines={['Software, website', 'and marketing,', '*from one team*']} className="title--xl" />
          <Reveal as="p" className="hero__sub" delay={250}>4TP is a company in Dubai. We make the software your business runs on, build your website, and run the marketing that brings people to you.</Reveal>
          <Reveal className="hero__cta" delay={360}>
            <Btn to="/know-your-prices" icon="dirham">Know your prices</Btn>
            <Btn to="/products" variant="line">See the products</Btn>
          </Reveal>
        </div>
        <Together />
      </div></section>

      <section id="services" className="wrap does">
        <Title lines={['What we do']} />
        <div className="does__grid">
          <Reveal className="does__soft is-lilac">
            <div><h3>Business software</h3><p>Eight packages, one for each kind of business. The counter, the stock, the staff and the accounts are on the same system.</p>
              <div className="does__foot"><p>From <Money v={LOWEST} /> a month</p><Btn to="/products" variant="mini">Products</Btn></div></div>
            <Morning shape="tilt" />
          </Reveal>
          <Reveal className="does__site is-sky" delay={90}>
            <h3>Websites</h3><p>In English and Arabic, made for phones, with a WhatsApp button.</p>
            <SiteDemo />
            <div className="does__foot"><p>From <Money v={SITES[0].price} />, paid once</p><Btn to="/products#websites" variant="mini">Websites</Btn></div>
          </Reveal>
          <Reveal className="does__mark is-pink">
            <div><h3>Digital marketing</h3><p>Posts, short videos, Google and one ad campaign every month, so people nearby know you are there.</p>
              <div className="does__foot"><p><Money v={MARKETING} /> a month</p><Btn to="/products#marketing" variant="mini">Marketing</Btn></div></div>
            <PostsDemo />
          </Reveal>
        </div>
      </section>

      <AskByte />

      <section id="startup" className="wrap">
        <div className="addons__head"><Title lines={['Take one,', 'or take it together']} /><p className="lede">Starting a business? The Startup plans put the software, the website and the marketing on one bill.</p></div>
        <Bundles />
      </section>

      <About />

      <section className="wrap">
        <Title lines={['How it works']} className="is-center" />
        <Steps />
      </section>

      <section id="packages" className="wrap">
        <div className="addons__head"><Title lines={['What do you run?']} /><p className="lede">Open your business to see its screens, its tools and its price.</p></div>
        <BusinessGrid />
        <Deadline />
      </section>
      <Contact />
    </>
  )
}
