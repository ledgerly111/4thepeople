import ByteAurora from '../components/byte/ByteAurora'
import { ICONS } from './iconPaths'
import { DIRHAM } from './dirham'

// An app sidebar icon. BYTE has its own orb, as it does in the app.
export default function Icon({ name, size = 18, className = '' }) {
  if (name === 'byte') return <ByteAurora size={size + 4} className={className} title="BYTE AI" />
  const [w, h, d] = name === 'dirham' ? [1000, 870, DIRHAM] : ICONS[name]
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={size} height={size} className={`ic ${className}`} aria-hidden="true">
      <path d={d} fill="currentColor" />
    </svg>
  )
}
