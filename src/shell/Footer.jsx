import { Link } from 'react-router-dom'
import { ADDONS, PACKAGES } from '../data/packages'
import Logo from '../brand/Logo'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot__in">
        <div className="foot__brand">
          <Logo />
          <p>4 The People. Business software made in Dubai.</p>
          <p><a href="mailto:hello@4tp.ae">hello@4tp.ae</a></p>
          <p lang="ar" dir="rtl">دبي، الإمارات العربية المتحدة</p>
        </div>
        <nav aria-label="Packages"><strong>Packages</strong>{PACKAGES.map((p) => <Link key={p.slug} to={`/${p.slug}`}>{p.name}</Link>)}</nav>
        <nav aria-label="Add-ons"><strong>Add-ons</strong>{ADDONS.filter((a) => a.page).map((p) => <Link key={p.slug} to={`/${p.slug}`}>{p.name}</Link>)}</nav>
      </div>
      <p className="foot__legal">© {new Date().getFullYear()} 4 The People</p>
    </footer>
  )
}
