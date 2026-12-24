// Plans and e-invoicing plans, as customers see them. No prices here on purpose: they are not
// announced yet, and this repository is public.
import { PACKAGES } from './packages'

const tools = (slug, n) => PACKAGES.find((p) => p.slug === slug).modules.slice(0, n).map((m) => m.name)

export const PRICE_SOON = 'Price announced soon'

// `has` is what is counted in the plan; `gets` is what the package brings.
export const PLANS = [
  { slug: 'typing-center-erp', name: 'Typing Centre', tone: 'lilac', for: 'Typing and PRO services', has: ['5 users', '1 branch'], gets: tools('typing-center-erp', 8) },
  { slug: 'restaurant', name: 'Restaurant', tone: 'orange', for: 'Restaurants and cafeterias', has: ['8 users', '2 tills', 'Kitchen display'], gets: tools('restaurant', 8) },
  {
    slug: 'retail', name: 'Retail', tone: 'mint', for: 'Groceries, shops and supermarkets', gets: tools('retail', 8),
    sizes: [
      { id: 'Lite', for: 'Grocery or small shop', has: ['3 users', '1 till'] },
      { id: 'Standard', for: 'Supermarket', has: ['10 users', '3 tills'] },
      { id: 'Pro', for: 'Large supermarket', has: ['25 users', '6 tills', '2 branches'] },
    ],
  },
  { slug: 'van-sales', name: 'Van Sales', tone: 'sky', for: 'Distributors selling on the road', has: ['5 users', '1 van'], gets: tools('van-sales', 8) },
  { slug: 'mobile-shops', name: 'Mobile Shop', tone: 'pink', for: 'Phones, IMEI and accessories', has: ['4 users', '1 till'], gets: tools('mobile-shops', 8) },
  { slug: 'construction', name: 'Construction', tone: 'yellow', for: 'Contractors and project work', has: ['10 users', '1 branch'], gets: tools('construction', 8) },
  { slug: 'warehouse', name: 'Warehouse', tone: 'cyan', for: 'Storage and wholesale', has: ['5 users', '1 warehouse'], gets: tools('warehouse', 8) },
  { slug: 'books', name: 'Books', tone: 'peach', for: 'Accounts and VAT only', has: ['3 users', '1 branch'], gets: tools('books', 8) },
  { slug: 'enterprise', name: 'Enterprise', tone: 'ink', for: 'Several branches or businesses', has: ['Users as agreed', 'Branches as agreed'], gets: ['Any mix of packages', 'Help with setup and data', 'Custom screens and reports'] },
]

export const EINVOICE = [
  { id: 'Base', art: 'einvoice-base', tone: 'sky', big: '200', unit: 'e-invoices a month', for: 'Shops, typing centres and restaurants', points: ['Send invoices and credit notes', 'Receive supplier e-invoices', 'Alerts at 80% and 100%'], tag: 'In every plan' },
  { id: 'Plus', art: 'einvoice-plus', tone: 'pink', big: '500', unit: 'a month, shared by the company', for: 'Supermarkets, vans and busy branches', points: ['Unlimited* for the branches you select', 'Report by branch', 'Everything in Base'] },
  { id: 'Ultra', art: 'einvoice-ultra', tone: 'violet', big: 'Unlimited*', unit: 'for every branch', for: 'Large supermarkets, distributors and groups', points: ['No branch to choose, all are covered', 'Report by branch', 'Priority help'] },
]
export const FAIR_USE = '* A fair-use limit applies. We will publish it together with the prices.'

export const COUNTS = ['A tax invoice you send to a company or government office', 'A credit note for one of those invoices', 'A supplier e-invoice you receive']
export const NEVER_COUNTS = ['Receipts for walk-in customers', 'Quotations and proforma invoices', 'Delivery notes', 'Stock transfers and van loading']

// Ministerial Decision 244 of 2025, and the Federal Tax Authority's own reminders.
export const DEADLINES = [
  { date: '31 March 2027', copy: 'Choose your accredited service provider' },
  { date: '1 July 2027', copy: 'Start sending e-invoices' },
]
export const DEADLINE_WHO = 'For businesses with yearly revenue under AED 50 million. Larger ones start on 1 January 2027.'
export const DEADLINE_SOURCE = 'https://tax.gov.ae/en/media.centre/news/federal.tax.authority.calls.on.persons.subject.to.einvoicing.to.comply.wit.the.prescribed.legal.deadlines.and.avoid.administrative.penalties.aspx'

export const EXTRAS = [
  { icon: 'users', name: 'More users, tills, vans or branches', copy: 'Monthly, for each one' },
  { icon: 'byte', name: 'BYTE AI Pro', copy: 'More questions each month, fair-use limit' },
  { icon: 'address-book', name: 'CRM, AI connectors, Scan Studio', copy: 'Monthly, for each one' },
  { icon: 'store', name: 'Another company', copy: 'Its own books, on the same login' },
  { icon: 'list-check', name: 'Setup, training and data moving', copy: 'One time' },
]

// Every feature in every plan. y = included, x = can be added, n = not part of it, a = ask us.
export const COMPARE_PLANS = ['books', 'retail', 'mobile-shops', 'restaurant', 'typing-center-erp', 'van-sales', 'construction', 'warehouse']
export const COMPARE = [
  ['Money', [
    ['VAT invoices and customers', 'yyyyyyya'],
    ['Expenses', 'yyyyyyyy'],
    ['Journal, ledger, trial balance', 'yyyyayyy'],
    ['Profit and loss, balance sheet', 'yyyyayyy'],
    ['Bank reconciliation', 'yxxxnyxx'],
    ['Cheques and post-dated cheques', 'nyxynyyy'],
  ]],
  ['Stock and buying', [
    ['Products and barcodes', 'xyyynyyy'],
    ['Suppliers', 'xyyyyyyy'],
    ['Purchase orders', 'xyyynyyy'],
    ['Warehouses and transfers', 'nyyynyyy'],
    ['Stock value', 'nyyynyyy'],
  ]],
  ['Selling', [
    ['Counter or till', 'nyyyyynn'],
    ['IMEI and warranty', 'nnynnnnn'],
    ['Tables, kitchen display, recipes', 'nnnynnnn'],
    ['Delivery orders and shifts', 'nnnynnnn'],
    ['Work orders, fee wallets, commissions', 'nnnnynnn'],
    ['Van loading, routes, collections', 'nnnnnynn'],
    ['BOQ, stage billing, project cost', 'nnnnnnyn'],
  ]],
  ['Growth', [
    ['CRM and follow-ups', 'xxxxyyyx'],
    ['AI connectors', 'xxxxxyxx'],
    ['Scan Studio', 'nxnnnxxx'],
  ]],
  ['In every plan', [
    ['E-invoice Base, 200 a month', 'yyyyyyyy'],
    ['BYTE AI Starter', 'yyyyyyyy'],
    ['Staff access control', 'yyyyyyyy'],
    ['Cloud hosting and updates', 'yyyyyyyy'],
  ]],
]
export const IN_ALL = ['E-invoice Base', 'BYTE AI Starter', 'Staff access control', 'Cloud hosting and updates']
