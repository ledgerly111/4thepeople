import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PAGES } from './data/packages'
import { PlanProvider } from './lib/plan'
import { reducedMotion, useIsPhone } from './lib/hooks'
import Sidebar from './shell/Sidebar'
import Header from './shell/Header'
import Dock from './shell/Dock'
import Footer from './shell/Footer'
import DesktopHome from './pages/DesktopHome'
import MobileHome from './pages/MobileHome'
import PackagePage from './pages/PackagePage'

// A new page starts at the top; a #section link scrolls to its section, also from another page.
function ScrollKeeper() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return undefined
    }
    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' })
    }, 60)
    return () => clearTimeout(timer)
  }, [pathname, hash, key])
  useEffect(() => {
    const page = PAGES.find((p) => `/${p.slug}` === pathname)
    document.title = page ? `${page.name} · 4TP` : '4TP · Business software packages, UAE'
  }, [pathname])
  return null
}

function Site() {
  const [menu, setMenu] = useState(false)
  const phone = useIsPhone()
  const home = phone ? <MobileHome /> : <DesktopHome />
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <ScrollKeeper />
      <Sidebar open={menu} setOpen={setMenu} />
      <Header />
      <div className="page" inert={menu}>
        <main id="main">
          <Routes>
            <Route path="/" element={home} />
            {PAGES.map((pkg) => <Route key={pkg.slug} path={`/${pkg.slug}`} element={<PackagePage key={pkg.slug} pkg={pkg} />} />)}
            <Route path="*" element={home} />
          </Routes>
        </main>
        <Footer />
      </div>
      {phone ? <Dock /> : null}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <PlanProvider><Site /></PlanProvider>
    </BrowserRouter>
  )
}
