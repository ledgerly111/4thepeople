import { useRef, useState } from 'react'
import Film from './Film'
import { FILMS } from '../data/films'

const stepAt = (starts, t) => starts.findLastIndex((s) => t >= s)

// The film of one package with its three steps under it. The step being shown fills up, and
// pressing one goes there.
export default function Story({ slug, name, shape, eager = false }) {
  const { seconds, still, steps } = FILMS[slug]
  const starts = steps.map(([s]) => s)
  const [step, setStep] = useState(() => stepAt(starts, still))
  const control = useRef(null)
  const bars = useRef([])
  const onTime = (t) => {
    setStep(stepAt(starts, t))
    bars.current.forEach((bar, i) => { if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, (t - starts[i]) / ((starts[i + 1] ?? seconds) - starts[i])))})` })
  }
  return (
    <div className="story">
      <Film name={slug} shape={shape} seconds={seconds} still={still} eager={eager} onTime={onTime} control={control} label={`3D film of ${name} with 4TP: ${steps.map(([, s]) => s.toLowerCase()).join('; ')}`} />
      <ol className="story__steps">
        {steps.map(([start, text], i) => (
          <li key={start}><button type="button" aria-current={i === step ? 'step' : undefined} onClick={() => control.current.seek(start)}><b>{i + 1}</b><span>{text}</span><i><i ref={(n) => { bars.current[i] = n }} /></i></button></li>
        ))}
      </ol>
    </div>
  )
}
