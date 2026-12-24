import Icon from './Icon'
import { usePlan } from '../lib/plan'

// Adds a package to the request at the bottom of the page.
export default function PickButton({ slug, className = '' }) {
  const { picked, toggle } = usePlan()
  const on = picked.includes(slug)
  return (
    <button type="button" className={`pick ${on ? 'is-on' : ''} ${className}`} aria-pressed={on} onClick={() => toggle(slug)}>
      <span className="pick__mark"><Icon name={on ? 'check' : 'plus'} size={12} /></span>
      {on ? 'In your request' : 'Add to request'}
    </button>
  )
}
