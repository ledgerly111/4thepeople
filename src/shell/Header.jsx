import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePlan } from '../lib/plan'
import Icon from '../ui/Icon'

const LINKS = [['/#packages', 'Packages'], ['/#addons', 'Add-ons'], ['/#features', 'Features'], ['/custom-software', 'Custom software']]

// The bar behind the logo and menu button (those are in Sidebar.jsx).
export default function Header() {
  const [solid, setSolid] = useState(false)
  const { picked } = usePlan()
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={`top ${solid ? 'is-solid' : ''}`}>
      <nav aria-label="Main">{LINKS.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</nav>
      <Link to="/#contact" className="top__cta">{picked.length ? <><b key={picked.length}>{picked.length}</b> in your request</> : 'Request a quote'}<Icon name="arrow-right" size={12} /></Link>
    </header>
  )
}
