import { Fragment } from 'react'
import { digits } from '../data/prices'
import { DIRHAM, DIRHAM_BOX } from './dirham'

// The dirham symbol, as tall as the digits beside it. Screen readers and copied text get "AED".
export function Dirham() {
  return <><svg viewBox={DIRHAM_BOX} className="dirham" aria-hidden="true"><path d={DIRHAM} /></svg><span className="sr">AED </span></>
}

export default function Money({ v, children, className = '' }) {
  return <span className={`money ${className}`}><Dirham />{children ?? digits(v)}</span>
}

// Shows the symbol for every "AED 12,650" inside a sentence.
export function Words({ children }) {
  return children.split(/(AED [\d,.]*\d)/).map((part, i) => <Fragment key={i}>{i % 2 ? <Money>{part.slice(4)}</Money> : part}</Fragment>)
}
