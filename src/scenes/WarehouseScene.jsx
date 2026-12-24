import { useSteps } from '../lib/hooks'
import Num from '../ui/Num'
import Icon from '../ui/Icon'
import Win from './Win'

const TIMES = [1700, 1500, 1800, 2600]
const ROWS = [['Rice 5 kg', 240, 12], ['Cooking oil', 180, 46], ['Tea bags', 96, 31]]

export default function WarehouseScene({ play }) {
  const step = useSteps(TIMES, play)
  const moved = step >= 3 ? 60 : 0
  const left = step >= 2 ? 60 : 0
  const side = (name, col) => (
    <section className="wh__store">
      <header><Icon name={col ? 'store' : 'warehouse'} size={13} /><strong>{name}</strong></header>
      {ROWS.map((r, i) => {
        const value = i ? r[col + 1] : col ? r[2] + moved : r[1] - left
        const low = value < 20
        return (
          <div key={r[0]} className={`wh__row ${low ? 'is-low' : ''}`}>
            <span>{r[0]}</span>
            <b><Num value={value} /></b>
            <i><u style={{ width: `${Math.min(100, value / (col ? 0.9 : 2.5))}%` }} /></i>
          </div>
        )
      })}
    </section>
  )
  return (
    <Win icon="warehouse" title="Stock transfer" note={['Low stock at the shop', 'Request approved', 'On the way', 'Received and confirmed'][step]} tone={['is-warn', 'is-info', 'is-info', 'is-ok'][step]}>
      <div className={`wh is-step-${step}`}>
        {side('Main warehouse', 0)}
        <div className="wh__lane" aria-hidden="true">
          <span className="wh__crate"><Icon name="boxes-stacked" size={18} /><b>60</b></span>
        </div>
        {side('Shop', 1)}
        <footer className="wh__log">
          {['Shop asks for 60 × Rice 5 kg', 'Stockkeeper approves', 'Warehouse sends 60', 'Shop confirms 60'].map((t, i) => (
            <span key={t} className={i <= step ? 'is-on' : ''}><Icon name="check" size={9} />{t}</span>
          ))}
        </footer>
      </div>
    </Win>
  )
}
