import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { PAGES, SCREENS } from './data/packages'
import { PlanProvider } from './lib/plan'
import { reducedMotion, useIsPhone } from './lib/hooks'
import Sidebar from './shell/Sidebar'
import Header from './shell/Header'
import Footer from './shell/Footer'
import Tabs from './phone/Tabs'
import Features from './sections/Features'
import Contact from './sections/Contact'
import EinvoicePage from './pages/EinvoicePage'
import { ByteProvider } from './byte/host'

// The phone and the desktop have different home, products, pricing, package and BYTE pages. Each visitor
// loads one set.
const from = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })))
const phoneSet = () => import('./phone')
const deskSet = () => import('./pages')
const Phone = { Home: from(phoneSet, 'Home'), Products: from(phoneSet, 'Products'), Pricing: from(phoneSet, 'Pricing'), Byte: from(phoneSet, 'Byte'), Package: from(phoneSet, 'Package') }
const Desk = { Home: from(deskSet, 'Home'), Products: from(deskSet, 'Products'), Pricing: from(deskSet, 'Pricing'), Package: from(deskSet, 'Package') }
const KnowPrices = lazy(() => import('./pages/KnowPrices'))

// A new page starts at the top; a #section link scrolls to its section, also from another page.
function ScrollKeeper() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return undefined
    }
    let tries = 0
    const timer = setInterval(() => {
      const node = document.getElementById(hash.slice(1))
      if (node || ++tries > 40) clearInterval(timer)
      node?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' })
    }, 60)
    return () => clearInterval(timer)
  }, [pathname, hash, key])
  useEffect(() => {
    const page = [...PAGES, ...SCREENS].find((p) => `/${p.slug}` === pathname)
    document.title = page ? `${page.name} · 4TP` : '4TP · Software, websites and marketing in Dubai'
  }, [pathname])
  return null
}

function Site() {
  const [menu, setMenu] = useState(false)
  const phone = useIsPhone()
  const { pathname } = useLocation()
  const { Home, Products, Pricing, Package } = phone ? Phone : Desk
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <ScrollKeeper />
      <Sidebar open={menu} setOpen={setMenu} />
      <Header />
      <div className="page" inert={menu}>
        <main id="main" key={pathname} className="screen">
          <Suspense fallback={<div className="waiting" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/plans" element={<Navigate to="/pricing" replace />} />
              <Route path="/know-your-prices" element={<KnowPrices />} />
              <Route path="/e-invoicing" element={<EinvoicePage />} />
              <Route path="/features" element={<div className="alone"><Features as="h1" /></div>} />
              <Route path="/contact" element={<div className="alone"><Contact as="h1" /></div>} />
              {PAGES.map((pkg) => <Route key={pkg.slug} path={`/${pkg.slug}`} element={phone && pkg.slug === 'byte-ai' ? <Phone.Byte /> : <Package pkg={pkg} />} />)}
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
      {phone ? <Tabs /> : null}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <PlanProvider><ByteProvider><Site /></ByteProvider></PlanProvider>
    </BrowserRouter>
  )
}
