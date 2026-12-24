import { useRef } from 'react'
import gsap from 'gsap'
import Title from '../ui/Title'
import Reveal from '../ui/Reveal'
import { reducedMotion } from '../lib/hooks'

const TAGS = [
  { t: 'Where is Van 3?', x: 8, drop: 64, r: -7 },
  { t: 'Drawer short by 140', x: 40, drop: 34, r: 5 },
  { t: 'Which IMEI was it?', x: 72, drop: 92, r: 8 },
  { t: 'Cheque due today', x: 24, drop: 158, r: 4, hot: true },
  { t: 'Table 6 still waiting', x: 60, drop: 190, r: -6 },
  { t: 'Rice is out again', x: 2, drop: 236, r: -4 },
]

// The day's questions, hung on strings. They sway, and swing when a pointer or finger passes.
export default function Tags() {
  const rope = useRef(null)
  const last = useRef(0)
  const push = (event) => {
    if (reducedMotion()) return
    const dx = event.clientX - last.current
    last.current = event.clientX
    for (const node of rope.current.children) {
      const box = node.lastElementChild.getBoundingClientRect()
      const near = Math.hypot(event.clientX - (box.left + box.width / 2), event.clientY - (box.top + box.height / 2))
      if (near < 110) {
        gsap.killTweensOf(node)
        gsap.to(node, { rotate: gsap.utils.clamp(-26, 26, -dx * 1.8), duration: 0.25, ease: 'power2.out' })
        gsap.to(node, { rotate: 0, duration: 2.6, delay: 0.25, ease: 'elastic.out(1.1, .22)' })
      }
    }
  }
  return (
    <section className="wrap">
      <Reveal className="tags" kind="fade" onPointerMove={push}>
        <div className="tags__copy">
          <Title lines={['Something comes up', 'every day']} />
          <p>A till that will not balance, a van nobody can find, a cheque someone forgot. 4TP has the answer written down before you ask.</p>
        </div>
        <div ref={rope} className="tags__rope" aria-hidden="true">
          {TAGS.map((g, i) => (
            <div key={g.t} className={`tag ${g.hot ? 'is-hot' : ''}`} style={{ left: `${g.x}%`, '--drop': `${g.drop}px`, '--r': `${g.r}deg`, '--i': i }}>
              <i /><span>{g.t}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
