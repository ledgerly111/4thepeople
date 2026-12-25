import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PACKAGES, TYPING_SERVICES } from '../data/packages'
import { SOFTWARE } from '../data/prices'
import { Rate } from '../sections/Plans'
import Title from '../ui/Title'
import Reveal from '../ui/Reveal'
import Btn from '../ui/Btn'
import Art from '../ui/Art'
import Icon from '../ui/Icon'
import PickButton from '../ui/PickButton'
import Story from '../ui/Story'
import Contact from '../sections/Contact'
import { usePlan } from '../lib/plan'
import { reducedMotion } from '../lib/hooks'

gsap.registerPlugin(ScrollTrigger)

export default function PackagePage({ pkg }) {
  const line = useRef(null)
  const { add, setBusiness } = usePlan()
  const priced = Boolean(SOFTWARE[pkg.slug])
  const isCustom = pkg.slug === 'custom-software'
  const others = PACKAGES.filter((p) => p.slug !== pkg.slug)

  // The line fills down the day as you scroll and wakes each step.
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.day__light', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: line.current, start: 'top 68%', end: 'bottom 68%', scrub: reducedMotion() ? true : 0.4 } })
      gsap.utils.toArray('.day__step').forEach((step) => ScrollTrigger.create({ trigger: step, start: 'top 68%', toggleClass: { targets: step, className: 'is-lit' }, end: 'max' }))
    }, line)
    return () => ctx.revert()
  }, [pkg.slug])

  return (
    <>
      <section className={`phero is-${pkg.tone}`}><div className="phero__in">
        <div className="phero__copy">
          <div className="phero__art"><Art name={pkg.slug} icon={pkg.icon} eager /></div>
          <Title as="h1" lines={[pkg.name]} className="title--xl" />
          <Reveal as="p" className="hero__sub" delay={250}>{pkg.intro}</Reveal>
          {priced ? <Reveal className="phero__rate" delay={310}><Rate slug={pkg.slug} /><p>A month, before 5% VAT</p></Reveal> : null}
          <Reveal className="hero__cta" delay={360}>
            {priced ? <Btn to="/know-your-prices" icon="dirham" onClick={() => setBusiness(pkg.slug)}>Work out my price</Btn> : <Btn to="#contact" onClick={() => add(pkg.slug)}>{isCustom ? 'Start a brief' : 'Request this package'}</Btn>}
            <Btn to="#inside" variant="line" icon="arrow-down">What is inside</Btn>
          </Reveal>
        </div>
        <Reveal className="phero__film" delay={200} kind="fade"><Story slug={pkg.slug} name={pkg.name} shape="square" eager /></Reveal>
      </div></section>

      {pkg.slug === 'typing-center-erp' ? (
        <section className="wrap services">
          <Title lines={['Services your counter can run']} />
          <ul>{TYPING_SERVICES.map((s, i) => <Reveal as="li" key={s} delay={(i % 6) * 50}>{s}</Reveal>)}</ul>
          <p>Every service carries its government fee, your fee and its own expiry reminder. Add your own to the list.</p>
        </section>
      ) : null}

      <section className="wrap day">
        <div className="day__head">
          <Title lines={[pkg.dayTitle]} />
          <p className="lede">{pkg.dayCopy}</p>
        </div>
        <div ref={line} className="day__steps">
          <span className="day__rail" aria-hidden="true"><i className="day__light" /></span>
          <ol>
          {pkg.steps.map((s) => (
            <li key={s.id} className="day__step">
              <h3>{s.name}</h3>
              <p>{s.copy}</p>
              <ul>{s.points.map((p) => <li key={p}><Icon name="check" size={10} />{p}</li>)}</ul>
            </li>
          ))}
          </ol>
        </div>
      </section>

      <section id="inside" className="wrap inside">
        <div className="inside__head">
          <Title lines={[isCustom ? 'What you get' : `${pkg.modules.length} tools in the package`]} />
          <PickButton slug={pkg.slug} />
        </div>
        <ul className="inside__grid">
          {pkg.modules.map((m, i) => <Reveal as="li" key={m.name} delay={(i % 4) * 55}><h3>{m.name}</h3><p>{m.copy}</p></Reveal>)}
        </ul>
        {pkg.extras.length ? (
          <div className={`inside__also is-${pkg.tone}`}><h3>Also included</h3><ul>{pkg.extras.map((e) => <li key={e}><Icon name="check" size={11} />{e}</li>)}</ul></div>
        ) : null}
      </section>

      <section className="wrap others">
        <h2>Other packages</h2>
        <div className="others__row">
          {others.map((p) => <Link key={p.slug} to={p.to} className={`is-${p.tone}`}><Icon name={p.icon} size={19} /><strong>{p.name}</strong><i className="go"><Icon name="arrow-right" size={13} /></i></Link>)}
        </div>
      </section>
      <Contact />
    </>
  )
}
