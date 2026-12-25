import Icon from './Icon'

// − number + and, for longer ranges, a slider under it.
export default function Stepper({ label, note, value, min, max, slide = false, onChange }) {
  const set = (v) => onChange(Math.min(max, Math.max(min, Math.round(v) || min)))
  return (
    <div className="stepper">
      <div className="stepper__text"><strong>{label}</strong>{note ? <small>{note}</small> : null}</div>
      <div className="stepper__box" role="group" aria-label={label}>
        <button type="button" aria-label={`One less: ${label}`} disabled={value <= min} onClick={() => set(value - 1)}><Icon name="minus" size={14} /></button>
        <output aria-live="polite" key={value}>{value}</output>
        <button type="button" aria-label={`One more: ${label}`} disabled={value >= max} onClick={() => set(value + 1)}><Icon name="plus" size={14} /></button>
      </div>
      {slide ? <input type="range" min={min} max={slide} value={Math.min(value, slide)} aria-label={label} style={{ '--fill': `${((Math.min(value, slide) - min) / (slide - min)) * 100}%` }} onChange={(e) => set(+e.target.value)} /> : null}
    </div>
  )
}
