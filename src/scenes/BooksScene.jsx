import { useSteps } from '../lib/hooks'
import Num from '../ui/Num'
import Icon from '../ui/Icon'
import Win from './Win'

const TIMES = [1100, 1100, 1100, 1500, 1200, 2700]
const LINES = [['1010 Bank', 2100, 0], ['4000 Sales', 0, 2000], ['2200 VAT payable', 0, 100]]
const money = (v) => v.toLocaleString('en-US', { minimumFractionDigits: 2 })
const BANK = [['Card settlement', 2100], ['Electricity', -640], ['Supplier payment', -1250]]

export default function BooksScene({ play }) {
  const step = useSteps(TIMES, play)
  const posted = LINES.slice(0, Math.min(step, 3))
  const dr = posted.reduce((a, l) => a + l[1], 0)
  const cr = posted.reduce((a, l) => a + l[2], 0)
  const tilt = Math.max(-9, Math.min(9, ((cr - dr) / 2100) * 9))
  const matched = step >= 5 ? 3 : step >= 4 ? 1 : 0
  return (
    <Win icon="book-open" title="General journal" note={dr && dr === cr ? 'Balanced' : 'Posting entry JV-318'} tone={dr && dr === cr ? 'is-ok' : ''}>
      <div className="bk">
        <div className="bk__entry">
          <header><span>Account</span><span>Debit</span><span>Credit</span></header>
          {LINES.map((l, i) => (
            <p key={l[0]} className={i < posted.length ? 'is-on' : ''}><span>{l[0]}</span><b>{l[1] ? money(l[1]) : ''}</b><b>{l[2] ? money(l[2]) : ''}</b></p>
          ))}
          <footer><span>Total</span><b><Num value={dr} dp={2} /></b><b><Num value={cr} dp={2} /></b></footer>
        </div>
        <svg className="bk__scale" viewBox="0 0 220 120" aria-hidden="true">
          <path d="M110 24 V104 M84 106 H136" />
          <g style={{ transform: `rotate(${tilt}deg)`, transformOrigin: '110px 26px' }}>
            <path d="M34 26 H186" />
            <path d="M34 26 L16 66 M34 26 L52 66 M186 26 L168 66 M186 26 L204 66" />
            <path className="bk__pan" d="M12 66 H56 Q52 84 34 84 Q16 84 12 66Z M164 66 H208 Q204 84 186 84 Q168 84 164 66Z" />
          </g>
          <circle cx="110" cy="24" r="6" />
        </svg>
        <div className="bk__bank">
          <header><Icon name="building-columns" size={13} /><strong>Bank statement</strong><small>{matched} of 3 matched</small></header>
          {BANK.map(([t, v], i) => (
            <p key={t} className={i < matched ? 'is-on' : ''} style={{ '--i': i }}><i><Icon name="check" size={9} /></i><span>{t}</span><b>{money(v)}</b></p>
          ))}
        </div>
      </div>
    </Win>
  )
}
