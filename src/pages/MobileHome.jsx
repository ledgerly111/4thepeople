import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ADDONS, PACKAGES } from '../data/packages'
import Title from '../ui/Title'
import Reveal from '../ui/Reveal'
import Btn from '../ui/Btn'
import Beam from '../ui/Beam'
import Motes from '../ui/Motes'
import Icon from '../ui/Icon'
import PickButton from '../ui/PickButton'
import Scene from '../scenes/Scene'
import Tags from '../sections/Tags'
import Circuit from '../sections/Circuit'
import Core from '../sections/Core'
import Features from '../sections/Features'
import Contact from '../sections/Contact'
import { reducedMotion } from '../lib/hooks'

gsap.registerPlugin(ScrollTrigger)
const nearShaft = (x, y) => (y < 0.62 ? Math.max(0.08, 1 - Math.abs(x - 0.5) * 3) : 0.05)

function PhoneHero() {
  const [at, setAt] = useState(1)
  const [auto, setAuto] = useState(true)
  const row = useRef(null)
  const touch = useRef(null)
  const pkg = PACKAGES[at]

  useEffect(() => {
    if (!auto || reducedMotion()) return undefined
    const timer = setInterval(() => {
      if (!document.hidden && window.scrollY < window.innerHeight * 0.7) setAt((i) => (i + 1) % PACKAGES.length)
    }, 6400)
    return () => clearInterval(timer)
  }, [auto])

  // Keep the lit icon in the middle of the row, without moving the page.
  useEffect(() => {
    const node = row.current.children[at]
    row.current.scrollTo({ left: node.offsetLeft - row.current.clientWidth / 2 + node.offsetWidth / 2, behavior: 'smooth' })
  }, [at])

  const go = (i) => {
    setAuto(false)
    setAt((i + PACKAGES.length) % PACKAGES.length)
  }
  return (
    <section className="mhero">
      <Motes count={56} spread={nearShaft} />
      <Title as="h1" lines={['*Every counter,*', 'one system']} className="title--xl" />
      <Reveal as="p" className="mhero__sub" delay={260}>Ready packages for UAE shops, kitchens, vans, sites and typing centres.</Reveal>
      <div className="mhero__stage">
        <Beam className="beam--phone" />
        <div
          className="phone lit"
          onTouchStart={(e) => { touch.current = [e.touches[0].clientX, e.touches[0].clientY] }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touch.current[0]
            const dy = e.changedTouches[0].clientY - touch.current[1]
            if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) go(at + (dx < 0 ? 1 : -1))
          }}
        >
          <div className="phone__screen" key={pkg.slug}><Scene name={pkg.scene} label={`Example of the ${pkg.name} screens in 4TP`} /></div>
        </div>
        <div ref={row} className="seg" role="group" aria-label="Show the screens for">
          {PACKAGES.map((p, i) => (
            <button key={p.slug} type="button" aria-pressed={i === at} onClick={() => go(i)}><Icon name={p.icon} size={17} /><span>{p.short ?? p.name}</span></button>
          ))}
        </div>
      </div>
      <Btn href="#packages" icon="arrow-down" className="btn--wide">See the packages</Btn>
      <p className="hero__fine">Screens show example figures.</p>
    </section>
  )
}

// Packages as a stack of cards: each one slides up and covers the one before.
function PackageStack() {
  const root = useRef(null)
  const [at, setAt] = useState(0)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.mcard')
      cards.forEach((card, i) => {
        ScrollTrigger.create({ trigger: card, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && setAt(i) })
        const next = cards[i + 1]
        if (!next || reducedMotion()) return
        gsap.to(card.firstElementChild, { scale: 0.92, y: -10, filter: 'brightness(.45)', transformOrigin: '50% 0%', ease: 'none', scrollTrigger: { trigger: next, start: 'top 92%', end: 'top 90px', scrub: true } })
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section ref={root} id="packages" className="mpacks">
      <div className="mpacks__head">
        <Title lines={['Our services,', 'packed by business']} />
        <p>{PACKAGES.length} complete packages. Add the ones you want, then send one request.</p>
      </div>
      <div className="mpacks__stack">
        <span className="mpacks__rail" aria-hidden="true">{PACKAGES.map((p, i) => <i key={p.slug} className={i === at ? 'is-on' : ''} />)}</span>
        {PACKAGES.map((p, i) => (
          <article key={p.slug} className="mcard" style={{ '--i': i }}>
            <div className="mcard__in">
              <Scene name={p.scene} label={`Example of the ${p.name} screens in 4TP`} />
              <div className="mcard__text">
                <h3><Icon name={p.icon} size={18} />{p.name}</h3>
                <p>{p.line}</p>
                <ul>{p.top.map((t) => <li key={t}><Icon name="check" size={10} />{t}</li>)}</ul>
                <div className="mcard__cta">
                  <Btn to={`/${p.slug}`} variant="plain">All {p.modules.length} tools</Btn>
                  <PickButton slug={p.slug} />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function ByteTalk() {
  return (
    <section className="mbyte">
      <Title lines={['Ask it like you', 'ask your manager']} />
      <p>BYTE reads your live 4TP figures, answers in English or Arabic, and waits for your OK before anything changes.</p>
      <Reveal className="mbyte__scene lit"><Scene name="byte" label="Example of a BYTE AI conversation in 4TP" /></Reveal>
      <Btn to="/byte-ai" variant="glass">Meet BYTE</Btn>
    </section>
  )
}

function AddonDeck() {
  const row = useRef(null)
  const [at, setAt] = useState(0)
  const onScroll = () => {
    const w = row.current.firstElementChild.offsetWidth + 12
    setAt(Math.min(ADDONS.length - 1, Math.round(row.current.scrollLeft / w)))
  }
  return (
    <section id="addons" className="maddons">
      <Title lines={['Add what you need']} />
      <ul ref={row} className="maddons__row" onScroll={onScroll}>
        {ADDONS.map((a, i) => (
          <li key={a.slug} className={`addon ${i === at ? 'is-front' : ''}`}>
            <span className="addon__icon"><Icon name={a.icon} size={22} /></span>
            <h3>{a.name}</h3>
            <p>{a.line}</p>
            <div className="addon__foot"><PickButton slug={a.slug} />{a.page ? <Btn to={`/${a.slug}`} variant="mini" aria-label={`${a.name} details`}>Details</Btn> : null}</div>
          </li>
        ))}
      </ul>
      <div className="maddons__dots" aria-hidden="true">{ADDONS.map((a, i) => <i key={a.slug} className={i === at ? 'is-on' : ''} />)}</div>
    </section>
  )
}

export default function MobileHome() {
  return (
    <>
      <PhoneHero />
      <PackageStack />
      <Tags />
      <Circuit />
      <ByteTalk />
      <AddonDeck />
      <Core />
      <Features />
      <Contact />
    </>
  )
}
