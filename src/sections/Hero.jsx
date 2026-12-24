import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Title from '../ui/Title'
import Btn from '../ui/Btn'
import Beam from '../ui/Beam'
import Motes from '../ui/Motes'
import Reveal from '../ui/Reveal'
import Desk, { DESKS } from '../scenes/Desk'
import { reducedMotion } from '../lib/hooks'

gsap.registerPlugin(ScrollTrigger)

// Motes gather along the line from the top left corner to the window's corner.
const alongBeam = (x, y) => Math.max(0.1, 1 - Math.abs(x - y * 0.24) * 4.5)

export default function Hero() {
  const [slug, setSlug] = useState(DESKS[0].slug)
  const [auto, setAuto] = useState(true)
  const root = useRef(null)
  const win = useRef(null)
  const desk = DESKS.find((d) => d.slug === slug)

  useEffect(() => {
    if (!auto || reducedMotion()) return undefined
    const timer = setInterval(() => {
      if (!document.hidden && window.scrollY < window.innerHeight) setSlug((s) => DESKS[(DESKS.findIndex((d) => d.slug === s) + 1) % DESKS.length].slug)
    }, 4600)
    return () => clearInterval(timer)
  }, [auto])

  useEffect(() => {
    if (reducedMotion()) return undefined
    const ctx = gsap.context(() => {
      gsap.fromTo(win.current, { rotateX: 9, y: 0 }, { rotateX: 0, y: -46, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: '+=620', scrub: 0.4 } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="hero">
      <Motes className="hero__motes" count={110} spread={alongBeam} />
      <div className="hero__copy">
        <Title as="h1" lines={['*Every counter,*', 'one system']} className="title--xl" />
        <Reveal as="p" className="hero__sub" delay={350}>
          4TP builds ready packages for shops, restaurants, vans, building sites and typing centres in the UAE, with the accounts already behind them.
        </Reveal>
        <Reveal className="hero__cta" delay={480}>
          <Btn href="#packages" icon="arrow-down">See the packages</Btn>
          <Btn to="/#contact" variant="glass" icon={null}>Talk to 4TP</Btn>
        </Reveal>
      </div>
      <div className="hero__stage">
        <div ref={win} className="lit hero__win">
          <Beam className="beam--hero" />
          <Desk desk={desk} onPick={(s) => { setAuto(false); setSlug(s) }} />
        </div>
      </div>
      <p className="hero__fine">Screens on this site show example figures.</p>
    </section>
  )
}
