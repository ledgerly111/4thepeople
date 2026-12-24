import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CORE } from '../data/packages'
import Title from '../ui/Title'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import { reducedMotion } from '../lib/hooks'

gsap.registerPlugin(ScrollTrigger)

// Resting places on the desktop: x, y in card widths / px, tilt. They start as a heap.
const HEAP = [[-0.52, 0, -5], [0.52, 6, 4], [-1.04, 196, -4], [0, 200, 1], [1.04, 196, 5]]
const REST = [[-1, 40, 0], [1, 30, 0], [-2, 130, 0], [0, 120, 0], [2, 140, 0]]

export default function Core() {
  const root = useRef(null)
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add({ wide: '(min-width: 860px)', phone: '(max-width: 859px)' }, ({ conditions }) => {
      const cards = [...root.current.children]
      if (conditions.phone) {
        if (reducedMotion()) return
        cards.forEach((card, i) => {
          gsap.fromTo(card, { y: 90, rotate: i % 2 ? 14 : -14, opacity: 0 }, { y: 0, rotate: i % 2 ? 1.6 : -1.6, opacity: 1, ease: 'back.out(1.5)', scrollTrigger: { trigger: card, start: 'top 98%', end: 'top 66%', scrub: 0.5 } })
        })
        return
      }
      const at = (set, i) => ({ x: () => set[i][0] * (cards[0].offsetWidth + 14), y: set[i][1], rotate: set[i][2] })
      if (reducedMotion()) {
        cards.forEach((card, i) => gsap.set(card, at(REST, i)))
        return
      }
      cards.forEach((card, i) => {
        gsap.fromTo(card, at(HEAP, i), { ...at(REST, i), ease: 'power1.inOut', scrollTrigger: { trigger: root.current, start: 'top 62%', end: 'top 12%', scrub: 0.6, invalidateOnRefresh: true } })
      })
    })
    return () => mm.revert()
  }, [])
  return (
    <section className="wrap core">
      <Title lines={['In every business package']} className="is-center" />
      <Reveal as="p" className="lede is-center">Whichever one you choose, these come with it.</Reveal>
      <div ref={root} className="core__cards">
        {CORE.map((c, i) => (
          <article key={c.name} className={i === 0 ? 'is-hot' : ''}>
            <span className="stack3"><i /><i /><b><Icon name={c.icon} size={20} /></b></span>
            <h3>{c.name}</h3>
            <p>{c.copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
