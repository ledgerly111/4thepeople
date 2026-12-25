import { Link } from 'react-router-dom'
import { ADDONS, PACKAGES } from '../data/packages'
import Logo from '../brand/Logo'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot__in">
        <div className="foot__brand">
          <Logo />
          <p>4 The People. Business software, websites and digital marketing from Dubai.</p>
          <p><a href="mailto:hello@4tp.ae">hello@4tp.ae</a></p>
          <p lang="ar" dir="rtl">دبي، الإمارات العربية المتحدة</p>
        </div>
        <nav aria-label="Business software"><strong>Business software</strong>{PACKAGES.map((p) => <Link key={p.slug} to={p.to}>{p.name}</Link>)}</nav>
        <nav aria-label="More from 4TP"><strong>More from 4TP</strong><Link to="/products#websites">Websites</Link><Link to="/products#marketing">Digital marketing</Link>{ADDONS.filter((a) => a.to).map((p) => <Link key={p.slug} to={p.to}>{p.name}</Link>)}</nav>
        <nav aria-label="Company and prices"><strong>Company and prices</strong><Link to="/#about">About us</Link><Link to="/know-your-prices">Know your prices</Link><Link to="/pricing">Pricing</Link><Link to="/products">All products</Link><Link to="/features">All the features</Link><Link to="/contact">Contact</Link></nav>
      </div>
      <p className="foot__legal">© {new Date().getFullYear()} 4 The People</p>
    </footer>
  )
}
