import Hero from '../sections/Hero'
import Tags from '../sections/Tags'
import Circuit from '../sections/Circuit'
import Packages from '../sections/Packages'
import Bento from '../sections/Bento'
import Addons from '../sections/Addons'
import Core from '../sections/Core'
import Features from '../sections/Features'
import Contact from '../sections/Contact'
import Plans from '../sections/Plans'
import { Deadline, EinvoicePlans } from '../sections/Einvoice'
import Title from '../ui/Title'
import Btn from '../ui/Btn'

export default function DesktopHome() {
  return (
    <>
      <Hero />
      <Packages />
      <Tags />
      <Circuit />
      <Bento />
      <section id="plans" className="wrap">
        <div className="addons__head"><Title lines={['One plan for', 'each business']} /><p className="lede">A monthly subscription for each company. We will announce the prices soon.</p></div>
        <Plans />
        <p className="after"><Btn to="/plans" variant="line">Compare every feature</Btn></p>
      </section>
      <section id="e-invoicing" className="wrap">
        <div className="addons__head"><Title lines={['Ready for UAE', 'e-invoicing']} /><p className="lede">Base comes with every plan. Move up when you send more.</p></div>
        <EinvoicePlans />
        <Deadline />
      </section>
      <Addons />
      <Core />
      <Features />
      <Contact />
    </>
  )
}
