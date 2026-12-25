import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { PACKAGES } from '../data/packages'
import { fromPrice, LOWEST, MARKETING, SITES } from '../data/prices'
import { usePlan } from '../lib/plan'
import Icon from '../ui/Icon'
import Money from '../ui/Money'

const LINKS = [['/pricing', 'Pricing'], ['/e-invoicing', 'E-invoicing'], ['/#about', 'About us'], ['/contact', 'Contact']]
const SERVICES = [
  { to: '/products#websites', icon: 'globe', tone: 'sky', name: 'Websites', line: <>From <Money v={SITES[0].price} />, paid once</> },
  { to: '/products#marketing', icon: 'bullhorn', tone: 'pink', name: 'Digital marketing', line: <><Money v={MARKETING} /> a month</> },
  { to: '/products#addons', icon: 'puzzle-piece', tone: 'yellow', name: 'Add-ons', line: 'BYTE AI, CRM, cheques and more' },
]

// Products opens on hover, from its arrow, or as a page of its own.
function Products({ here }) {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  const timer = useRef(0)
  const later = (value, ms) => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(value), ms) }
  const mouse = (value, ms) => (e) => { if (e.pointerType === 'mouse') later(value, ms) }
  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape') { setOpen(false); if (box.current.contains(document.activeElement)) box.current.querySelector('button').focus() } }
    const onDown = (e) => { if (!box.current.contains(e.target)) setOpen(false) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onDown)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onDown) }
  }, [open])
  const go = () => { clearTimeout(timer.current); setOpen(false) }
  const row = (to, icon, tone, name, line) => (
    <Link key={to} to={to} onClick={go} aria-current={to === here ? 'page' : undefined}><i className={`sb__dot is-${tone}`}><Icon name={icon} size={17} /></i><span><strong>{name}</strong><small>{line}</small></span></Link>
  )
  return (
    <div ref={box} className={`top__drop ${open ? 'is-open' : ''}`} onPointerEnter={mouse(true, 90)} onPointerLeave={mouse(false, 220)} onBlur={(e) => { if (open && e.relatedTarget && !box.current.contains(e.relatedTarget)) setOpen(false) }}>
      <Link to="/products" onClick={go} aria-current={here === '/products' ? 'page' : undefined}>Products</Link>
      <button type="button" aria-label="Show the products" aria-expanded={open} aria-controls="products-menu" onClick={() => { clearTimeout(timer.current); setOpen(!open) }}><Icon name="chevron-down" size={11} /></button>
      <div id="products-menu" className="mega" inert={!open}>
        <div className="mega__soft">
          <h2>Business software</h2>
          <div>{PACKAGES.map((p) => row(p.to, p.icon, p.tone, p.short ?? p.name, <>From <Money v={fromPrice(p.slug)} /> a month</>))}</div>
        </div>
        <div className="mega__more">
          <h2>More from 4TP</h2>
          {SERVICES.map((s) => row(s.to, s.icon, s.tone, s.name, s.line))}
          <Link to="/products" onClick={go} className="mega__all">All products<Icon name="arrow-right" size={13} /></Link>
        </div>
      </div>
    </div>
  )
}

// The bar behind the logo and menu button (those are in Sidebar.jsx). A phone shows only search.
export default function Header() {
  const { picked } = usePlan()
  const { pathname } = useLocation()
  return (
    <header className="top">
      <nav aria-label="Main">
        <Products key={pathname} here={pathname} />
        {LINKS.map(([to, label]) => (
          <Link key={to} to={to} aria-current={to === pathname ? 'page' : undefined}>{label}{to === '/contact' && picked.length ? <b key={picked.length} aria-label={`${picked.length} in your request`}>{picked.length}</b> : null}</Link>
        ))}
      </nav>
      <Link to="/know-your-prices" className="top__cta" aria-label={`Know your prices, from AED ${LOWEST} a month`}><i><Icon name="dirham" size={16} /></i>Know your prices</Link>
      <Link to="/features" className="top__find" aria-label="Search the features"><Icon name="magnifying-glass" size={17} /></Link>
    </header>
  )
}
