import Icon from '../ui/Icon'
import Num from '../ui/Num'
import { LIVE } from './examples'
import { useSettled } from '../lib/hooks'

// Three pieces of the app for one business. They play once, when the page has come to rest
// on them, using movement and fading only, and then stay still.
export default function Live({ slug }) {
  const [ref, on] = useSettled()
  const { day, levels, flow } = LIVE[slug]
  return (
    <div ref={ref} className={`live ${on ? 'is-on' : ''}`} role="img" aria-label="Examples of what 4TP shows for this business">
      <section className="live__day">
        <h3>{day[0]}</h3>
        <b><Num value={on ? day[1] : 0} ms={900} /></b>
        <div className="live__bars">{day[2].map((v, i) => <i key={i} style={{ height: `${v}%`, '--i': i }} />)}</div>
      </section>
      <section className="live__levels">
        <h3>{levels[0]}</h3>
        {levels[1].map(([name, v, note], i) => <p key={name} style={{ '--i': i, '--v': v }} className={v < 0.25 ? 'is-low' : ''}><span>{name}</span><b>{note}</b><i /></p>)}
      </section>
      <section className="live__flow">
        <h3>{flow[0]}</h3>
        <ol><i />{flow[1].map((s, i) => <li key={s} style={{ '--i': i }}><b><Icon name="check" size={12} /></b>{s}</li>)}</ol>
      </section>
    </div>
  )
}
