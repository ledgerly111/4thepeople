import Title from '../ui/Title'
import { Deadline, EinvoicePlans, Trip, WhatCounts } from '../sections/Einvoice'
import Contact from '../sections/Contact'
import { useIsPhone } from '../lib/hooks'

export default function EinvoicePage() {
  const phone = useIsPhone()
  return (
    <>
      <header className="pagehead">
        <Title as="h1" lines={['E-invoicing', 'for the UAE']} className="title--xl" />
        <p className="hero__sub">Make the invoice in 4TP as you do today. It goes out as an e-invoice through your accredited service provider. Three plans, opening soon.</p>
      </header>
      <section className="wrap einvoice">
        <Trip />
        <EinvoicePlans />
        <Deadline />
        <WhatCounts />
      </section>
      {phone ? null : <Contact />}
    </>
  )
}
