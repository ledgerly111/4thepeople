import { useSteps } from '../lib/hooks'
import Num from '../ui/Num'
import Icon from '../ui/Icon'
import Win from './Win'

const TIMES = [1000, 1300, 1300, 1500, 1200, 2600]
const GOODS = [
  { name: 'Basmati rice 5 kg', price: 38.5, art: 'bag', hue: '#e0b05a' },
  { name: 'Water 1.5 L × 6', price: 12, art: 'bottle', hue: '#7fb2e6' },
  { name: 'Dates 500 g', price: 18, art: 'box', hue: '#d97757' },
  { name: 'Cooking oil 1.8 L', price: 16.75, art: 'bottle', hue: '#e0b05a' },
  { name: 'Tea bags × 100', price: 14.5, art: 'box', hue: '#8dceb0' },
  { name: 'Laundry powder', price: 27, art: 'bag', hue: '#8e84ea' },
]

export default function RetailScene({ play }) {
  const step = useSteps(TIMES, play)
  const lines = GOODS.slice(0, Math.min(step, 3))
  const total = lines.reduce((a, g) => a + g.price, 0)
  const vat = total - total / 1.05
  const paid = step === 5
  return (
    <Win icon="cash-register" title="Retail POS" note={paid ? 'Paid by card' : step ? 'Scanning' : 'Ready to scan'} tone={paid ? 'is-ok' : ''}>
      <div className="pos">
        <div className="pos__shelf">
          {GOODS.map((g, i) => (
            <div key={g.name} className={`pos__tile ${step === i + 1 && i < 3 ? 'is-scan' : ''} ${i < step && i < 3 ? 'is-in' : ''}`} style={{ '--hue': g.hue }}>
              <span className={`pos__art is-${g.art}`} />
              <strong>{g.name}</strong>
              <small>AED {g.price.toFixed(2)}</small>
              <i className="pos__laser" />
            </div>
          ))}
        </div>
        <div className="pos__ticket">
          <header><strong>Current sale</strong><small>{lines.length} item{lines.length === 1 ? '' : 's'}</small></header>
          <ul className="lines">
            {GOODS.slice(0, 3).map((g, i) => (
              <li key={g.name} className={i < lines.length ? 'is-on' : ''}><span>{g.name}<small>1 × {g.price.toFixed(2)}</small></span><b>{g.price.toFixed(2)}</b></li>
            ))}
          </ul>
          <dl className="sums">
            <div><dt>VAT 5% included</dt><dd><Num value={vat} dp={2} /></dd></div>
            <div className="sums__total"><dt>Total AED</dt><dd><Num value={total} dp={2} /></dd></div>
          </dl>
          <span className={`pos__pay ${step === 4 ? 'is-press' : ''} ${paid ? 'is-paid' : ''}`}>
            {paid ? <><Icon name="check" size={13} /> Receipt printed</> : <>Pay <Num value={total} dp={2} /></>}
          </span>
        </div>
      </div>
    </Win>
  )
}
