import { useEffect, useState } from 'react'
import Art from './Art'
import Icon from './Icon'
import Money from './Money'
import { reducedMotion, useInView } from '../lib/hooks'

// A customer's website, as we would make it. It turns itself from English to Arabic and back, and a
// visitor can press the switch.
const SITE = {
  en: { dir: 'ltr', name: 'Karak Corner', nav: ['Menu', 'Find us'], head: 'Karak and burgers until 2 am', go: 'Order on WhatsApp', items: ['Karak', 'Burger', 'Combo'] },
  ar: { dir: 'rtl', name: 'ركن الكرك', nav: ['القائمة', 'موقعنا'], head: 'كرك وبرغر حتى الثانية صباحاً', go: 'اطلب عبر واتساب', items: ['كرك', 'برغر', 'وجبة'] },
}
const COST = [2, 14, 16]

export default function SiteDemo() {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const [lang, setLang] = useState('en')
  const [held, setHeld] = useState(false)
  useEffect(() => {
    if (!inView || held || reducedMotion()) return undefined
    const timer = setInterval(() => setLang((l) => (l === 'en' ? 'ar' : 'en')), 3800)
    return () => clearInterval(timer)
  }, [inView, held])
  const s = SITE[lang]
  return (
    <div ref={ref} className="site" role="group" aria-label="Example of a website">
      <div className="site__bar"><i /><i /><i /><span>karakcorner.ae</span>
        <div className="site__lang" role="group" aria-label="Language of the example">
          <i aria-hidden="true" style={{ '--at': lang === 'en' ? 0 : 1 }} />
          <button type="button" aria-pressed={lang === 'en'} onClick={() => { setHeld(true); setLang('en') }}>EN</button>
          <button type="button" lang="ar" aria-pressed={lang === 'ar'} aria-label="Arabic" onClick={() => { setHeld(true); setLang('ar') }}>ع</button>
        </div>
      </div>
      <div key={lang} className="site__page" dir={s.dir} lang={lang}>
        <div className="site__nav"><strong>{s.name}</strong>{s.nav.map((n) => <span key={n}>{n}</span>)}</div>
        <div className="site__hero"><div><p>{s.head}</p><span className="site__go"><Icon name="phone" size={11} />{s.go}</span></div><Art name="restaurant" icon="utensils" /></div>
        <ul>{s.items.map((n, i) => <li key={n} style={{ '--i': i }}><span>{n}</span><b dir="ltr"><Money v={COST[i]} /></b></li>)}</ul>
      </div>
    </div>
  )
}
