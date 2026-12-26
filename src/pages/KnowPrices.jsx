import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CORE, PACKAGES } from '../data/packages'
import { MARKETING_ADS, MARKETING_GETS, WEBSITE_GETS } from '../data/company'
import { EINVOICE, EINVOICE_INVITE, FAIR_USE, IN_ALL } from '../data/plans'
import { BRANCH_MORE, CLOUD, EINVOICE_MORE, EINVOICE_PRICE, EXTRA_PRICE, MARKETING, MARKETING_ALONE, SITES, SITE_YEAR, SOFTWARE, STARTUP_MONTHS, USER, withVat } from '../data/prices'
import { quoteOf } from '../lib/quote'
import { PRICE_LIST } from '../lib/links'
import { usePlan } from '../lib/plan'
import Art from '../ui/Art'
import Btn from '../ui/Btn'
import Dial from '../ui/Dial'
import Icon from '../ui/Icon'
import Money from '../ui/Money'
import Stepper from '../ui/Stepper'

const Part = ({ title, note, children }) => <section className="ask"><h2>{title}</h2>{note ? <p className="ask__note">{note}</p> : null}{children}</section>
// One of several, as big buttons with a name, a line and a price.
const Choice = ({ on, onClick, name, line, price, more, tone }) => (
  <button type="button" className={`choice ${tone ? `is-${tone}` : ''}`} aria-pressed={on} onClick={onClick}><i><Icon name="check" size={11} /></i><span><strong>{name}</strong>{line ? <small>{line}</small> : null}</span><b>{price}{more ? <small>{more}</small> : null}</b></button>
)
const Gets = ({ title, items }) => <div className="gets"><h3>{title}</h3><ul>{items.map((g) => <li key={g}><Icon name="check" size={11} />{g}</li>)}</ul></div>

export default function KnowPrices() {
  const { quote: q, setQuote, setPriced, add } = usePlan()
  const go = useNavigate()
  const [making, setMaking] = useState('')
  const sum = useMemo(() => quoteOf(q), [q])
  const soft = SOFTWARE[q.slug]
  const pkg = PACKAGES.find((p) => p.slug === q.slug)
  const e = EINVOICE.find((x) => x.id === q.einvoice)
  const empty = !sum.monthly && !sum.once

  const ask = () => {
    setPriced(true)
    if (soft) add(q.slug)
    if (sum.site) add('website')
    if (q.marketing) add('marketing')
    go('/contact')
  }
  const save = async () => {
    setMaking('Making your PDF')
    try {
      const { downloadQuote } = await import('../lib/quotePdf')
      downloadQuote(sum)
      setMaking('Your PDF is ready. Look in your downloads.')
    } catch {
      setMaking('The PDF could not be made. The price list below has every price.')
    }
  }

  return (
    <div className="know">
      <header className="know__head">
        {['ball', 'star', 'cube', 'ring'].map((s) => <Art key={s} name={`shape-${s}`} className={`know__shape is-${s}`} eager />)}
        <h1>Know your prices</h1>
        <p>Choose what you need. The meter shows what it costs, and nobody will call you unless you ask.</p>
      </header>
      <div className="know__in">
        <div className="know__asks">
          <div className="mini" aria-hidden="true">
            <Dial quote={sum} small><small>a month</small></Dial>
            <div><strong>{pkg ? pkg.short ?? pkg.name : 'No software'}</strong><small>{soft ? `${sum.users} ${sum.users === 1 ? 'user' : 'users'}` : 'Website or marketing'}</small></div>
            <a href="#price" tabIndex={-1} onClick={(ev) => { ev.preventDefault(); document.getElementById('price').scrollIntoView({ behavior: 'smooth' }) }}>Details</a>
          </div>

          <Part title="What do you run?">
            <div className="picks" role="group" aria-label="Your business">
              {PACKAGES.map((p) => <button key={p.slug} type="button" className={`is-${p.tone}`} aria-pressed={p.slug === q.slug} onClick={() => setQuote({ slug: p.slug })}><Art name={p.slug} icon={p.icon} /><span>{p.short ?? p.name}</span></button>)}
              <button type="button" className="is-ink picks__none" aria-pressed={q.slug === 'none'} onClick={() => setQuote({ slug: 'none' })}><Icon name="globe" size={18} /><span>No software<span className="is-long">, only a website or marketing</span></span></button>
            </div>
          </Part>

          {soft ? (
            <Part title={soft.counts ? `How many ${soft.per === 'van' ? 'vans' : 'POS and kitchens'}?` : 'How many people will use it?'} note={soft.counts ? null : <>The first user is in the price. Each one after that is <Money v={USER} /> a month.</>}>
              <div className="ask__card">
                {soft.counts ? (
                  <>
                    {soft.counts.map((c) => <Stepper key={c.id} label={c.label} note={<><Money v={c.price} /> a month each{c.then ? <>, and <Money v={c.then.price} /> from the {c.then.from}</> : null}. {c.note}</>} value={q[c.id]} min={c.min} max={c.max} onChange={(v) => setQuote({ [c.id]: v })} />)}
                    <Stepper label="More users" note={<><Money v={USER} /> a month each, for {soft.per === 'van' ? 'the office and the warehouse' : 'managers and waiters with their own sign-in'}.</>} value={q.more} min={0} max={200} onChange={(more) => setQuote({ more })} />
                  </>
                ) : <Stepper label="Users" note="Everyone who signs in" value={q.users} min={1} max={200} slide={30} onChange={(users) => setQuote({ users })} />}
              </div>
            </Part>
          ) : null}

          {soft ? (
            <Part title="Which e-invoicing plan?" note="E-invoicing is opening soon. Most businesses must start by 1 July 2027.">
              <div className="choices" role="group" aria-label="E-invoicing plan">
                <Choice on={q.einvoice === 'None'} onClick={() => setQuote({ einvoice: 'None' })} name="Not now" line="Add it later" price={<Money v={0} />} />
                {EINVOICE.map((x) => <Choice key={x.id} tone={x.tone} on={q.einvoice === x.id} onClick={() => setQuote({ einvoice: x.id })} name={x.id} line={`${x.big} a month${{ Plus: ', and one unlimited* branch', Ultra: ', for every branch' }[x.id] ?? ''}`} price={<Money v={EINVOICE_PRICE[x.id]} />} more="a month" />)}
              </div>
              {q.einvoice === 'Plus' ? <div className="ask__card"><Stepper label="Unlimited branches" note={<>We choose them with you. One is in the price, each one more is <Money v={BRANCH_MORE} /> a month.</>} value={q.branches} min={1} max={30} onChange={(branches) => setQuote({ branches })} /></div> : null}
              {EINVOICE_INVITE.not.includes(q.slug) ? null : <p className="ask__invite"><strong>E-invoice Unlimited</strong> has no limit and no fixed price. We offer it to companies we choose. <Link to="/contact" onClick={() => add(EINVOICE_INVITE.slug)}>Ask us about it</Link></p>}
            </Part>
          ) : null}

          {soft ? (
            <Part title="Anything extra?">
              <div className="choices is-two" role="group" aria-label="Extras">
                {EXTRA_PRICE.map((x) => { const on = q.extras.includes(x.id); return <Choice key={x.id} on={on} onClick={() => setQuote({ extras: on ? q.extras.filter((i) => i !== x.id) : [...q.extras, x.id] })} name={x.name} line={x.copy} price={<Money v={x.price} />} more="a month" /> })}
              </div>
            </Part>
          ) : null}

          <Part title="Do you need a website?" note={<>You pay for it once. The domain, hosting and email are in the price for the first year, then <Money v={SITE_YEAR} /> a year.</>}>
            <div className="choices" role="group" aria-label="Website">
              <Choice on={!q.site} onClick={() => setQuote({ site: null })} name="No website" line="Or you have one" price={<Money v={0} />} />
              {SITES.map((s) => <Choice key={s.id} tone="sky" on={q.site === s.id} onClick={() => setQuote({ site: s.id })} name={`Up to ${s.pages} pages`} line={s.copy.split(', ').slice(1).join(', ').replace(/^i/, 'I')} price={<Money v={s.price} />} more="once" />)}
            </div>
          </Part>

          <Part title="Shall we do the marketing?" note={MARKETING_ADS}>
            <div className="choices is-two" role="group" aria-label="Digital marketing">
              <Choice on={!q.marketing} onClick={() => setQuote({ marketing: false })} name="No marketing" line="You can start later" price={<Money v={0} />} />
              <Choice tone="pink" on={q.marketing} onClick={() => setQuote({ marketing: true })} name="Digital marketing" line="8 posts, 2 videos, Google and one ad campaign" price={<Money v={soft ? MARKETING : MARKETING_ALONE} />} more="a month" />
            </div>
          </Part>
        </div>

        <aside id="price" className="bill" aria-label="Your price">
          <Dial quote={sum}><p>a month</p><small><Money v={withVat(sum.monthly)} /> with VAT</small></Dial>
          {sum.bundle ? <p className="bill__plan"><Icon name="rocket" size={14} />This is the {sum.bundle} plan, for at least {STARTUP_MONTHS} months</p> : null}
          {empty ? <p className="bill__none">Choose a business, a website or marketing to see a price.</p> : (
            <>
              {sum.month.length ? <ul className="bill__lines">{sum.month.map((l) => <li key={l.name}><i className={`on-${l.part}`} />{l.name}<b><Money v={l.amount} /></b></li>)}</ul> : null}
              <dl className="bill__sum">
                {sum.yearly ? <div><dt>Cloud service, once a year</dt><dd><Money v={CLOUD} /></dd></div> : null}
                {sum.once ? <div><dt>Website, once</dt><dd><Money v={sum.once} /></dd></div> : null}
                <div className="is-total"><dt>First payment</dt><dd><Money v={sum.first} /></dd></div>
                <div><dt>First payment with 5% VAT</dt><dd><Money v={withVat(sum.first)} /></dd></div>
              </dl>
            </>
          )}
          {sum.year ? <p className="bill__year"><Icon name="check" size={12} /><span>Pay for the software by the year and it is <Money v={sum.year} />. You save <Money v={sum.saves} />, which is 2 months free.</span></p> : null}
          <Btn className="btn--wide" onClick={ask}>Ask for this price</Btn>
          <button type="button" className="bill__pdf" onClick={save} disabled={empty}><Icon name="file-arrow-down" size={16} />Save my price as a PDF</button>
          <p className="bill__note" role="status">{making || 'Prices are before 5% VAT unless it says so. This is an estimate, and your quote confirms it.'}</p>
        </aside>

        <section className="know__gets">
          <h2>What you get</h2>
          {pkg ? <Gets title={`${pkg.name}, ${pkg.modules.length} tools`} items={pkg.modules.map((m) => m.name)} /> : null}
          {pkg && e ? <Gets title={`E-invoice ${e.id}`} items={[`${e.big} ${e.unit}`, ...e.points]} /> : null}
          {pkg ? <Gets title="With every package" items={[...CORE.map((c) => c.name), ...IN_ALL]} /> : null}
          {sum.site ? <Gets title="Your website" items={[sum.site.copy, ...WEBSITE_GETS.slice(1)]} /> : null}
          {q.marketing ? <Gets title="Marketing, every month" items={MARKETING_GETS} /> : null}
          {sum.bundle ? <Gets title={`With ${sum.bundle}`} items={['Your place on Google Maps', 'Setup and staff training', 'Your customers and products moved in']} /> : null}
          {pkg && e ? <p className="pnote">{q.einvoice === 'Plus' ? `${FAIR_USE} ` : ''}Each e-invoice above the plan is <Money v={EINVOICE_MORE} />.</p> : null}
        </section>
      </div>
      <section className="know__list is-lilac"><Art name="price-soon" icon="wallet" /><div><h2>The whole price list</h2><p>Every product and plan on paper, to keep or to send to your partner.</p></div><div className="know__links"><Btn href={PRICE_LIST} download="4TP price list.pdf" icon="file-arrow-down">Download the PDF</Btn><Btn to="/pricing" variant="line">See it here</Btn></div></section>
    </div>
  )
}
