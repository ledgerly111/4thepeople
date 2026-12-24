import { useSteps } from '../lib/hooks'
import Num from '../ui/Num'
import Icon from '../ui/Icon'
import Win from './Win'

const TIMES = [1300, 1400, 1400, 1400, 1400, 2800]
const STAGES = [
  { name: 'Advance', pct: 10 },
  { name: 'Foundation', pct: 20 },
  { name: 'Structure', pct: 35 },
  { name: 'Finishes', pct: 30 },
  { name: 'Retention released', pct: 5 },
]
const CONTRACT = 480000

export default function ConstructionScene({ play }) {
  const step = useSteps(TIMES, play)
  const billed = STAGES.slice(0, step).reduce((a, s) => a + s.pct, 0)
  const floors = Math.max(0, Math.min(5, step === 0 ? 0 : step))
  return (
    <Win icon="helmet-safety" title="Villa project" note={step === 5 ? 'Final account closed' : `${billed}% billed`} tone={step === 5 ? 'is-ok' : 'is-info'}>
      <div className="con">
        <svg className="con__site" viewBox="0 0 260 260" aria-hidden="true">
          <path className="con__ground" d="M12 236 H248" />
          <g className="con__crane">
            <path d="M212 236 V34 M200 236 L212 210 L224 236 M212 40 H92 M212 40 L232 40 M212 22 L120 40 M212 22 L230 40 M212 22 V40" />
            <g className="con__hook" key={step}><path d="M126 40 V72" /><rect x="112" y="72" width="28" height="9" rx="2" /></g>
          </g>
          {Array.from({ length: 5 }, (_, i) => (
            <g key={i} className={`con__floor ${i < floors ? 'is-up' : ''}`} style={{ '--i': i }}>
              <rect x="44" y={200 - i * 34} width="124" height="34" rx="2" />
              {[0, 1, 2, 3].map((w) => <rect key={w} className="con__win" x={54 + w * 28} y={209 - i * 34} width="18" height="16" rx="1.5" />)}
            </g>
          ))}
        </svg>
        <div className="con__side">
          <div className="con__kpis">
            <p><small>Contract</small><b>480,000</b></p>
            <p><small>Billed</small><b><Num value={(CONTRACT * billed) / 100} /></b></p>
          </div>
          <div className="con__bar"><i style={{ width: `${billed}%` }} /></div>
          <ol>
            {STAGES.map((s, i) => (
              <li key={s.name} className={i < step ? 'is-done' : i === step ? 'is-next' : ''}>
                <span>{i < step ? <Icon name="check" size={10} /> : null}</span>{s.name}<b>{s.pct}%</b>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Win>
  )
}
