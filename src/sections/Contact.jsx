import { useState } from 'react'
import { ADDONS, OFFERS, PACKAGES } from '../data/packages'
import Title from '../ui/Title'
import Motes from '../ui/Motes'
import Icon from '../ui/Icon'
import Btn from '../ui/Btn'
import { usePlan } from '../lib/plan'

const MAIL = 'hello@4tp.ae'
const nearShaft = (x) => Math.max(0.06, 1 - Math.abs(x - 0.5) * 4)

export default function Contact() {
  const { picked, toggle } = usePlan()
  const [sent, setSent] = useState(false)

  const onSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const get = (k) => String(data.get(k) || '').trim()
    const names = OFFERS.filter((o) => picked.includes(o.slug)).map((o) => o.name)
    const body = `Name: ${get('name')}\nBusiness: ${get('org')}\nPhone: ${get('phone')}\nPackages: ${names.join(', ') || 'Not sure yet'}\n\n${get('message')}`
    window.location.href = `mailto:${MAIL}?subject=${encodeURIComponent('4TP package request')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const chip = (o) => (
    <button key={o.slug} type="button" aria-pressed={picked.includes(o.slug)} onClick={() => toggle(o.slug)}><Icon name={picked.includes(o.slug) ? 'check' : o.icon} size={13} />{o.short ?? o.name}</button>
  )

  return (
    <section id="contact" className="contact">
      <div className="contact__light" aria-hidden="true"><i /><i /><i /></div>
      <Motes count={70} spread={nearShaft} rise={2.2} />
      <Title lines={['Put your business on 4TP']} className="is-center title--lg" />
      <p className="lede is-center">Choose what fits, tell us how to reach you, and we will come back with a quote and a walk through the screens.</p>
      <form className="contact__form" onSubmit={onSubmit}>
        <fieldset>
          <legend>Packages</legend>
          <div className="chips">{PACKAGES.map(chip)}</div>
        </fieldset>
        <fieldset>
          <legend>Add-ons</legend>
          <div className="chips">{ADDONS.map(chip)}</div>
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
