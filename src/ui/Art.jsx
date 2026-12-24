import Icon from './Icon'
import { PICTURES } from './pictures'

// <Art name="retail"> shows src/art/retail.webp. Without that file the space shows the icon as a soft
// raised tile, at the same size.
export default function Art({ name, icon, wide = false, eager = false, className = '' }) {
  const src = PICTURES[name]
  const cls = `art ${wide ? 'art--wide' : ''} ${className}`
  if (src) return <img src={src} alt="" className={cls} width={wide ? 1080 : 640} height={wide ? 720 : 640} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable="false" />
  return (
    <span className={`${cls} art--space`} aria-hidden="true">
      <i /><i /><b><Icon name={icon} size={40} /></b>
    </span>
  )
}
