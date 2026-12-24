import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PACKAGES, TYPING_SERVICES } from '../data/packages'
import Title from '../ui/Title'
import Reveal from '../ui/Reveal'
import Btn from '../ui/Btn'
import Beam from '../ui/Beam'
import Motes from '../ui/Motes'
import Icon from '../ui/Icon'
import PickButton from '../ui/PickButton'
import Scene from '../scenes/Scene'
import Contact from '../sections/Contact'
import { usePlan } from '../lib/plan'
import { reducedMotion } from '../lib/hooks'

gsap.registerPlugin(ScrollTrigger)
const alongBeam = (x, y) => Math.max(0.08, 1 - Math.abs(x - 0.42 - y * 0.12) * 5)

export default function PackagePage({ pkg }) {
  const line = useRef(null)
  const { add } = usePlan()
  const isCustom = pkg.slug === 'custom-software'
  const others = PACKAGES.filter((p) => p.slug !== pkg.slug)

  // The light runs down the day as you scroll and wakes each step.
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.day__light', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: line.current, start: 'top 68%', end: 'bottom 68%', scrub: reducedMotion() ? true : 0.4 } })
      gsap.utils.toArray('.day__step').forEach((step) => ScrollTrigger.create({ trigger: step, start: 'top 68%', toggleClass: { targets: step, className: 'is-lit' }, end: 'max' }))
    }, line)
    return () => ctx.revert()
  }, [pkg.slug])

  return (
    <>
      <section className="phero">
        <Motes count={64} spread={alongBeam} />
        <div className="phero__copy">
          <span className="phero__icon"><Icon name={pkg.icon} size={24} /></span>
          <Title as="h1" lines={[pkg.name]} className="title--xl" />
          <Reveal as="p" className="hero__sub" delay={250}>{pkg.intro}</Reveal>
          <Reveal className="hero__cta" delay={360}>
            <Btn href="#contact" onClick={() => add(pkg.slug)}>{isCustom ? 'Start a brief' : 'Request this package'}</Btn>
            <Btn href="#inside" variant="glass" icon="arrow-down">What is inside</Btn>
          </Reveal>
        </div>
        <Reveal className="phero__scene lit" delay={200} kind="fade"><Beam className="beam--page" /><Scene name={pkg.scene} label={`Example of the ${pkg.name} screens in 4TP`} /></Reveal>
      </section>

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
          <div className="inside__also"><h3>Also included</h3><ul>{pkg.extras.map((e) => <li key={e}><Icon name="check" size={11} />{e}</li>)}</ul></div>
        ) : null}
      </section>

      <section className="wrap others">
        <h2>Other packages</h2>
        <div className="others__row">
          {others.map((p) => <Link key={p.slug} to={`/${p.slug}`}><Icon name={p.icon} size={18} /><strong>{p.name}</strong><Icon name="arrow-right" size={12} /></Link>)}
        </div>
      </section>
      <Contact />
    </>
  )
}
