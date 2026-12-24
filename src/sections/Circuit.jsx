import Title from '../ui/Title'
import Reveal from '../ui/Reveal'
import Icon from '../ui/Icon'
import Logo from '../brand/Logo'
import { useInView } from '../lib/hooks'

const NODES = [
  { icon: 'cash-register', name: 'Sell', copy: 'Counter, table, van or quotation' },
  { icon: 'boxes-stacked', name: 'Stock', copy: 'Every shelf, store and vehicle' },
  { icon: 'building-columns', name: 'Money', copy: 'Cash, bank, cheques and VAT' },
  { icon: 'users', name: 'People', copy: 'Shifts, access and approvals' },
]
// Traces leaving the chip: [side, offset, run, bend].
const TRACES = [[-1, -34, 46, -26], [-1, -14, 70, -14], [-1, 14, 58, 16], [-1, 34, 40, 30], [1, -40, 62, -30], [1, -22, 96, -20], [1, 0, 120, 0], [1, 22, 88, 22], [1, 40, 54, 34]]

export default function Circuit() {
  const [ref, inView] = useInView({ threshold: 0.35 })
  return (
    <section className="wrap circuit-wrap">
      <Title lines={['One record under all of it']} className="is-center" />
      <Reveal as="p" className="lede is-center">Sell something and the stock, the cash, the VAT and the salesperson’s total all change together. Nobody types it twice.</Reveal>
      <div ref={ref} className={`circuit ${inView ? 'is-live' : ''}`}>
        <svg className="circuit__wide" viewBox="0 0 1000 360" aria-hidden="true">
          {['M170 92 H470 Q520 92 520 142 V160 Q520 180 545 180 H640', 'M170 268 H470 Q520 268 520 218 V200 Q520 180 545 180 H640'].map((d, i) => (
            <g key={d}><path d={d} className="pipe" /><path d={d} className="pipe pipe--in" /><path d={d} className="pipe pipe--pulse" pathLength="100" style={{ '--i': i }} /></g>
          ))}
          <g transform="translate(730 180)">
            {TRACES.map(([s, o, run, bend], i) => {
              const d = `M${s * 84} ${o} H${s * (84 + run / 2)} L${s * (84 + run / 2 + Math.abs(bend) / 2)} ${o + bend / 2} H${s * (84 + run + 30)}`
              return <g key={i}><path d={d} className="trace" /><path d={d} className="trace trace--pulse" pathLength="100" style={{ '--i': i }} /><circle cx={s * (84 + run + 30)} cy={o + bend / 2} r="3" className="trace__end" /></g>
            })}
            {[-50, -25, 0, 25, 50].flatMap((x) => [-1, 1].map((s) => <path key={`${x}${s}`} d={`M${x} ${s * 84} V${s * (108 + Math.abs(x) * 0.4)}`} className="trace" />))}
          </g>
        </svg>
        <svg className="circuit__tall" viewBox="0 0 340 120" preserveAspectRatio="none" aria-hidden="true">
          {[42, 127, 212, 297].map((x, i) => {
            const d = `M${x} 0 V36 Q${x} 60 ${x + (170 - x) * 0.3} 60 H${170 - (170 - x) * 0.12} Q170 60 170 84 V120`
            return <g key={x}><path d={d} className="pipe" /><path d={d} className="pipe pipe--in" /><path d={d} className="pipe pipe--pulse" pathLength="100" style={{ '--i': i }} /></g>
          })}
        </svg>
        <div className="circuit__nodes">
          {NODES.map((n, i) => (
            <Reveal key={n.name} className="node" delay={i * 90}><Icon name={n.icon} size={16} /><strong>{n.name}</strong><small>{n.copy}</small></Reveal>
          ))}
        </div>
        <div className="chip"><span><Logo /></span></div>
      </div>
    </section>
  )
}
