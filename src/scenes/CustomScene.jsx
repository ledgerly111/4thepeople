import { useSteps } from '../lib/hooks'
import Win from './Win'

const TIMES = [1400, 1300, 1300, 2600]
const PARTS = [['Your intake form', 'a'], ['Your roles', 'b'], ['Your price rules', 'c'], ['Your documents', 'd'], ['Your reports', 'e']]

export default function CustomScene({ play }) {
  const step = useSteps(TIMES, play)
  return (
    <Win icon="code" title="Your system" note={['Brief', 'Build', 'Test', 'Live'][step]} tone={step === 3 ? 'is-ok' : 'is-info'}>
      <div className={`cu is-step-${step}`}>
        {PARTS.map(([t, k], i) => <div key={k} className={`cu__part is-${k}`} style={{ '--i': i }}><i /><i /><span>{t}</span></div>)}
      </div>
    </Win>
  )
}
