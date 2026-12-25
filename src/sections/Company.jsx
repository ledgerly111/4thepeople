import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PACKAGES, PAGES } from '../data/packages'
import { BUNDLES, STEPS } from '../data/company'
import { fromPrice, LOWEST, MARKETING, SITES, STARTUP_MONTHS } from '../data/prices'
import Title from '../ui/Title'
import Reveal from '../ui/Reveal'
import Btn from '../ui/Btn'
import Art from '../ui/Art'
import Icon from '../ui/Icon'
import Money from '../ui/Money'
import PriceNote from '../ui/PriceNote'
import { usePlan } from '../lib/plan'
import { perWhat } from '../lib/quote'
import { reducedMotion, useInView } from '../lib/hooks'

// Why the three belong together: a customer sees the post, opens the website and buys.
const STORY = [['bullhorn', 'pink', 'Marketing', 'Someone nearby sees your post'], ['globe', 'sky', 'Website', 'They open your website and call'], ['cash-register', 'mint', 'Software', <>They buy, and <Money v={68.5} /> is in your books</>]]
export function Together() {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const [at, setAt] = useState(0)
  useEffect(() => {
    if (!inView || reducedMotion()) return undefined
    const timer = setInterval(() => setAt((i) => (i + 1) % STORY.length), 2300)
    return () => clearInterval(timer)
  }, [inView])
  return (
    <div ref={ref} className="tog">
      <Art name="street" icon="store" wide eager />
      <ol>{STORY.map(([icon, tone, name, line], i) => <li key={name} className={`is-${tone} ${i === at ? 'is-now' : ''}`}><i><Icon name={icon} size={17} /></i><span><strong>{name}</strong><small>{line}</small></span></li>)}</ol>
    </div>
  )
}

const PRICE = {
  Software: { month: LOWEST },
  Startup: { month: LOWEST, once: SITES[0].price },
  'Startup Premium': { month: LOWEST + MARKETING, once: SITES[0].price },
}
export function Bundles({ row = false }) {
  const { setQuote } = usePlan()
  return (
    <>
      <ul className={row ? 'bundles swipe' : 'bundles'}>
        {BUNDLES.map((b) => (
          <li key={b.id} className={`bundle is-${b.tone}`}>
            <Art name={b.art} icon={b.icon} />
            <h3>{b.id}</h3>
            <p className="bundle__line">{b.line}</p>
            <p className="bundle__price"><small>From</small><Money v={PRICE[b.id].month} /><small>a month</small></p>
            <p className="bundle__once">{PRICE[b.id].once ? <>and the website from <Money v={PRICE[b.id].once} />, once</> : 'No website to pay for'}</p>
            <ul>{b.gets.map((g) => <li key={g}><Icon name="check" size={11} />{g}</li>)}</ul>
            <Btn to="/know-your-prices" className="btn--wide" onClick={() => setQuote(b.set)}>See my price</Btn>
          </li>
        ))}
      </ul>
      <PriceNote>The two Startup plans run for at least {STARTUP_MONTHS} months.</PriceNote>
    </>
  )
}

const TOOLS = PAGES.filter((p) => p.slug !== 'custom-software').reduce((n, p) => n + p.modules.length, 0)
const FACTS = [['3', 'services', 'Software, websites and marketing'], [String(PACKAGES.length), 'packages', 'One for each kind of business'], [String(TOOLS), 'tools', 'Counted across the packages and add-ons'], ['2', 'languages', 'BYTE and your website, in English and Arabic']]
export function About() {
  return (
    <section id="about" className="about">
      <div className="about__in">
        <div className="about__copy">
          <Title lines={['We are', '4 The People']} />
          <p>That is what 4TP stands for. We are a company in Dubai, and we look after the working side of small and growing businesses: the counter, the stock, the accounts, the website and the posts that bring people in.</p>
          <p>Most owners buy these from three or four different companies. With us it is one team and one bill, and you talk to the same people whenever something has to change.</p>
          <Btn to="/contact">Talk to us</Btn>
        </div>
        <dl className="about__facts">{FACTS.map(([n, unit, copy], i) => <Reveal key={unit} delay={i * 80}><dt><b>{n}</b> {unit}</dt><dd>{copy}</dd></Reveal>)}</dl>
      </div>
    </section>
  )
}

export function Steps() {
  return (
    <ol className="steps">
      {STEPS.map((s, i) => <Reveal as="li" key={s.name} delay={i * 90}><i><Icon name={s.icon} size={21} /></i><h3>{s.name}</h3><p>{s.copy}</p></Reveal>)}
    </ol>
  )
}

// Every package with its price, as cards to open.
export function BusinessGrid() {
  return (
    <ul className="bizs">
      {PACKAGES.map((p, i) => (
        <Reveal as="li" key={p.slug} delay={(i % 4) * 60}>
          <Link to={p.to} className={`biz is-${p.tone}`}><Art name={p.slug} icon={p.icon} /><strong>{p.short ?? p.name}</strong><span><Money v={fromPrice(p.slug)} /><small>{perWhat(p.slug)}</small></span><i className="go"><Icon name="arrow-right" size={14} /></i></Link>
        </Reveal>
      ))}
    </ul>
  )
}
