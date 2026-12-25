import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ADDONS, PACKAGES } from '../data/packages'
import Logo from '../brand/Logo'
import Icon from '../ui/Icon'
import ByteAurora from '../components/byte/ByteAurora'
import { reducedMotion } from '../lib/hooks'
import { usePlan } from '../lib/plan'
import { useByteChat } from '../byte/host'

const SECTIONS = [
  { key: 'packages', title: 'Business software', items: PACKAGES.map((p) => ({ to: p.to, icon: p.icon, tone: p.tone, label: p.name })) },
  { key: 'services', title: 'Websites and marketing', items: [{ to: '/products#websites', icon: 'globe', tone: 'sky', label: 'Websites' }, { to: '/products#marketing', icon: 'bullhorn', tone: 'pink', label: 'Digital marketing' }] },
  { key: 'addons', title: 'Add-ons', items: ADDONS.filter((a) => a.to).map((a) => ({ to: a.to, icon: a.icon, tone: a.tone, label: a.name })) },
  { key: 'site', title: '4TP', items: [{ to: '/', icon: 'house', label: 'Home' }, { to: '/#about', icon: 'users', label: 'About us' }, { to: '/products', icon: 'layer-group', label: 'All products' }, { to: '/pricing', icon: 'dirham', label: 'Pricing' }, { to: '/features', icon: 'list-check', label: 'All the features' }, { to: '/contact', icon: 'envelope', label: 'Contact' }] },
]

// It opens on the software: that is what most people come to the menu for.
const sectionOf = (path) => SECTIONS.find((s) => s.key !== 'site' && s.items.some((i) => i.to === path))?.key ?? 'packages'

// The app's own sidebar, brought to the site. The logo and the menu button live above it: opening
// slides the panel in behind the logo while the button crosses to the panel's edge and turns into a close.
export default function Sidebar({ open, setOpen }) {
  const { pathname, hash } = useLocation()
  const { picked } = usePlan()
  const { openByte } = useByteChat()
  const [section, setSection] = useState(() => sectionOf(pathname))
  const panel = useRef(null)
  const button = useRef(null)
  const drag = useRef(null)
  const close = useCallback(() => setOpen(false), [setOpen])

  const [seen, setSeen] = useState(pathname)
  if (seen !== pathname) {
    setSeen(pathname)
    setSection(sectionOf(pathname))
  }

  // Panel, page and rows move together, on transform only.
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('sb-open', open)
    const rows = panel.current.querySelectorAll('[data-row]')
    const slow = reducedMotion() ? 0.001 : 1
    const width = panel.current.offsetWidth
    const page = window.innerWidth < 860 ? width * 0.82 : 110
    gsap.killTweensOf([panel.current, '.page', rows])
    if (open) {
      gsap.to(panel.current, { x: 0, duration: 0.62 * slow, ease: 'expo.out' })
      gsap.to('.page', { x: page, duration: 0.7 * slow, ease: 'expo.out' })
      gsap.fromTo(rows, { x: -34, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5 * slow, stagger: 0.022 * slow, delay: 0.1 * slow, ease: 'power3.out' })
    } else {
      gsap.to(rows, { x: -22, opacity: 0, duration: 0.18 * slow, stagger: { each: 0.008 * slow, from: 'end' }, ease: 'power1.in' })
      gsap.to(panel.current, { x: -width - 24, duration: 0.42 * slow, delay: 0.05 * slow, ease: 'power3.inOut' })
      gsap.to('.page', { x: 0, duration: 0.5 * slow, delay: 0.03 * slow, ease: 'power3.inOut', clearProps: 'transform' })
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const trigger = button.current
    const nav = panel.current
    const onKey = (event) => {
      if (event.key === 'Escape') close()
      if (event.key === 'Tab') {
        // Keep focus between the menu button and the panel's last link while it is open.
        const all = [trigger, ...nav.querySelectorAll('a, button')].filter((n) => !n.closest('[inert]'))
        const at = all.indexOf(document.activeElement)
        const next = event.shiftKey ? at - 1 : at + 1
        if (at === -1 || next < 0 || next >= all.length) {
          event.preventDefault()
          all[event.shiftKey ? all.length - 1 : 0].focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      if (nav.contains(document.activeElement)) trigger.focus({ preventScroll: true })
    }
  }, [open, close])

  // Drag the panel left to put it away.
  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse') return
    drag.current = { x: event.clientX, y: event.clientY, on: false, dx: 0 }
  }
  const onPointerMove = (event) => {
    const d = drag.current
    if (!d) return
    d.dx = Math.min(0, event.clientX - d.x)
    if (!d.on && d.dx < -8 && Math.abs(event.clientY - d.y) < -d.dx) d.on = true
    if (d.on) gsap.set(panel.current, { x: d.dx })
  }
  const onPointerUp = () => {
    const d = drag.current
    drag.current = null
    if (!d?.on) return
    if (d.dx < -70) close()
    else gsap.to(panel.current, { x: 0, duration: 0.35, ease: 'power3.out' })
  }

  const here = `${pathname}${hash}`
  return (
    <>
      <div className="sb-scrim" onClick={close} aria-hidden="true" />
      <div className={`brandbar ${open ? 'is-open' : ''}`}>
        <Link to="/" onClick={close} aria-label="4TP home" className="brandbar__logo"><Logo /></Link>
        <button ref={button} type="button" className="burger" aria-expanded={open} aria-controls="sidebar" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <i /><i /><b />
        </button>
      </div>
      <nav ref={panel} id="sidebar" className="sb" aria-label="Site" inert={!open} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
        <Link data-row to="/know-your-prices" onClick={close} className="sb__row sb__quick"><Icon name="dirham" size={18} /><span>Know your prices</span><i className="go"><Icon name="arrow-right" size={13} /></i></Link>
        <div className="sb__groups">
          {SECTIONS.map((s) => {
            const isOpen = section === s.key
            return (
              <div key={s.key} data-row className={`sb__group ${isOpen ? 'is-open' : ''}`}>
                <button type="button" aria-expanded={isOpen} aria-controls={`sb-${s.key}`} onClick={() => setSection(isOpen ? null : s.key)}>{s.title}<Icon name="chevron-down" size={10} /></button>
                <div id={`sb-${s.key}`} className="sb__body" inert={!isOpen}>
                  <ul>
                    {s.items.map((item, i) => (
                      <li key={item.to} style={{ '--i': i }}>
                        <Link to={item.to} onClick={close} className={`sb__row ${here === item.to ? 'is-here' : ''}`} aria-current={here === item.to ? 'page' : undefined}>
                          <i className={`sb__dot is-${item.tone ?? 'none'}`}><Icon name={item.icon} size={15} /></i><span>{item.label}</span>
                          {picked.includes(item.to.slice(1)) ? <em>Added</em> : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
        <div data-row className="sb__foot">
          <a href="mailto:hello@4tp.ae" className="sb__mail" aria-label="Email hello@4tp.ae"><Icon name="envelope" size={16} /></a>
          <button type="button" onClick={() => { close(); openByte() }} className="sb__ask"><ByteAurora size={22} state={open ? 'idle' : 'static'} title="" />Ask Byte</button>
        </div>
      </nav>
    </>
  )
}
