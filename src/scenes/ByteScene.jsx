import { useSteps } from '../lib/hooks'
import ByteAurora from '../components/byte/ByteAurora'
import Icon from '../ui/Icon'
import Win from './Win'

const TIMES = [1300, 1900, 2600, 2000, 2600]

export default function ByteScene({ play }) {
  const step = useSteps(TIMES, play)
  return (
    <Win icon="byte" title="BYTE AI" note={['', 'Looking up receivables', 'Answered from live data', 'Waiting for your OK', 'Approved by you'][step]} tone={step === 4 ? 'is-ok' : 'is-info'}>
      <div className="chat">
        <p className="chat__me">Who owes us money, and who should I call first?</p>
        <div className={`chat__byte ${step >= 1 ? 'is-on' : ''}`}>
          <ByteAurora size={34} state={['idle', 'scanning', 'typing', 'done', 'idle'][step]} />
          <div>
            <small className="chat__work">{step === 1 ? 'Reading receivables…' : 'Thought for 6s · 2 tools used'}</small>
            <div className={`chat__answer ${step >= 2 ? 'is-on' : ''}`}>
              <p>Three customers are overdue. Call <mark>Gulf Star</mark> first.</p>
              {[['Gulf Star Contracting', '12,400', 41], ['Al Noor Trading', '6,150', 18], ['Corner Cafeteria', '385', 6]].map(([n, v, d], i) => (
                <p key={n} className="chat__row" style={{ '--i': i }}><span>{n}</span><b>{v}</b><i>{d} days</i></p>
              ))}
            </div>
          </div>
        </div>
        <div className={`chat__card ${step >= 3 ? 'is-on' : ''} ${step === 4 ? 'is-done' : ''}`}>
          <span><Icon name="bell" size={13} /> Follow-up: call Gulf Star, Sunday 10:00</span>
          <b>{step === 4 ? <><Icon name="check" size={11} /> Approved</> : 'Approve'}</b>
        </div>
      </div>
    </Win>
  )
}
