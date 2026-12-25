import { useEffect, useRef, useState } from 'react'
import Film from './Film'
import { MORNING } from '../data/films'
import { reducedMotion } from '../lib/hooks'

const { each, shows, still } = MORNING
const LENGTH = each * shows.length

// "Good morning": the dashboard in 3D, going from one business to the next. With `tabs` a visitor can
// pick one; on a phone the bars above it show how far round it is.
export default function Morning({ shape, tabs = false, eager = false }) {
  const [at, setAt] = useState(0)
  const control = useRef(null)
  const bars = useRef([])
  const tabRow = useRef(null)
  const onTime = (t) => {
    const i = Math.floor(t / each) % shows.length
    setAt(i)
    bars.current.forEach((bar, j) => { if (bar) bar.style.transform = `scaleX(${j < i ? 1 : j > i ? 0 : t / each - i})` })
  }
  // Where the tabs do not all fit, the one being shown is kept in the middle.
  useEffect(() => {
    const row = tabRow.current
    const tab = row?.children[at]
    if (tab && row.scrollWidth > row.clientWidth) row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: reducedMotion() ? 'auto' : 'smooth' })
  }, [at])
  const pick = (i) => { setAt(i); control.current.seek(i * each, (i + 1) * each - 0.2) }
  return (
    <div className={`morning ${tabs ? 'has-tabs' : ''}`}>
      {tabs ? (
        <div ref={tabRow} className="morning__tabs" role="group" aria-label="Business shown in the film">
          {shows.map((s, i) => <button key={s.slug} type="button" aria-pressed={i === at} onClick={() => pick(i)}><i ref={(n) => { bars.current[i] = n }} /><span>{s.name}</span></button>)}
        </div>
      ) : null}
      {shape === 'square' ? <div className="morning__bars" aria-hidden="true">{shows.map((s, i) => <i key={s.slug}><i ref={(n) => { bars.current[i] = n }} /></i>)}</div> : null}
      <Film name="morning" shape={shape} seconds={LENGTH} still={still} eager={eager} onTime={onTime} control={control} label={`The 4TP dashboard in 3D, greeting ${shows.map((s) => s.name).join(', ')} in turn, each with its own figures`} />
    </div>
  )
}
