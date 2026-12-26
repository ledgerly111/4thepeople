import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ADDONS, OFFERS, PACKAGES } from '../data/packages'
import { EINVOICE_INVITE } from '../data/plans'
import { digits, withVat } from '../data/prices'
import { quoteOf } from '../lib/quote'
import Title from '../ui/Title'
import Icon from '../ui/Icon'
import Btn from '../ui/Btn'
import Art from '../ui/Art'
import Money from '../ui/Money'
import { usePlan } from '../lib/plan'
import { useIsPhone } from '../lib/hooks'

const MAIL = 'hello@4tp.ae'
const ENTERPRISE = { slug: 'enterprise', name: 'Enterprise', icon: 'building-columns' }
const EXTRAS = ADDONS.filter((a) => a.slug !== 'e-invoicing')
const UNLIMITED = { slug: EINVOICE_INVITE.slug, name: `E-invoice ${EINVOICE_INVITE.id}`, icon: 'file-signature' } // shown once it is asked about
const SERVICES = [{ slug: 'website', name: 'Website', icon: 'globe' }, { slug: 'marketing', name: 'Digital marketing', icon: 'bullhorn' }]

// The calculator's result, as lines in the email.
const priceText = (q) => [
  '', 'My price from the site (AED, before VAT):',
  ...q.month.map((l) => `- ${l.name}: ${digits(l.amount)} a month`),
  q.monthly ? `Total a month: ${digits(q.monthly)}` : null,
  q.year ? `Software paid for a year: ${digits(q.year)}, saves ${digits(q.saves)}` : null,
  q.yearly ? `Cloud service: ${digits(q.yearly)} a year` : null,
  q.site ? `Website, ${q.site.copy}: ${digits(q.once)} once` : null,
  `First payment: ${digits(q.first)}, with VAT ${digits(withVat(q.first))}`, '',
].filter((l) => l !== null).join('\n')

export default function Contact({ as }) {
  const { picked, toggle, quote, priced, setPriced } = usePlan()
  const [sent, setSent] = useState(false)
  const phone = useIsPhone()
  const sum = priced ? quoteOf(quote) : null

  const onSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const get = (k) => String(data.get(k) || '').trim()
    const names = [...OFFERS, ENTERPRISE, ...SERVICES, UNLIMITED].filter((o) => picked.includes(o.slug)).map((o) => o.name)
    const body = `Name: ${get('name')}\nBusiness: ${get('org')}\nPhone: ${get('phone')}\nInterested in: ${names.join(', ') || 'Not sure yet'}\n${sum ? priceText(sum) : ''}\n${get('message')}`
    window.location.href = `mailto:${MAIL}?subject=${encodeURIComponent('4TP request')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const chip = (o) => (
    <button key={o.slug} type="button" aria-pressed={picked.includes(o.slug)} onClick={() => toggle(o.slug)}><Icon name={picked.includes(o.slug) ? 'check' : o.icon} size={13} />{o.short ?? o.name}</button>
  )

  return (
    <section id="contact" className="contact">
      <div className="contact__art is-lilac">{phone ? <Art name="support" icon="user-tie" /> : <Art name="street" icon="store" wide />}</div>
      <Title as={as} lines={['Tell us what you need']} className="is-center title--lg" />
      <p className="lede is-center">Choose what fits and tell us how to reach you. We will come back with a quote and show you the screens.</p>
      <form className="contact__form" onSubmit={onSubmit}>
        {sum ? (
          <div className="contact__price">
            <div><strong>{sum.name ?? 'Website and marketing'}{sum.users ? `, ${sum.users} ${sum.users === 1 ? 'user' : 'users'}` : ''}</strong><p>{sum.monthly ? <><Money v={sum.monthly} /> a month{sum.once ? ', ' : ''}</> : null}{sum.once ? <>website <Money v={sum.once} /> once</> : null}</p></div>
            <div><Link to="/know-your-prices">Change</Link><button type="button" onClick={() => setPriced(false)}>Remove</button></div>
          </div>
        ) : null}
        <fieldset>
          <legend>Your business</legend>
          <div className="chips">{[...PACKAGES, ENTERPRISE].map(chip)}</div>
        </fieldset>
        <fieldset>
          <legend>Website and marketing</legend>
          <div className="chips">{SERVICES.map(chip)}</div>
        </fieldset>
        <fieldset>
          <legend>Add-ons</legend>
          <div className="chips">{[...EXTRAS, ...(picked.includes(UNLIMITED.slug) ? [UNLIMITED] : [])].map(chip)}</div>
        </fieldset>
        <div className="contact__fields">
          <label><span>Your name</span><input required name="name" autoComplete="name" /></label>
          <label><span>Business</span><input required name="org" autoComplete="organization" /></label>
          <label><span>Phone</span><input required name="phone" type="tel" inputMode="tel" autoComplete="tel" /></label>
          <label className="is-wide"><span>Anything we should know (optional)</span><textarea name="message" rows={3} /></label>
        </div>
        <Btn type="submit" className="btn--wide">Send request</Btn>
        <p className="contact__note" role="status">{sent ? <>Your email app should open with the request ready. If it does not, write to <a href={`mailto:${MAIL}`}>{MAIL}</a>.</> : 'Opens in your email app, so you keep a copy.'}</p>
      </form>
    </section>
  )
}
