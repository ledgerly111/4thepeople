import { useSteps } from '../lib/hooks'
import Num from '../ui/Num'
import Icon from '../ui/Icon'
import Win from './Win'

const TIMES = [1700, 1500, 1200, 1500, 1700, 2600]
const STATUS = ['Waiting documents', 'Waiting documents', 'In progress', 'In progress', 'Submitted', 'Ready for pickup']
const FIELDS = [['Name', 'Sample Customer'], ['ID number', '784-0000-0000000-0'], ['Expires', '14 Jan 2027']]

export default function TypingScene({ play }) {
  const step = useSteps(TIMES, play)
  const services = [
    { name: 'Emirates ID renewal, 2 years', govt: 370, fee: 50, at: 2 },
    { name: 'Photo and typing', govt: 0, fee: 20, at: 3 },
  ]
  const on = services.filter((s) => step >= s.at)
  const govt = on.reduce((a, s) => a + s.govt, 0)
  const fee = on.reduce((a, s) => a + s.fee, 0)
  return (
    <Win icon="passport" title="Work order WO-1042" note={STATUS[step]} tone={step === 5 ? 'is-ok' : step >= 2 ? 'is-info' : 'is-warn'}>
      <div className="ty">
        <div className="ty__left">
          <div className={`ty__id ${step === 0 ? 'is-scanning' : ''}`}>
            <span className="ty__face"><Icon name="user-tie" size={26} /></span>
            <span className="ty__chip" />
            <i /><i /><i />
            <b className="ty__beam" />
          </div>
          <dl className="ty__fields">
            {FIELDS.map(([k, v], i) => (
              <div key={k} className={step >= 1 ? 'is-on' : ''} style={{ '--i': i }}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="ty__right">
          <ul className="lines">
            {services.map((s) => (
              <li key={s.name} className={step >= s.at ? 'is-on' : ''}>
                <span>{s.name}<small>Govt fee {s.govt.toFixed(2)} · Service {s.fee.toFixed(2)}</small></span>
                <b>{(s.govt + s.fee).toFixed(2)}</b>
              </li>
            ))}
          </ul>
          <dl className="sums">
            <div><dt>Government fees</dt><dd><Num value={govt} dp={2} /></dd></div>
            <div><dt>Service fees</dt><dd><Num value={fee} dp={2} /></dd></div>
            <div><dt>VAT 5% on service</dt><dd><Num value={fee * 0.05} dp={2} /></dd></div>
            <div className="sums__total"><dt>Total AED</dt><dd><Num value={govt + fee * 1.05} dp={2} /></dd></div>
          </dl>
          <div className={`ty__wallet ${step >= 4 ? 'is-hit' : ''}`}>
            <Icon name="wallet" size={16} />
            <span>ICP eChannels wallet<small>{step >= 4 ? '370.00 taken for the ID' : 'Pays the government fee'}</small></span>
            <b><Num value={step >= 4 ? 4870 : 5240} dp={2} /></b>
          </div>
        </div>
      </div>
    </Win>
  )
}
