import { useState } from 'react'
import { ADDONS, OFFERS, PACKAGES } from '../data/packages'
import { EINVOICE, PLANS } from '../data/plans'
import Title from '../ui/Title'
import Icon from '../ui/Icon'
import Btn from '../ui/Btn'
import Art from '../ui/Art'
import { usePlan } from '../lib/plan'
import { useIsPhone } from '../lib/hooks'

const MAIL = 'hello@4tp.ae'
const ENTERPRISE = { slug: 'enterprise', name: 'Enterprise', icon: 'building-columns' }
const EXTRAS = ADDONS.filter((a) => a.slug !== 'e-invoicing')
const SIZES = PLANS.find((p) => p.slug === 'retail').sizes

export default function Contact({ as }) {
  const { picked, toggle, size, setSize, einvoice, setEinvoice } = usePlan()
  const [sent, setSent] = useState(false)
  const phone = useIsPhone()

  const onSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const get = (k) => String(data.get(k) || '').trim()
    const names = [...OFFERS, ENTERPRISE].filter((o) => picked.includes(o.slug)).map((o) => (o.slug === 'retail' ? `${o.name} ${size}` : o.name))
    const body = `Name: ${get('name')}\nBusiness: ${get('org')}\nPhone: ${get('phone')}\nPlans: ${names.join(', ') || 'Not sure yet'}\nE-invoicing: E-invoice ${einvoice}\n\n${get('message')}`
    window.location.href = `mailto:${MAIL}?subject=${encodeURIComponent('4TP plan request')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const chip = (o) => (
    <button key={o.slug} type="button" aria-pressed={picked.includes(o.slug)} onClick={() => toggle(o.slug)}><Icon name={picked.includes(o.slug) ? 'check' : o.icon} size={13} />{o.short ?? o.name}</button>
  )
  const oneOf = (all, on, set) => all.map((o) => <button key={o.id} type="button" aria-pressed={o.id === on} onClick={() => set(o.id)}>{o.id}</button>)

  return (
    <section id="contact" className="contact">
      <div className="contact__art is-lilac">{phone ? <Art name="support" icon="user-tie" /> : <Art name="street" icon="store" wide />}</div>
      <Title as={as} lines={['Put your business on 4TP']} className="is-center title--lg" />
      <p className="lede is-center">Choose what fits, tell us how to reach you, and we will come back with a quote and a walk through the screens.</p>
      <form className="contact__form" onSubmit={onSubmit}>
        <fieldset>
          <legend>Your business</legend>
          <div className="chips">{[...PACKAGES, ENTERPRISE].map(chip)}</div>
        </fieldset>
        {picked.includes('retail') ? (
          <fieldset><legend>Shop size</legend><div className="chips">{oneOf(SIZES, size, setSize)}</div></fieldset>
        ) : null}
        <fieldset>
          <legend>E-invoicing <small>Base comes with every plan</small></legend>
          <div className="chips">{oneOf(EINVOICE, einvoice, setEinvoice)}</div>
        </fieldset>
        <fieldset>
          <legend>Add-ons</legend>
          <div className="chips">{EXTRAS.map(chip)}</div>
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
