import { useRef, useState } from 'react'
import { PACKAGES } from '../data/packages'
import Title from '../ui/Title'
import Reveal from '../ui/Reveal'
import Btn from '../ui/Btn'
import Icon from '../ui/Icon'
import Story from '../ui/Story'
import { loadFilm } from '../ui/films'
import PickButton from '../ui/PickButton'
import Art from '../ui/Art'
import { Rate } from './Plans'

// Desktop: the packages sit in a rail like the app's sidebar, and the picked one plays beside it.
export default function Packages() {
  const [slug, setSlug] = useState(PACKAGES[0].slug)
  const tabs = useRef({})
  const pkg = PACKAGES.find((p) => p.slug === slug)
  const at = PACKAGES.indexOf(pkg)

  const onKey = (event) => {
    const move = { ArrowDown: 1, ArrowUp: -1 }[event.key]
    if (!move) return
    event.preventDefault()
    const next = PACKAGES[(at + move + PACKAGES.length) % PACKAGES.length].slug
    setSlug(next)
    tabs.current[next].focus()
  }

  return (
    <section id="packages" className="wrap packs">
      <Title lines={['Business software,', 'packed by business']} className="is-center" />
      <Reveal as="p" className="lede is-center">Pick the package that looks like your day. Each one is complete: the screens your staff use, the stock behind them and the books at the end.</Reveal>
      <Reveal className="packs__panel" kind="fade">
        <div className="packs__rail" role="tablist" aria-label="Packages" aria-orientation="vertical" onKeyDown={onKey}>
          <span className="packs__on" style={{ '--at': at }} aria-hidden="true" />
          {PACKAGES.map((p) => (
            <button key={p.slug} ref={(n) => { tabs.current[p.slug] = n }} type="button" role="tab" id={`tab-${p.slug}`} aria-selected={p.slug === slug} aria-controls="package-panel" tabIndex={p.slug === slug ? 0 : -1} onClick={() => setSlug(p.slug)} onPointerEnter={() => loadFilm(p.slug, 'wide').catch(() => {})}>
              <i className={`sb__dot is-${p.tone}`}><Icon name={p.icon} size={16} /></i><span>{p.short ?? p.name}</span><small>{p.modules.length}</small>
            </button>
          ))}
          <p className="packs__key">The number is how many tools come in the package.</p>
        </div>
        <div className={`packs__stage is-${pkg.tone}`} role="tabpanel" id="package-panel" aria-labelledby={`tab-${slug}`} key={slug}>
          <Story slug={slug} name={pkg.name} shape="wide" />
          <div className="packs__info">
            <div>
              <h3>{pkg.name}</h3>
              <p>{pkg.line}</p>
              <Rate slug={pkg.slug} />
              <div className="packs__cta">
                <Btn to={`/${pkg.slug}`} >Open the package</Btn>
                <PickButton slug={pkg.slug} />
              </div>
            </div>
            <Art name={pkg.slug} icon={pkg.icon} />
            <ul className="ticks">
              {pkg.modules.slice(0, 12).map((m, i) => <li key={m.name} style={{ '--i': i }}><Icon name="check" size={11} />{m.name}</li>)}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
