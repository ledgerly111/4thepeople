import { Link } from 'react-router-dom'
import Icon from './Icon'

// variant: solid (black pill), line (white with a black edge), mini. The arrow has its own circle.
export default function Btn({ to, href, variant = 'solid', icon = 'arrow-right', className = '', children, ...rest }) {
  const cls = `btn btn--${variant} ${className}`.trim()
  const inner = (
    <>
      <span className="btn__label">{children}</span>
      {icon ? <span className="btn__icon"><Icon name={icon} size={14} /></span> : null}
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>
  return <button type="button" className={cls} {...rest}>{inner}</button>
}
