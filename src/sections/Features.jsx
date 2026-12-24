import { useDeferredValue, useState } from 'react'
import { PAGES } from '../data/packages'
import Title from '../ui/Title'
import Icon from '../ui/Icon'
import { useIsPhone } from '../lib/hooks'

const FILTERS = PAGES.filter((p) => p.slug !== 'custom-software')
// One from each package in turn, so the short list already shows the whole range.
const ALL = FILTERS
  .flatMap((p) => p.modules.map((m, turn) => ({ ...m, turn, slug: p.slug, icon: p.icon, tone: p.tone, pack: p.short ?? p.name })))
  .sort((a, b) => a.turn - b.turn)

export default function Features({ as }) {
  const first = useIsPhone() ? 6 : 12
  const [pack, setPack] = useState('all')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const words = useDeferredValue(query).trim().toLowerCase().split(/\s+/).filter(Boolean)
  const found = ALL.filter((f) => (pack === 'all' || f.slug === pack) && words.every((w) => `${f.name} ${f.copy} ${f.pack}`.toLowerCase().includes(w)))
  const shown = open ? found : found.slice(0, first)
  return (
    <section id="features" className="wrap feats">
      <Title as={as} lines={['All the features']} className="is-center" />
      <p className="lede is-center">{ALL.length} tools across the packages. Search for the one you came for.</p>
      <label className="feats__find">
        <Icon name="magnifying-glass" size={16} />
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try cheque, IMEI, recipe or VAT" aria-label="Search the features" />
      </label>
      <div className="chips" role="group" aria-label="Filter by package">
        <button type="button" aria-pressed={pack === 'all'} onClick={() => setPack('all')}>All</button>
        {FILTERS.map((p) => <button key={p.slug} type="button" aria-pressed={pack === p.slug} onClick={() => setPack(p.slug)}><Icon name={p.icon} size={13} />{p.short ?? p.name}</button>)}
      </div>
      <ul className="feats__grid">
        {shown.map((f, i) => (
          <li key={`${f.slug}-${f.name}`} className={`is-${f.tone}`} style={{ '--i': i % 12 }}><h3>{f.name}</h3><p>{f.copy}</p><small><Icon name={f.icon} size={11} />{f.pack}</small></li>
        ))}
      </ul>
      <p className="feats__none" role="status">{found.length ? '' : 'Nothing by that name. Ask us, it may have another one.'}</p>
      {found.length > first ? (
        <button type="button" className={`feats__more ${open ? 'is-open' : ''}`} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Show fewer' : `Show all ${found.length}`}<Icon name="chevron-down" size={12} /></button>
      ) : null}
    </section>
  )
}
