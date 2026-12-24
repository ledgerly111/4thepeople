import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Title from '../ui/Title'
import Btn from '../ui/Btn'
import Reveal from '../ui/Reveal'
import Art from '../ui/Art'
import Desk, { DESKS } from '../scenes/Desk'
import { reducedMotion } from '../lib/hooks'

gsap.registerPlugin(ScrollTrigger)

const SHAPES = ['ball', 'star', 'cube', 'ring']

export default function Hero() {
  const [slug, setSlug] = useState(DESKS[0].slug)
  const [auto, setAuto] = useState(true)
  const root = useRef(null)
  const win = useRef(null)
  const desk = DESKS.find((d) => d.slug === slug)

  useEffect(() => {
    if (!auto || reducedMotion()) return undefined
    const timer = setInterval(() => {
      if (!document.hidden && window.scrollY < window.innerHeight * 0.8) setSlug((s) => DESKS[(DESKS.findIndex((d) => d.slug === s) + 1) % DESKS.length].slug)
    }, 5200)
    return () => clearInterval(timer)
  }, [auto])

  useEffect(() => {
    if (reducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(win.current, { rotateX: 9, y: 0 }, { rotateX: 0, y: -40, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: '+=620', scrub: 0.3 } })
      gsap.to('.hero__art', { y: -70, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: '+=700', scrub: 0.3 } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="hero">
      <div className="hero__art is-l is-orange"><Art name="restaurant" icon="utensils" eager /></div>
      <div className="hero__art is-r is-sky"><Art name="van-sales" icon="truck" eager /></div>
      {SHAPES.map((s) => <div key={s} className={`hero__art is-shape is-${s}`}><Art name={`shape-${s}`} eager /></div>)}
      <div className="hero__copy">
        <Title as="h1" lines={['Every counter,', '*one system*']} className="title--xl" />
        <Reveal as="p" className="hero__sub" delay={250}>
          4TP builds ready packages for shops, restaurants, vans, building sites and typing centres in the UAE, with the accounts already behind them.
        </Reveal>
        <Reveal className="hero__cta" delay={360}>
          <Btn to="#packages" icon="arrow-down">See the packages</Btn>
          <Btn to="/plans" variant="line">Plans</Btn>
        </Reveal>
      </div>
      <div className="hero__stage">
        <div ref={win} className="lit hero__win">
          <Desk desk={desk} onPick={(s) => { setAuto(false); setSlug(s) }} />
        </div>
      </div>
      <p className="hero__fine">Screens on this site show example figures.</p>
    </section>
  )
}
