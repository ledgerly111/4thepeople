import { Link, useLocation } from 'react-router-dom'
import Icon from '../ui/Icon'
import { usePlan } from '../lib/plan'

const TABS = [['/', 'house', 'Home'], ['/plans', 'layer-group', 'Plans'], ['/e-invoicing', 'file-signature', 'E-invoice'], ['/byte-ai', 'byte', 'BYTE'], ['/contact', 'envelope', 'Contact']]

// The floating bar. The white pill slides to the screen you are on; on a package page it hides.
export default function Tabs() {
  const { pathname } = useLocation()
  const { picked } = usePlan()
  const at = TABS.findIndex(([to]) => to === pathname)
  return (
    <nav className="tabs" aria-label="Screens">
      <i className="tabs__on" aria-hidden="true" style={{ '--at': Math.max(at, 0), opacity: at < 0 ? 0 : 1 }} />
      {TABS.map(([to, icon, label], i) => (
        <Link key={to} to={to} aria-current={i === at ? 'page' : undefined} onClick={() => { if (i === at) window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          <Icon name={icon} size={icon === 'byte' ? 15 : 18} /><span>{label}</span>
          {to === '/contact' && picked.length ? <em key={picked.length}>{picked.length}</em> : null}
        </Link>
      ))}
    </nav>
  )
}
