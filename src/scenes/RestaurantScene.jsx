import { useTick } from '../lib/hooks'
import Win from './Win'

const ORDERS = [
  { t: 'Table 4', g: 'Dine in', items: [[2, 'Chicken biryani'], [1, 'Fattoush'], [2, 'Lemon mint']] },
  { t: 'Takeaway 118', g: 'Counter', items: [[3, 'Karak chai'], [2, 'Egg paratha']] },
  { t: 'Delivery 52', g: 'Own rider', items: [[1, 'Mixed grill'], [2, 'Hummus']] },
  { t: 'Table 9', g: 'Dine in', items: [[1, 'Butter chicken'], [4, 'Garlic naan']] },
  { t: 'Table 2', g: 'Dine in', items: [[2, 'Shawarma plate'], [1, 'Lentil soup']] },
]
const LABEL = ['Waiting', 'Preparing', 'Preparing', 'Ready']
const ACTION = ['Start all', 'Ready all', 'Ready all', 'Bump all']
const KIND = ['wait', 'prep', 'prep', 'ready']

export default function RestaurantScene({ play }) {
  const tick = useTick(1500, play, 7)
  // Ticket n arrives every second tick, cooks for four and leaves on the fifth.
  const tickets = []
  for (let n = Math.floor((tick - 5) / 2) + 1; n <= Math.floor(tick / 2); n++) tickets.push({ n, phase: tick - n * 2 })
  const ready = tickets.filter((t) => t.phase === 3).length
  return (
    <Win icon="fire" title="Kitchen display" note={ready ? `${ready} ready for pickup` : `${tickets.length} open tickets`} tone={ready ? 'is-ok' : ''}>
      <div className="kds">
        <div className="kds__board">
          {tickets.map(({ n, phase }) => {
            const order = ORDERS[n % ORDERS.length]
            const p = Math.min(phase, 3)
            return (
              <article key={n} className={`kds__ticket is-${KIND[p]} ${phase > 3 ? 'is-gone' : ''}`}>
                <header><strong>{order.t}</strong><span>{order.g}</span><em>{phase * 4 + 1} min</em></header>
                <button type="button" tabIndex={-1} className="kds__do">{ACTION[p]} ({order.items.length})</button>
                {order.items.map(([q, name]) => (
                  <p key={name}><b>{q}</b><span>{name}</span><i>{LABEL[p]}</i></p>
                ))}
              </article>
            )
          })}
        </div>
        <div className="kds__floor">
          <span>Tables</span>
          {Array.from({ length: 10 }, (_, i) => {
            const s = (i * 7 + Math.floor(tick / 3) * (i % 3 === 0 ? 1 : 0)) % 4
            return <i key={i} className={`is-${['free', 'busy', 'bill', 'busy'][s]}`}>{i + 1}</i>
          })}
        </div>
      </div>
    </Win>
  )
}
