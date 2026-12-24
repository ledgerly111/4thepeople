// What the site sells: a package per kind of business, then add-ons that sit on any of them.
// Copy for each package's page comes from products.js / moreProducts.js by slug.
import { PRODUCTS } from './products'
import { MORE_PRODUCTS } from './moreProducts'
import { sentenceCase } from '../lib/text'

const DETAILS = new Map([...PRODUCTS, ...MORE_PRODUCTS].map((p) => [p.slug, p]))

// `to` is the address of the thing's own page, if it has one.
const define = (pkg) => {
  const detail = DETAILS.get(pkg.slug)
  if (!detail) return { modules: [], ...pkg, page: false }
  return {
    ...pkg,
    page: true,
    to: `/${pkg.slug}`,
    intro: detail.intro,
    dayTitle: sentenceCase(detail.dayTitle.join(' ')),
    dayCopy: detail.dayCopy,
    steps: detail.steps.map((s) => ({ ...s, name: sentenceCase(s.name) })),
    modules: detail.modules.map((m) => ({ name: sentenceCase(m.name), copy: m.copy })),
    extras: detail.extras,
    ctaTitle: detail.ctaTitle,
  }
}

export const PACKAGES = [
  { slug: 'typing-center-erp', tone: 'lilac', name: 'Typing Centre', icon: 'passport', scene: 'typing', line: 'Walk-in to invoice on one screen, with government fees kept apart from yours.', top: ['Scan an ID, the form fills', 'Fee wallets for each portal', 'Status link for the customer'] },
  { slug: 'restaurant', tone: 'orange', name: 'Restaurant & Cafeteria', short: 'Restaurant', icon: 'utensils', scene: 'restaurant', line: 'Floor, kitchen, delivery and the cash drawer on the same ticket.', top: ['Kitchen display with timers', 'Tables, takeaway, delivery', 'Recipes that use up stock'] },
  { slug: 'retail', tone: 'mint', name: 'Retail Shop', short: 'Retail', icon: 'store', scene: 'retail', line: 'Scan, sell and close the day. The shelf count moves with the sale.', top: ['Barcode counter', 'Credit and part payment', 'End-of-day count'] },
  { slug: 'van-sales', tone: 'sky', name: 'Van Sales', icon: 'truck', scene: 'van', line: 'Load in the morning, sell on the route, unload with the numbers settled.', top: ['My Route for the driver', 'Each van holds its own stock', 'Collections on the road'] },
  { slug: 'mobile-shops', tone: 'pink', name: 'Mobile Shop', icon: 'mobile-screen', scene: 'mobile', line: 'Every handset known by its IMEI, from the box it came in to the day it returns.', top: ['IMEI checked at the sale', 'Warranty on the receipt', 'Colours and storage in one model'] },
  { slug: 'construction', tone: 'yellow', name: 'Construction', icon: 'helmet-safety', scene: 'construction', line: 'Quote with a BOQ, bill in stages, and see what each job has cost so far.', top: ['BOQ quotations with revisions', 'Advance, progress, retention', 'Every bill charged to its job'] },
  { slug: 'warehouse', tone: 'cyan', name: 'Warehouse', icon: 'warehouse', scene: 'warehouse', line: 'Know what you have, where it sits and what it is worth.', top: ['Request, send, confirm', 'Batches and expiry', 'Stock value by location'] },
  { slug: 'books', tone: 'peach', name: 'Books', icon: 'book-open', scene: 'books', line: 'Double-entry accounts that keep themselves up to date.', top: ['Journal posts itself', 'Bank statement matching', 'P&L and balance sheet'] },
].map(define)

export const ADDONS = [
  { slug: 'byte-ai', tone: 'lilac', name: 'BYTE AI', icon: 'byte', scene: 'byte', line: 'Ask about sales, stock or money in English or Arabic. It answers from your live data.' },
  { slug: 'crm', tone: 'pink', name: 'CRM', icon: 'address-book', scene: 'crm', line: 'Leads with an owner and a next follow-up date, all the way to the quotation.' },
  { slug: 'mcp-server', tone: 'sky', name: 'AI Connectors', icon: 'plug', scene: 'connect', line: 'Let Claude, ChatGPT and other assistants read your 4TP data and prepare work you approve.' },
  { slug: 'e-invoicing', tone: 'yellow', to: '/e-invoicing', name: 'UAE E-invoicing', icon: 'file-signature', line: 'E-invoices for companies and government offices, sent through your accredited provider. Three plans.' },
  { slug: 'cheques', tone: 'mint', name: 'Cheques & PDC', icon: 'money-check', line: 'Chequebooks, post-dated cheques, printing and clearing, with what is due this week.' },
  { slug: 'scan-studio', tone: 'orange', name: 'Scan Studio', icon: 'file-import', line: 'Scan a supplier’s PDF quotation and turn it into a draft purchase order.' },
  { slug: 'custom-software', tone: 'cyan', name: 'Custom Software', icon: 'code', scene: 'custom', line: 'Something no package covers? We write it for you, host it and keep it running.' },
].map(define)

export const OFFERS = [...PACKAGES, ...ADDONS]
export const PAGES = OFFERS.filter((o) => o.page)
// Pages that are not a package. The deploy script gives each one its own file.
export const SCREENS = [
  { slug: 'plans', name: 'Plans' },
  { slug: 'e-invoicing', name: 'UAE E-invoicing' },
  { slug: 'features', name: 'All the features' },
  { slug: 'contact', name: 'Contact' },
]

// The core that comes with every industry package.
export const CORE = [
  { icon: 'scale-balanced', name: 'Real books', copy: 'Every sale, bill and expense posts a balanced journal entry.' },
  { icon: 'chart-column', name: 'Reports', copy: 'Profit and loss, balance sheet and a reports hub for any period.' },
  { icon: 'key', name: 'Access manager', copy: 'Decide who can discount, void, approve or see the numbers.' },
  { icon: 'feather-pointed', name: 'Studio', copy: 'Your logo, stamp and TRN on receipts, invoices and quotations.' },
  { icon: 'list-check', name: 'Tasks & inbox', copy: 'Reminders, requests and approvals in one queue.' },
]

// Work a typing centre counter handles, from the ERP's own service list and examples.
export const TYPING_SERVICES = [
  'Emirates ID renewal', 'Trade licence renewal', 'Residence visa stamping', 'Labour card renewal', 'Family visa', 'Golden visa',
  'Establishment card', 'Health insurance', 'Work permit cancellation', 'Medical test booking', 'Tenancy contract attestation', 'Traffic services',
]
