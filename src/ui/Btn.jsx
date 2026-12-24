import { Link } from 'react-router-dom'
import Icon from './Icon'

// A press leaves a ring of light where the finger or pointer landed.
function ripple(event) {
  const node = event.currentTarget
  const box = node.getBoundingClientRect()
  const ring = document.createElement('span')
  ring.className = 'btn__ripple'
  ring.style.left = `${event.clientX - box.left}px`
  ring.style.top = `${event.clientY - box.top}px`
  ring.addEventListener('animationend', () => ring.remove())
  node.append(ring)
}

const SPARKS = [8, 19, 31, 42, 55, 66, 78, 90]

// variant: glow (primary, lit from below), glass (outline with a light running round it), plain.
export default function Btn({ to, href, variant = 'glow', icon = 'arrow-right', className = '', children, ...rest }) {
  const cls = `btn btn--${variant} ${className}`.trim()
  const inner = (
    <>
      {variant === 'glow' ? (
        <span className="btn__sparks" aria-hidden="true">
          {SPARKS.map((x, i) => <i key={x} style={{ left: `${x}%`, '--i': i }} />)}
        </span>
      ) : null}
      <span className="btn__label">{children}</span>
      {icon ? <span className="btn__icon"><Icon name={icon} size={14} /></span> : null}
    </>
  )
  // A #section is a router link too, so the page scrolls to it smoothly.
  const link = to ?? (href?.startsWith('#') ? href : null)
  if (link) return <Link to={link} className={cls} onPointerDown={ripple} {...rest}>{inner}</Link>
  if (href) return <a href={href} className={cls} onPointerDown={ripple} {...rest}>{inner}</a>
  return <button type="button" className={cls} onPointerDown={ripple} {...rest}>{inner}</button>
}
