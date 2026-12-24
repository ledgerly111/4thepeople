import { useEffect, useRef } from 'react'
import Icon from '../ui/Icon'
import { reducedMotion } from '../lib/hooks'

// One row of businesses to choose from. The chosen one stays in the middle.
export default function BusinessRow({ items, slug, onPick }) {
  const row = useRef(null)
  const first = useRef(true)
  useEffect(() => {
    const node = row.current.querySelector('[aria-pressed="true"]')
    if (node) row.current.scrollTo({ left: node.offsetLeft - row.current.clientWidth / 2 + node.offsetWidth / 2, behavior: first.current || reducedMotion() ? 'auto' : 'smooth' })
    first.current = false
  }, [slug])
  return (
    <div ref={row} className="chips chips--row" role="group" aria-label="Choose your business">
      {items.map((p) => <button key={p.slug} type="button" aria-pressed={p.slug === slug} onClick={() => onPick(p.slug)}><Icon name={p.icon} size={14} />{p.short ?? p.name}</button>)}
    </div>
  )
}
