import { Link, useLocation } from 'react-router-dom'
import { usePlan } from '../lib/plan'
import Icon from '../ui/Icon'

const LINKS = [['/#packages', 'Packages'], ['/plans', 'Plans'], ['/e-invoicing', 'E-invoicing'], ['/#addons', 'Add-ons'], ['/#features', 'Features']]

// The bar behind the logo and menu button (those are in Sidebar.jsx). A phone shows only search.
export default function Header() {
  const { picked } = usePlan()
  const { pathname } = useLocation()
  return (
    <header className="top">
      <nav aria-label="Main">{LINKS.map(([to, label]) => <Link key={to} to={to} aria-current={to === pathname ? 'page' : undefined}>{label}</Link>)}</nav>
      <Link to={pathname === '/contact' ? '/contact' : '#contact'} className="top__cta">{picked.length ? <><b key={picked.length}>{picked.length}</b> in your request</> : 'Request a quote'}<Icon name="arrow-right" size={12} /></Link>
      <Link to="/features" className="top__find" aria-label="Search the features"><Icon name="magnifying-glass" size={17} /></Link>
    </header>
  )
}
