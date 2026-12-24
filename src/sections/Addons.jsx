import { Link } from 'react-router-dom'
import { ADDONS } from '../data/packages'
import Title from '../ui/Title'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import PickButton from '../ui/PickButton'

export default function Addons() {
  return (
    <section id="addons" className="wrap addons">
      <div className="addons__head">
        <Title lines={['Add what you need']} />
        <p className="lede">These sit on top of any package, or start on their own.</p>
      </div>
      <ul className="addons__row">
        {ADDONS.map((a, i) => (
          <Reveal as="li" key={a.slug} className="addon" delay={(i % 3) * 70}>
            <span className="addon__icon"><Icon name={a.icon} size={20} /></span>
            <h3>{a.name}</h3>
            <p>{a.line}</p>
            <div className="addon__foot">
              <PickButton slug={a.slug} />
              {a.page ? <Link to={`/${a.slug}`} className="more">Details <Icon name="arrow-right" size={12} /></Link> : null}
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
