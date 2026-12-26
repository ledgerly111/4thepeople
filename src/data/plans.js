// The packages as plans, the e-invoicing plans and the feature comparison. Prices are in prices.js.
import { PACKAGES } from './packages'

const tools = (slug, n) => PACKAGES.find((p) => p.slug === slug).modules.slice(0, n).map((m) => m.name)

export const PLANS = [
  { slug: 'typing-center-erp', name: 'Typing Centre', tone: 'lilac', for: 'Typing and PRO services' },
  { slug: 'restaurant', name: 'Restaurant', tone: 'orange', for: 'Restaurants and cafeterias' },
  { slug: 'retail', name: 'Retail', tone: 'mint', for: 'Groceries, shops and supermarkets' },
  { slug: 'van-sales', name: 'Van Sales', tone: 'sky', for: 'Distributors selling on the road' },
  { slug: 'mobile-shops', name: 'Mobile Shop', tone: 'pink', for: 'Phones, IMEI and accessories' },
  { slug: 'construction', name: 'Construction', tone: 'yellow', for: 'Contractors and project work' },
  { slug: 'warehouse', name: 'Warehouse', tone: 'cyan', for: 'Storage and wholesale' },
  { slug: 'books', name: 'Books', tone: 'peach', for: 'Accounts and VAT only' },
].map((p) => ({ ...p, gets: tools(p.slug, 8) }))
export const ENTERPRISE_PLAN = { slug: 'enterprise', name: 'Enterprise', tone: 'ink', for: 'Several branches or businesses', gets: ['Any mix of packages', 'Users and branches as agreed', 'Help with setup and data', 'Custom screens and reports'] }

export const EINVOICE = [
  { id: 'Light', art: 'einvoice-base', tone: 'sky', big: '100', unit: 'e-invoices a month', for: 'Shops, typing centres and restaurants', points: ['Send invoices and credit notes', 'Receive supplier e-invoices', 'Alerts at 80% and 100%'] },
  { id: 'Plus', art: 'einvoice-plus', tone: 'pink', big: '300', unit: 'e-invoices a month, shared by the company', for: 'Contractors, wholesalers and small groups', points: ['Unlimited* for one branch we choose with you', 'Report by branch', 'Everything in Light'] },
  { id: 'Ultra', art: 'einvoice-ultra', tone: 'violet', big: '1,500', unit: 'e-invoices a month, for every branch', for: 'Supermarkets, distributors and groups', points: ['No branch to choose, all are covered', 'Report by branch', 'Priority help'] },
]
// Truly unlimited, with no fixed price. `not` lists the packages it is never sold with.
export const EINVOICE_INVITE = { id: 'Unlimited', slug: 'einvoice-unlimited', art: 'einvoice-unlimited', tone: 'mint', big: 'Unlimited', line: 'No limit, on any branch. We offer it to companies we choose and agree the price with each one.', not: ['van-sales'], except: 'Not available for Van Sales.' }
export const FAIR_USE = '* Fair use. Plus covers up to 500 e-invoices a month in total with its unlimited branch, and each unlimited branch you add brings 200 more.'

export const COUNTS = ['A tax invoice you send to a company or government office', 'A credit note for one of those invoices', 'A supplier e-invoice you receive']
export const NEVER_COUNTS = ['Receipts for walk-in customers', 'Quotations and proforma invoices', 'Delivery notes', 'Stock transfers and van loading']

// Ministerial Decision 244 of 2025, and the Federal Tax Authority's own reminders.
export const DEADLINES = [
  { date: '31 March 2027', copy: 'Choose your accredited service provider' },
  { date: '1 July 2027', copy: 'Start sending e-invoices' },
]
export const DEADLINE_WHO = 'For businesses with yearly revenue under AED 50 million. Larger ones start on 1 January 2027.'
export const DEADLINE_SOURCE = 'https://tax.gov.ae/en/media.centre/news/federal.tax.authority.calls.on.persons.subject.to.einvoicing.to.comply.wit.the.prescribed.legal.deadlines.and.avoid.administrative.penalties.aspx'

// Added to any package, with no fixed price yet.
export const ASK_EXTRAS = [
  { icon: 'address-book', name: 'CRM, AI connectors, Scan Studio', copy: 'Monthly, for each one' },
  { icon: 'store', name: 'Another company', copy: 'Its own books, on the same login' },
  { icon: 'list-check', name: 'Setup, training and data moving', copy: 'One time. Free with Startup and Startup Premium' },
]

// Every feature in every plan. y = included, x = paid on top, n = not part of it, a = ask us.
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
  ['With every plan', [
    ['BYTE AI Starter', 'yyyyyyyy'],
    ['Staff access control', 'yyyyyyyy'],
    ['Updates', 'yyyyyyyy'],
  ]],
  ['On top of every plan', [
    ['E-invoicing plan', 'xxxxxxxx'],
    ['Cloud service, once a year', 'xxxxxxxx'],
  ]],
]
export const IN_ALL = ['BYTE AI Starter', 'Staff access control', 'Updates']
