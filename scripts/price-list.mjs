// Makes public/4tp-price-list.pdf, the price list customers can download, from the same data the site
// shows. Run `npm run price-list` after changing src/data/prices.js. Needs Chrome; set CHROME to its path.
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createServer } from 'vite'

const SITE = 'https://4thepeople.pages.dev'
const OUT = resolve('public/4tp-price-list.pdf')
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const load = (p) => vite.ssrLoadModule(p)
const [P, { quoteOf, START, perWhat }, C, { PACKAGES }, L, { DIRHAM, DIRHAM_BOX }, B] = await Promise.all(['/src/data/prices.js', '/src/lib/quote.js', '/src/data/company.js', '/src/data/packages.js', '/src/data/plans.js', '/src/ui/dirham.js', '/src/brand/logoPaths.js'].map(load))
await vite.close()

const TONES = { lilac: '#c9baef', orange: '#ffbe5c', mint: '#b2ebb5', sky: '#a5ccff', pink: '#fdb8f3', yellow: '#f7ca58', cyan: '#b5eef5', peach: '#ffc7ae', violet: '#a48df0' }
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
const m = (v) => `<span class="m"><svg viewBox="${DIRHAM_BOX}"><path d="${DIRHAM}"/></svg>${P.digits(v)}</span>`
const say = (s) => esc(s).replace(/AED ([\d,.]*\d)/g, (_, v) => m(Number(v.replace(/,/g, ''))))
const art = (name, w) => `<img data-w="${w}" style="width:${w}px" src="data:image/webp;base64,${readFileSync(`src/art/${name}.webp`).toString('base64')}">`
const logo = (dark) => `<svg class="logo" viewBox="${B.LOGO_VIEWBOX}"><g fill="${dark ? '#17151f' : '#fff'}"><path d="${B.LOGO_FOUR}"/><path fill-rule="evenodd" d="${B.LOGO_TP} ${B.LOGO_P_HOLE}"/></g><path fill="#ff751f" d="${B.LOGO_DOT}"/></svg>`
const list = (items) => `<ul>${items.map((i) => `<li>${say(i)}</li>`).join('')}</ul>`
const vat = (v) => `${m(P.withVat(v))} with VAT`
const day = new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
let no = 0
const page = (title, body) => `<section class="page"><header>${logo(true)}<span>Price list, ${day}</span></header>${title ? `<h2>${title}</h2>` : ''}${body}${foot()}</section>`
const foot = () => `<footer><span>Prices are in UAE dirhams, before 5% VAT unless the line says so.</span><b>${++no}</b></footer>`

const software = L.PLANS.map((p) => {
  const s = P.SOFTWARE[p.slug], first = P.fromPrice(p.slug), kitchen = s.counts?.[1]
  return `<tr><td class="pic" style="--tone:${TONES[p.tone]}">${art(p.slug, 46)}</td><td><b>${p.name}</b><small>${p.for}</small></td><td>${perWhat(p.slug).replace(/^a month,? (.)/, (_, c) => c.toUpperCase())}${kitchen ? `<small>and ${m(kitchen.price)} for each ${kitchen.one}</small>` : s.per ? `<small>with 1 user in each${s.counts[0].then ? `. ${m(s.counts[0].then.price)} from the ${s.counts[0].then.from} ${s.per}` : ''}</small>` : ''}</td><td class="r"><b class="big">${m(first)}</b></td><td class="r soft">${m(P.withVat(first))}</td></tr>`
}).join('')

const EX = [
  ['Grocery with 3 users', { slug: 'retail', users: 3 }],
  ['Restaurant with 1 POS, 1 kitchen screen and 3 users', { slug: 'restaurant', more: 2 }],
  ['Distributor with 3 vans', { slug: 'van-sales', vans: 3, einvoice: 'Ultra' }],
  ['Contractor with 10 users', { slug: 'construction', users: 10, einvoice: 'Plus' }],
  ['New typing centre, 5 users, 5-page website', { slug: 'typing-center-erp', users: 5, site: 'Medium' }],
  ['New mobile shop, 2 users, website, marketing', { slug: 'mobile-shops', users: 2, site: 'Small', marketing: true }],
].map(([who, set]) => ({ who, einvoice: set.einvoice ?? 'Light', ...quoteOf({ ...START, einvoice: 'Light', ...set }) }))

const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>4TP price list</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400..700&family=Outfit:wght@500..700&display=block">
<style>
@page { size: 210mm 297mm; margin: 0 } * { box-sizing: border-box; margin: 0; padding: 0 } html { -webkit-print-color-adjust: exact; print-color-adjust: exact }
body { font: 13px/1.45 Inter, sans-serif; color: #17151f; width: 794px } ul { list-style: none } a { color: inherit }
.page { position: relative; width: 794px; height: 1122px; padding: 40px 48px 58px; overflow: hidden; break-after: page } .page:last-child { break-after: auto }
.page > header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 26px; color: #625d70 } .logo { width: 74px; display: block }
footer { position: absolute; left: 48px; right: 48px; bottom: 24px; display: flex; justify-content: space-between; color: #625d70; font-size: 11px }
h1, h2, h3, .big, .num { font-family: Outfit, sans-serif; font-weight: 600; letter-spacing: -.03em; line-height: 1.05 } h2 { font-size: 34px; margin-bottom: 8px } h2 + p { max-width: 560px; color: #3b3747; margin-bottom: 20px } h3 { font-size: 21px }
.m { white-space: nowrap } .m svg { height: .72em; width: auto; margin-right: .2em; fill: currentColor } .soft, small { color: #625d70 } small { display: block; font-size: 11.5px; line-height: 1.4 } .r { text-align: right } td:first-child, th:first-child { padding-left: 0 } td:last-child, th:last-child { padding-right: 0 }
.top { position: relative; margin: -40px -48px 22px; padding: 40px 48px 0; height: 246px; background: #4f2fa6; color: #fff; border-radius: 0 0 44px 44px } .top h1 { margin-top: 26px; font-size: 62px } .top p { margin-top: 10px; max-width: 320px; font-size: 15px; color: #e6defb } .top img { position: absolute; right: 26px; bottom: -14px } .top .logo { width: 96px }
table { width: 100%; border-collapse: collapse } td, th { padding: 5px 10px; vertical-align: middle; text-align: left; border-bottom: 1px solid #e4e0ee } th { padding: 4px 10px 8px; font-size: 11.5px; font-weight: 600; color: #625d70 } th.r { text-align: right } td:first-child, th:first-child { padding-left: 0 } td:last-child, th:last-child { padding-right: 0 } td b { font-size: 15px } td .big { font-size: 24px } tr:last-child td { border-bottom: 0 }
.pic { width: 68px; padding: 5px 8px 5px 0 } .pic img { display: block; padding: 0; border-radius: 15px; background: var(--tone) }
.row { display: grid; gap: 12px } .c3 { grid-template-columns: repeat(3, 1fr) } .c2 { grid-template-columns: 1fr 1fr }
.card { position: relative; padding: 18px; border-radius: 26px; background: var(--tone, #f4f1fb) } .card > img { position: absolute; right: 8px; top: 8px } .card h3 { max-width: 56% } .num { display: block; font-size: 38px } .num + small, .card .unit { font-size: 12.5px; color: #17151f; font-weight: 550 } .card small { color: #3b3747 }
.card ul { margin-top: 12px; padding-top: 10px; border-top: 1.5px solid #17151f22 } li { position: relative; padding: 3px 0 3px 17px; line-height: 1.4 } li::before { content: ''; position: absolute; left: 1px; top: 8px; width: 7px; height: 3.5px; border: solid #17151f; border-width: 0 0 1.7px 1.7px; transform: rotate(-45deg) }
.extra { margin-top: 18px; padding: 6px 18px; border-radius: 26px; background: #f4f1fb } .extra td { border-color: #ddd6ee; padding: 9px 0 } .snug td { padding: 3.5px 0 } .note { margin-top: 10px; color: #625d70; font-size: 11.5px } .gap { margin-top: 24px }
.inv { display: grid; grid-template-columns: 78px 158px 1fr auto; gap: 20px; align-items: center; margin-top: 12px } .inv h3 { max-width: none } .inv img { position: static; margin: -13px 0 -13px -4px }
.mk { display: grid; grid-template-columns: 0.8fr 1.3fr; gap: 26px; --tone: #fdb8f3 } .mk ul { margin: 0; padding: 0; border: 0 }
.tight { font-size: 12.3px } .tight .card { padding: 14px 16px } .tight li { padding-block: 2px }
.in { padding: 11px 15px 12px; border-radius: 22px; background: var(--tone) } .in b { display: block; margin-bottom: 3px; font: 600 16px Outfit } .in p { font-size: 11.5px; line-height: 1.5 }
.end { display: flex; justify-content: space-between; align-items: center; margin-top: 12px; padding: 16px 24px; border-radius: 28px; background: #4f2fa6; color: #fff } .end h3 { font-size: 24px } .end p { margin-top: 3px; color: #e6defb } .end a { flex: none; padding: 11px 18px; border-radius: 15px; background: #f7ca58; color: #17151f; font-weight: 650; text-decoration: none }
</style>
<section class="page"><div class="top">${logo(false)}<h1>Price list</h1><p>Software, websites and marketing for businesses in the UAE. ${day}.</p>${art('street', 330)}</div>
<table><tr><th colspan="2">Software, one package for each kind of business</th><th>What you pay for</th><th class="r">A month</th><th class="r">With VAT</th></tr>${software}</table>
<table class="extra" style="border-spacing:0;border-collapse:separate"><tr><td><b>Each user more</b><small>The same for every package</small></td><td class="r"><b>${m(P.USER)}</b> a month</td><td style="padding-left:40px"><b>Cloud service</b><small>Hosting, for each company</small></td><td class="r"><b>${m(P.CLOUD)}</b> a year</td></tr></table>
<p class="note"><b style="color:#17151f">Pay for the software by the year and get 2 months free.</b> E-invoicing and marketing stay monthly.</p>
<div class="in" style="--tone:#e4ddfc;margin-top:12px;padding:16px 18px"><b>In every package, at no extra cost</b><p style="font-size:13px">${L.IN_ALL.join(', ')}, real double-entry books, reports, your logo and TRN on receipts and invoices, and one queue for approvals.</p></div>
<div class="end"><div><h3>Work out your own price</h3><p>Choose your users, vans or POS and see the total straight away.</p></div><a href="${SITE}/know-your-prices">Know your prices</a></div>
${foot()}</section>
${page('E-invoicing', `<p>Plans that sit on top of any package. E-invoicing is opening soon. Your e-invoices go out through an accredited service provider.</p>
<div class="row c3">${L.EINVOICE.map((e) => `<div class="card" style="--tone:${TONES[e.tone]}">${art(e.art, 92)}<h3>E-invoice ${e.id}</h3><span class="num" style="margin-top:38px;font-size:${e.big.length > 5 ? 32 : 38}px">${e.big}</span><small>${e.unit}</small>${list(e.points)}<span class="num" style="margin-top:14px;font-size:30px">${m(P.EINVOICE_PRICE[e.id])}</span><small>a month, ${vat(P.EINVOICE_PRICE[e.id])}</small></div>`).join('')}</div>
<div class="card inv" style="--tone:${TONES[L.EINVOICE_INVITE.tone]}">${art(L.EINVOICE_INVITE.art, 78)}<h3>E-invoice ${L.EINVOICE_INVITE.id}</h3><p>${L.EINVOICE_INVITE.line} ${L.EINVOICE_INVITE.except}</p><b>By invitation</b></div>
<p class="note">${L.FAIR_USE} On Light, Plus and Ultra, each e-invoice above the plan is ${m(P.EINVOICE_MORE)}. On Plus, each unlimited branch after the first is ${m(P.BRANCH_MORE)} a month.</p>
<h2 style="font-size:26px;margin-top:16px">On top of any package</h2>
<table class="extra snug" style="border-spacing:0;border-collapse:separate;margin-top:8px">${P.EXTRA_PRICE.map((e) => `<tr><td><b>${e.name}</b><small>${e.copy}</small></td><td class="r"><b>${m(e.price)}</b> a month</td></tr>`).join('')}${L.ASK_EXTRAS.map((e) => `<tr><td><b>${e.name}</b><small>${e.copy}</small></td><td class="r">Ask us</td></tr>`).join('')}<tr><td><b>${L.ENTERPRISE_PLAN.name}</b><small>${L.ENTERPRISE_PLAN.for}, agreed with you</small></td><td class="r">From <b>${m(P.ENTERPRISE)}</b> a month</td></tr></table>`)}
${page('Websites', `<p>You pay once. The domain, hosting and 3 email addresses are in the price for the first year, then ${m(P.SITE_YEAR)} a year.</p>
<div class="row c3">${P.SITES.map((s, i) => `<div class="card" style="--tone:${['#d9e9ff', '#a5ccff', '#c9baef'][i]}"><h3 style="max-width:none">Up to ${s.pages} pages</h3><small style="min-height:50px;margin-top:4px">${s.copy.replace(/^[^,]+, i/, 'I')}</small><span class="num" style="font-size:34px">${m(s.price)}</span><small>once, ${vat(s.price)}</small></div>`).join('')}</div>
<h2 class="gap">Digital marketing</h2><div class="card mk"><div><span class="num">${m(P.MARKETING)}</span><small>a month with any package,<br>${vat(P.MARKETING)}</small><p style="margin-top:12px">Without a package it is ${m(P.MARKETING_ALONE)} a month.</p><p class="note" style="color:#3b3747">${C.MARKETING_ADS}</p></div>${list(C.MARKETING_GETS)}</div>
<h2 class="gap">Startup plans</h2><p style="margin-bottom:12px">Startup and Startup Premium run for at least ${P.STARTUP_MONTHS} months.</p><div class="row c3 tight">${C.BUNDLES.map((b) => `<div class="card" style="--tone:${TONES[b.tone]}"><h3 style="max-width:none">${b.id}</h3><small>${b.line}</small>${list(b.gets)}<p style="margin-top:12px;font-weight:600">${b.id === 'Software' ? 'Your package' : b.set.marketing ? `Your package, the website and ${m(P.MARKETING)} a month` : 'Your package and the website'}</p></div>`).join('')}</div>`)}
${page('What it comes to', `<p>Six examples with the e-invoicing plan inside. The first payment also has the cloud service for the year and the website, where there is one.</p>
<table><tr><th>Business</th><th><nobr>E-invoicing</nobr></th><th class="r">A month</th><th class="r">With VAT</th><th class="r"><nobr>First payment</nobr></th></tr>${EX.map((e) => `<tr><td style="padding-left:0"><b style="font-size:13.5px">${e.who}</b>${e.bundle ? `<small>${e.bundle}</small>` : ''}</td><td>${e.einvoice}</td><td class="r"><b>${m(e.monthly)}</b></td><td class="r soft">${m(P.withVat(e.monthly))}</td><td class="r">${m(e.first)}</td></tr>`).join('')}</table>
<h2 class="gap" style="margin-top:22px">What is inside each package</h2><div class="row c2" style="margin-top:10px;gap:8px">${PACKAGES.map((p) => `<div class="in" style="--tone:${TONES[p.tone]}"><b>${esc(p.name)}</b><p>${esc(p.modules.map((x) => x.name).join(', '))}</p></div>`).join('')}</div>
<p style="margin-top:16px;font-size:14px;font-weight:600">Ask us for a quote at <a href="mailto:hello@4tp.ae">hello@4tp.ae</a>. The quote confirms the final price.</p>`)}
<script>
// Draw each picture at print size, so the file stays small
document.fonts.ready.then(() => Promise.all([...document.images].map((i) => i.decode().then(() => { const c = document.createElement('canvas'), k = 2.4; c.width = i.dataset.w * k; c.height = c.width * i.naturalHeight / i.naturalWidth; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(i, 0, 0, c.width, c.height); i.src = c.toDataURL('image/webp', 0.9); return i.decode() })))).then(() => { document.title = [...document.querySelectorAll('.page')].some((p) => [...p.children].some((c) => c.tagName !== 'FOOTER' && c.getBoundingClientRect().bottom - p.getBoundingClientRect().top > 1078)) ? 'TOO LONG ' + [...document.querySelectorAll('.page')].map((p) => Math.round(Math.max(...[...p.children].filter((c) => c.tagName !== 'FOOTER').map((c) => c.getBoundingClientRect().bottom)) - p.getBoundingClientRect().top)).join('/') : '4TP price list' })
</script></html>`

const dir = mkdtempSync(join(tmpdir(), '4tp-list-'))
const file = join(dir, 'list.html')
writeFileSync(file, html)
const start = Date.now()
spawnSync(process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', `--user-data-dir=${join(dir, 'chrome')}`, '--no-pdf-header-footer', '--virtual-time-budget=9000', `--print-to-pdf=${OUT}`, pathToFileURL(file).href], { timeout: 50000 })
try { rmSync(dir, { recursive: true, force: true }) } catch { /* Chrome can hold it a little longer */ }
if (!existsSync(OUT) || statSync(OUT).mtimeMs < start) { console.error('Chrome did not make the PDF'); process.exit(1) }
const made = readFileSync(OUT).toString('latin1')
console.log(OUT, `${Math.round(made.length / 1024)} KB,`, (made.match(/\/Type\s*\/Page\b/g) ?? []).length, 'pages', made.includes('TOO LONG') ? `A PAGE IS TOO LONG, bottoms (limit 1078): ${made.match(/TOO LONG ([\d/]+)/)?.[1]}` : '')
