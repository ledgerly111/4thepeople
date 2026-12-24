import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CORE } from '../data/packages'
import Title from '../ui/Title'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { reducedMotion } from '../lib/hooks'

gsap.registerPlugin(ScrollTrigger)

// x in steps of one card (212px in home.css) and its gap, y in px, tilt. The cards start as a heap
// and come to rest in an arch.
const STEP = 226
const HEAP = [[-0.52, 0, -5], [0.52, 6, 4], [-1.04, 196, -4], [0, 200, 1], [1.04, 196, 5]]
const REST = [[-1, 40, 0], [1, 30, 0], [-2, 130, 0], [0, 120, 0], [2, 140, 0]]
const TONES = ['violet', 'pink', 'yellow', 'mint', 'sky']

export default function Core() {
  const root = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = [...root.current.children]
      const at = (set, i) => ({ x: set[i][0] * STEP, y: set[i][1], rotate: set[i][2] })
      cards.forEach((card, i) => {
        if (reducedMotion()) gsap.set(card, at(REST, i))
        else gsap.fromTo(card, at(HEAP, i), { ...at(REST, i), ease: 'power1.inOut', scrollTrigger: { trigger: root.current, start: 'top 62%', end: 'top 12%', scrub: 0.4 } })
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return (
    <section className="wrap core">
      <Title lines={['In every business package']} className="is-center" />
      <Reveal as="p" className="lede is-center">Whichever one you choose, these come with it.</Reveal>
      <div ref={root} className="core__cards">
        {CORE.map((c, i) => (
          <article key={c.name} className={`is-${TONES[i]}`}>
            <span className="stack3"><Icon name={c.icon} size={22} /></span>
            <h3>{c.name}</h3>
            <p>{c.copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
