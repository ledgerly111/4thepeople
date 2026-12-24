import Icon from './Icon'

// Pictures live in src/art and are matched by name: src/art/retail.webp fills every <Art name="retail">.
// Until a file is there the space shows the icon as a soft raised tile, at the same size.
const FILES = import.meta.glob('../art/*.{webp,png,jpg,avif}', { eager: true, query: '?url', import: 'default' })
const ART = Object.fromEntries(Object.entries(FILES).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]))

export default function Art({ name, icon, wide = false, eager = false, className = '' }) {
  const src = ART[name]
  const cls = `art ${wide ? 'art--wide' : ''} ${className}`
  if (src) return <img src={src} alt="" className={cls} width={wide ? 960 : 640} height={640} loading={eager ? 'eager' : 'lazy'} decoding="async" draggable="false" />
  return (
    <span className={`${cls} art--space`} aria-hidden="true">
      <i /><i /><b><Icon name={icon} size={40} /></b>
    </span>
  )
}
