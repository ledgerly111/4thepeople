import { Link } from 'react-router-dom'
import { ADDONS } from '../data/packages'
import Title from '../ui/Title'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import Art from '../ui/Art'
import PickButton from '../ui/PickButton'
import Money from '../ui/Money'
import { EINVOICE_PRICE } from '../data/prices'

export function AddonCard({ addon: a, ...rest }) {
  return (
    <Reveal as="li" className={`addon is-${a.tone}`} {...rest}>
      <Art name={a.slug === 'e-invoicing' ? 'einvoice-base' : a.slug} icon={a.icon} />
      <h3>{a.name}</h3>
      <p>{a.line}</p>
      <div className="addon__foot">
        {a.slug === 'e-invoicing' ? <span>Three plans, from <Money v={EINVOICE_PRICE.Light} /> a month</span> : <PickButton slug={a.slug} />}
        {a.to ? <Link to={a.to} className="go" aria-label={`${a.name} details`}><Icon name="arrow-right" size={14} /></Link> : null}
      </div>
    </Reveal>
  )
}

export default function Addons() {
  return (
    <section id="addons" className="wrap addons">
      <div className="addons__head">
        <Title lines={['Add what you need']} />
        <p className="lede">These sit on top of any package, or start on their own.</p>
      </div>
      <ul className="addons__row">{ADDONS.map((a, i) => <AddonCard key={a.slug} addon={a} delay={(i % 3) * 70} />)}</ul>
    </section>
  )
}
