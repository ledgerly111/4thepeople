import { MARKETING_ADS, MARKETING_GETS, WEBSITE_GETS } from '../data/company'
import { MARKETING, MARKETING_ALONE, SITES, SITE_YEAR } from '../data/prices'
import Title from '../ui/Title'
import Icon from '../ui/Icon'
import Btn from '../ui/Btn'
import Money from '../ui/Money'
import SiteDemo from '../ui/SiteDemo'
import PostsDemo from '../ui/PostsDemo'
import { usePlan } from '../lib/plan'

const Ticks = ({ items }) => <ul className="svc__ticks">{items.map((g) => <li key={g}><Icon name="check" size={12} />{g}</li>)}</ul>

export function Websites() {
  const { setQuote } = usePlan()
  return (
    <section id="websites" className="wrap svc">
      <div className="svc__top">
        <div><Title lines={['A website', 'you pay for once']} /><p className="lede">People look you up before they visit. We write it, build it and put it online, in the languages your customers read.</p><Ticks items={WEBSITE_GETS} /></div>
        <div className="svc__show is-sky"><SiteDemo /></div>
      </div>
      <ul className="svc__sizes">
        {SITES.map((s) => <li key={s.id} className="is-sky"><h3>Up to {s.pages} pages</h3><p>{s.copy.split(', ').slice(1).join(', ').replace(/^i/, 'I')}</p><p className="svc__price"><Money v={s.price} /><small>once</small></p><Btn to="/know-your-prices" variant="mini" onClick={() => setQuote({ site: s.id })} aria-label={`Add the ${s.pages}-page website to my price`}>Add</Btn></li>)}
      </ul>
      <p className="pnote">From the second year, the domain, hosting and email are <Money v={SITE_YEAR} /> a year. Prices are before 5% VAT.</p>
    </section>
  )
}

export function Marketing() {
  const { setQuote } = usePlan()
  return (
    <section id="marketing" className="wrap svc">
      <div className="svc__top is-turned">
        <div className="svc__show is-pink"><PostsDemo /></div>
        <div><Title lines={['Marketing,', 'done for you']} /><p className="lede">Every month we make the posts, look after your place on Google and run one campaign.</p><Ticks items={MARKETING_GETS} />
          <p className="svc__price"><Money v={MARKETING} /><small>a month with any 4TP package</small></p><p className="pnote">On its own it is <Money v={MARKETING_ALONE} /> a month. {MARKETING_ADS}</p>
          <Btn to="/know-your-prices" onClick={() => setQuote({ marketing: true })}>Add to my price</Btn></div>
      </div>
    </section>
  )
}
