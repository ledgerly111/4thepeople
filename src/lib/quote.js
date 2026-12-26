import { PACKAGES } from '../data/packages'
import { BRANCH_MORE, CLOUD, EINVOICE_PRICE, EXTRA_PRICE, MARKETING, MARKETING_ALONE, SITES, SOFTWARE, USER, YEAR_MONTHS } from '../data/prices'

// What the visitor has chosen in the calculator. `slug` is a package or 'none', for a website or
// marketing without software.
export const START = { slug: 'retail', users: 1, pos: 1, kitchens: 1, vans: 1, more: 0, einvoice: 'None', branches: 1, extras: [], site: null, marketing: false }

const count = (n, one, many) => `${n} ${n === 1 ? one : many}`

// Turns the choice into lines with an amount, and the totals. `part` is the colour on the meter.
export function quoteOf(q) {
  const soft = SOFTWARE[q.slug]
  const name = soft ? PACKAGES.find((p) => p.slug === q.slug).name : null
  const month = []
  const add = (part, text, amount) => { if (amount) month.push({ part, name: text, amount }) }
  let users = 0
  if (soft) {
    let more = q.more
    if (soft.counts) {
      soft.counts.forEach((c) => {
        const full = c.then ? Math.min(q[c.id], c.then.after) : q[c.id]
        const rest = q[c.id] - full
        add('software', count(full, c.one, c.many), full * c.price)
        if (rest) add('software', count(rest, `more ${c.one}`, `more ${c.many}`), rest * c.then.price)
        users += q[c.id] * c.users
      })
    } else {
      add('software', `${name}, 1 user`, soft.price)
      users = 1
      more = q.users - 1
    }
    add('people', count(more, 'more user', 'more users'), more * USER)
    users += more
    if (EINVOICE_PRICE[q.einvoice]) add('einvoice', `E-invoice ${q.einvoice}`, EINVOICE_PRICE[q.einvoice])
    if (q.einvoice === 'Plus') add('einvoice', count(q.branches - 1, 'more unlimited branch', 'more unlimited branches'), (q.branches - 1) * BRANCH_MORE)
    EXTRA_PRICE.filter((e) => q.extras.includes(e.id)).forEach((e) => add('extras', e.name, e.price))
  }
  if (q.marketing) add('marketing', 'Digital marketing', soft ? MARKETING : MARKETING_ALONE)
  const site = SITES.find((s) => s.id === q.site)
  const monthly = month.reduce((sum, l) => sum + l.amount, 0)
  const yearly = soft ? CLOUD : 0
  const software = month.filter((l) => l.part !== 'einvoice' && l.part !== 'marketing').reduce((sum, l) => sum + l.amount, 0)
  const once = site?.price ?? 0
  return {
    name, users, month, monthly, yearly, once, site,
    first: monthly + yearly + once,
    // The software paid for a whole year at once, and what that saves.
    year: software * YEAR_MONTHS, saves: software * (12 - YEAR_MONTHS),
    bundle: soft && site ? (q.marketing ? 'Startup Premium' : 'Startup') : null,
  }
}

// What stands behind the first price of a package.
export const perWhat = (slug) => (SOFTWARE[slug].per ? `a month for each ${SOFTWARE[slug].per}` : 'a month, with 1 user')
