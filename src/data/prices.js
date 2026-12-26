// What customers pay, in dirhams and before VAT. The site, the price calculator and the PDF price list
// all read this file. The repository is public: costs, margins and provider terms never go in here.
export const VAT = 0.05
export const USER = 20 // each extra user, a month
export const CLOUD = 250 // the cloud service, a year for each company
export const YEAR_MONTHS = 10 // months paid when the software is paid for a year. Not for e-invoicing or marketing.

// Most packages are charged by the user: `price` is a month with one user. Van Sales is charged by the
// van and Restaurant by the POS and the kitchen screen; `users` is how many come with each of those.
// `then` is a lower price for each one after the first `after`.
export const SOFTWARE = {
  'typing-center-erp': { price: 109 },
  restaurant: {
    per: 'POS',
    counts: [
      { id: 'pos', label: 'POS', note: 'Each POS comes with one user.', one: 'POS', many: 'POS', price: 99, users: 1, min: 1, max: 20 },
      { id: 'kitchens', label: 'Kitchen screens', note: 'One for each kitchen or bar that cooks orders.', one: 'kitchen screen', many: 'kitchen screens', price: 39, users: 0, min: 0, max: 10 },
    ],
  },
  retail: { price: 99 },
  'van-sales': { per: 'van', counts: [{ id: 'vans', label: 'Vans', note: 'Each van comes with one user.', one: 'van', many: 'vans', price: 149, then: { after: 3, price: 119, from: '4th' }, users: 1, min: 1, max: 40 }] },
  'mobile-shops': { price: 119 },
  construction: { price: 249 },
  warehouse: { price: 129 },
  books: { price: 59 },
}
export const fromPrice = (slug) => SOFTWARE[slug].price ?? SOFTWARE[slug].counts[0].price
export const LOWEST = Math.min(...Object.keys(SOFTWARE).map(fromPrice))

// E-invoice Unlimited has no price: it is only given to companies 4TP chooses, and never with Van Sales.
export const EINVOICE_PRICE = { Light: 19, Plus: 49, Ultra: 179 }
export const EINVOICE_MORE = 0.25 // each e-invoice above the plan
export const BRANCH_MORE = 25 // each unlimited branch after the first on E-invoice Plus

export const EXTRA_PRICE = [
  { id: 'byte', icon: 'byte', name: 'BYTE AI Pro', copy: 'More questions each month, fair use applies', price: 59 },
  { id: 'support', icon: 'user-tie', name: 'Priority support', copy: 'Your messages are answered first', price: 99 },
]

// Paid once. From the second year the domain, hosting and email are renewed for SITE_YEAR a year.
export const SITES = [
  { id: 'Small', price: 699, pages: 3, copy: 'Up to 3 pages, in English' },
  { id: 'Medium', price: 949, pages: 5, copy: 'Up to 5 pages, in English and Arabic' },
  { id: 'Large', price: 1149, pages: 8, copy: 'Up to 8 pages, in English and Arabic, with your menu or product list' },
]
export const SITE_YEAR = 250

export const MARKETING = 1490 // a month, with any 4TP software package
export const MARKETING_ALONE = 1690 // a month, without one
export const ENTERPRISE = 1200 // from, a month
export const STARTUP_MONTHS = 3 // the shortest term of Startup and Startup Premium

export const withVat = (v) => Math.round(v * (1 + VAT) * 100) / 100
export const digits = (v) => v.toLocaleString('en-US', Number.isInteger(v) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 })
