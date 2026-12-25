import { Link, useLocation } from 'react-router-dom'
import { OFFERS } from '../data/packages'
import Icon from '../ui/Icon'
import { usePlan } from '../lib/plan'

const TABS = [['/', 'house', 'Home'], ['/products', 'layer-group', 'Products'], ['/know-your-prices', 'dirham', 'Prices'], ['/e-invoicing', 'file-signature', 'E-invoice'], ['/contact', 'envelope', 'Contact']]
// Screens that belong to a tab without being its own address.
const tabOf = (path) => (path === '/pricing' ? '/know-your-prices' : path !== '/e-invoicing' && OFFERS.some((o) => o.to === path) ? '/products' : path)

// The floating bar. The white pill slides to the screen you are on.
export default function Tabs() {
  const { pathname } = useLocation()
  const { picked } = usePlan()
  const at = TABS.findIndex(([to]) => to === tabOf(pathname))
  return (
    <nav className="tabs" aria-label="Screens">
      <i className="tabs__on" aria-hidden="true" style={{ '--at': Math.max(at, 0), opacity: at < 0 ? 0 : 1 }} />
      {TABS.map(([to, icon, label], i) => (
        <Link key={to} to={to} aria-current={i === at ? (to === pathname ? 'page' : 'true') : undefined} onClick={() => { if (to === pathname) window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          <Icon name={icon} size={18} /><span>{label}</span>
          {to === '/contact' && picked.length ? <em key={picked.length}>{picked.length}</em> : null}
        </Link>
      ))}
    </nav>
  )
}
