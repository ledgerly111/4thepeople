import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useSteps } from '../lib/hooks'
import Num from '../ui/Num'
import Icon from '../ui/Icon'
import Win from './Win'

const TIMES = [1500, 2100, 2100, 2100, 2400]
const ROUTE = 'M36 214 C 70 150, 96 196, 128 150 S 150 74, 206 82 S 262 150, 300 128 S 344 46, 404 40'
const STOPS = [
  { at: 0.27, x: 128, y: 150, name: 'Al Madina Grocery', sale: 640 },
  { at: 0.5, x: 206, y: 82, name: 'Corner Cafeteria', sale: 385 },
  { at: 0.74, x: 300, y: 128, name: 'Sunrise Supermarket', sale: 1120 },
]
const PROGRESS = [0, 0.27, 0.5, 0.74, 1]

export default function VanScene({ play }) {
  const step = useSteps(TIMES, play)
  const path = useRef(null)
  const van = useRef(null)
  const trail = useRef(null)
  const pos = useRef({ p: 0 })

  useEffect(() => {
    const total = path.current.getTotalLength()
    const paint = () => {
      if (!path.current) return // the scene was swapped out mid-drive
      const at = path.current.getPointAtLength(total * pos.current.p)
      const next = path.current.getPointAtLength(Math.min(total, total * pos.current.p + 3))
      const turn = pos.current.p >= 0.995 ? 0 : Math.max(-24, Math.min(24, (Math.atan2(next.y - at.y, next.x - at.x) * 180) / Math.PI))
      van.current.setAttribute('transform', `translate(${at.x} ${at.y - 9}) rotate(${turn})`)
      trail.current.style.strokeDashoffset = 1 - pos.current.p
    }
    if (step === 0) pos.current.p = 0
    const tween = gsap.to(pos.current, { p: PROGRESS[step], duration: step ? 1.3 : 0.01, ease: 'power2.inOut', onUpdate: paint })
    paint()
    return () => tween.kill()
  }, [step])

  const done = Math.min(step, 3)
  const sold = STOPS.slice(0, done).reduce((a, s) => a + s.sale, 0)
  return (
    <Win icon="route" title="My route" note={step === 4 ? 'Back at the warehouse' : `Stop ${Math.min(done + 1, 3)} of 3`} tone={step === 4 ? 'is-ok' : ''}>
      <div className="van">
        <svg className="van__map" viewBox="0 0 440 250" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <g className="van__blocks">
            {[[20, 20, 74, 56], [112, 18, 62, 40], [250, 20, 66, 50], [20, 96, 60, 40], [160, 128, 84, 40], [330, 110, 90, 56], [96, 196, 80, 40], [196, 190, 70, 46], [286, 188, 60, 48], [366, 188, 56, 48]].map(([x, y, w, h]) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="8" />)}
          </g>
          <path d={ROUTE} className="van__road" />
          <path ref={path} d={ROUTE} className="van__line" />
          <path ref={trail} d={ROUTE} className="van__trail" pathLength="1" />
          {STOPS.map((s, i) => (
            <g key={s.name} className={`van__stop ${step > i ? 'is-done' : ''}`} transform={`translate(${s.x} ${s.y})`}>
              <circle r="15" className="van__pulse" />
              <circle r="7" />
            </g>
          ))}
          <g ref={van} className="van__van">
            <rect x="-19" y="-11" width="24" height="17" rx="3" />
            <path d="M5 -7 h8 l6 7 v6 h-14 z" />
            <circle cx="-11" cy="8" r="4" /><circle cx="10" cy="8" r="4" />
          </g>
        </svg>
        <div className="van__side">
          <div className="van__kpis">
            <p><small>Sold today</small><b><Num value={sold} dp={0} /></b></p>
            <p><small>Left on van</small><b><Num value={184 - done * 41} /> units</b></p>
          </div>
          <ol>
            {STOPS.map((s, i) => (
              <li key={s.name} className={step > i ? 'is-done' : step === i ? 'is-next' : ''}>
                <span className="van__tick">{step > i ? <Icon name="check" size={10} /> : i + 1}</span>
                <span>{s.name}<small>{step > i ? (i === 1 ? 'On credit' : 'Cash collected') : 'Waiting'}</small></span>
                <b>{step > i ? s.sale.toLocaleString('en-US', { minimumFractionDigits: 2 }) : ''}</b>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Win>
  )
}
