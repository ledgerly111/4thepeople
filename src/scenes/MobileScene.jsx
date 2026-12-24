import { useSteps } from '../lib/hooks'
import Icon from '../ui/Icon'
import Win from './Win'

const TIMES = [1300, 1900, 1400, 1700, 2800]
// Luhn's textbook example number, so the check digit really does check.
const IMEI = '490154203237518'
const COLOURS = ['#3a3a3c', '#8f74e0', '#fc7f4b', '#7fd6a0']

export default function MobileScene({ play }) {
  const step = useSteps(TIMES, play)
  return (
    <Win icon="mobile-screen" title="Mobile Shop POS" note={['Scan the box', 'Reading IMEI', 'Check digit is right', 'Choose the variant', 'Sold with warranty'][step]} tone={step === 4 ? 'is-ok' : step === 2 ? 'is-info' : ''}>
      <div className="mob">
        <div className={`mob__phone ${step === 1 ? 'is-scan' : ''}`} style={{ '--hue': COLOURS[step >= 3 ? 1 : 0] }}>
          <span className="mob__cams"><i /><i /></span>
          <span className="mob__bars">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ width: 1 + ((i * 7) % 4) }} />)}</span>
          <b className="mob__laser" />
        </div>
        <div className="mob__side">
          <small>IMEI</small>
          <p className={`mob__imei ${step >= 1 ? 'is-on' : ''} ${step >= 2 ? 'is-ok' : ''}`}>
            {[...IMEI].map((d, i) => <i key={i} style={{ '--i': i }}>{d}</i>)}
            <span><Icon name="check" size={11} /></span>
          </p>
          <div className="mob__opts">
            <span className="mob__dots">{COLOURS.map((c, i) => <i key={c} style={{ background: c }} className={(step >= 3 ? 1 : 0) === i ? 'is-on' : ''} />)}</span>
            {['128 GB', '256 GB', '512 GB'].map((g, i) => <span key={g} className={`mob__gb ${step >= 3 && i === 1 ? 'is-on' : ''}`}>{g}</span>)}
          </div>
          <div className={`mob__receipt ${step === 4 ? 'is-out' : ''}`}>
            <p><span>Phone, violet, 256 GB</span><b>2,499.00</b></p>
            <p><span>IMEI {IMEI}</span></p>
            <p className="is-hi"><span>Warranty until 25 Dec 2027</span><Icon name="check" size={11} /></p>
          </div>
        </div>
      </div>
    </Win>
  )
}
