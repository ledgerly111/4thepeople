import { useId } from 'react'
import Icon from '../ui/Icon'
import Num from '../ui/Num'
import Logo from '../brand/Logo'

// The app's dashboard for each kind of business. Figures are examples.
export const DESKS = [
  { slug: 'restaurant', tab: 'Restaurant', kpis: [['Sales today', 8420, 12], ['Open orders', 14, 5], ['Kitchen wait', 9, -18, 'min']], split: [['Dine in', 46], ['Takeaway', 22], ['Delivery', 32]], list: [['Tables in service', 11], ['Ready for pickup', 3], ['Low ingredients', 4]], chart: 'Sales by hour', a: [12, 18, 30, 62, 58, 34, 28, 46, 84, 78, 40], b: [8, 14, 24, 40, 48, 30, 20, 36, 58, 62, 34], hot: 'Dinner rush, 2,140', card: ['Cash drawer', 'Shift closes at 23:30. Count the notes, check the difference.', 'Counted', 'Expected'] },
  { slug: 'retail', tab: 'Retail', kpis: [['Sales today', 12650, 8], ['Receipts', 214, 6], ['Low stock', 7, -22]], split: [['Cash', 38], ['Card', 49], ['Credit', 13]], list: [['Held sales', 2], ['Returns', 3], ['Orders to receive', 5]], chart: 'Sales this week', a: [40, 46, 42, 55, 72, 90, 76, 60, 64, 70, 82], b: [34, 38, 40, 44, 58, 70, 66, 52, 50, 60, 66], hot: 'Friday, 3,980', card: ['End of day', 'Till, card machine and credit, side by side before you lock up.', 'Till', 'Card'] },
  { slug: 'van-sales', tab: 'Van sales', kpis: [['Vans on route', 6, 0], ['Collected', 9310, 15], ['Stops done', 47, 9]], split: [['Cash', 57], ['Credit', 31], ['Returns', 12]], list: [['Load requests', 4], ['Unload to confirm', 2], ['Over credit limit', 1]], chart: 'Collections by van', a: [20, 34, 52, 48, 66, 60, 74, 82, 70, 58, 64], b: [14, 26, 38, 44, 46, 52, 54, 60, 58, 50, 48], hot: 'Van 3, 2,145', card: ['Van stock', 'What is left on each van, before anyone calls to ask.', 'Van 3', 'Van 5'] },
  { slug: 'construction', tab: 'Construction', kpis: [['Live projects', 9, 0], ['Billed, thousands', 684, 11], ['Late milestones', 2, -30]], split: [['Advance', 18], ['Progress', 64], ['Retention', 18]], list: [['Quotations out', 7], ['Cheques due', 3], ['Site deliveries', 5]], chart: 'Billed and collected', a: [22, 28, 44, 40, 58, 70, 64, 76, 88, 80, 92], b: [16, 20, 30, 36, 42, 54, 56, 58, 70, 74, 78], hot: 'Stage 3, 168,000', card: ['Retention', 'Held by the client until handover. 4TP keeps the date.', 'Held', 'Released'] },
  { slug: 'typing-center-erp', tab: 'Typing centre', kpis: [['Orders today', 63, 14], ['Service fees', 4185, 9], ['Waiting papers', 8, -12]], split: [['Walk-in', 55], ['Company', 45]], list: [['Ready for pickup', 12], ['Renewals due', 9], ['Payments due', 5]], chart: 'Fees and government fees', a: [30, 48, 66, 58, 40, 36, 54, 72, 80, 62, 44], b: [22, 30, 48, 46, 30, 28, 38, 52, 60, 48, 30], hot: '11:00, 19 orders', card: ['Fee wallets', 'Government fees leave the right card for each portal.', 'Amer', 'Tasheel'] },
  { slug: 'books', tab: 'Books', kpis: [['Cash and bank', 86240, 6], ['To collect', 21900, -8], ['To pay', 13480, -4]], split: [['Matched', 91], ['Open', 9]], list: [['Bank lines open', 6], ['Cheques this week', 4], ['Drafts', 2]], chart: 'Money in and out', a: [44, 40, 56, 62, 54, 70, 66, 78, 74, 86, 90], b: [36, 38, 42, 50, 52, 48, 58, 60, 64, 62, 68], hot: 'August, 41,200', card: ['VAT', 'Collected less paid, ready when the return is due.', 'Output', 'Input'] },
]

const X = 560
const Y = 190
const toPath = (vals) => {
  const pts = vals.map((v, i) => [(i / (vals.length - 1)) * X, Y - 14 - (v / 100) * (Y - 34)])
  return pts.reduce((d, [x, y], i) => {
    if (!i) return `M${x} ${y}`
    const [px, py] = pts[i - 1]
    const mid = (px + x) / 2
    return `${d} C${mid} ${py} ${mid} ${y} ${x} ${y}`
  }, '')
}

function Chart({ desk }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const peak = desk.a.indexOf(Math.max(...desk.a))
  const px = peak / (desk.a.length - 1)
  const py = (Y - 14 - (desk.a[peak] / 100) * (Y - 34)) / Y
  return (
    <div className="desk__plot">
      <svg viewBox={`0 0 ${X} ${Y}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#d97757" stopOpacity=".34" /><stop offset="1" stopColor="#d97757" stopOpacity="0" /></linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={X} y1={Y * g} y2={Y * g} className="desk__grid" />)}
        <path key={`f${desk.slug}`} className="desk__fill" d={`${toPath(desk.a)} L${X} ${Y} L0 ${Y}Z`} fill={`url(#${id})`} />
        <path key={`b${desk.slug}`} className="desk__line is-b" d={toPath(desk.b)} pathLength="1" />
        <path key={`a${desk.slug}`} className="desk__line is-a" d={toPath(desk.a)} pathLength="1" />
      </svg>
      <span key={desk.slug} className={`desk__hot ${px > 0.7 ? 'is-left' : ''}`} style={{ left: `${px * 100}%`, top: `${py * 100}%` }}><i /><b>{desk.hot}</b></span>
    </div>
  )
}

// `onPick` makes the tabs real buttons; without it the dashboard is a picture.
export default function Desk({ desk, onPick, compact = false }) {
  return (
    <div className={`desk ${compact ? 'is-compact' : ''}`}>
      <div className="desk__top">
        <Logo className="desk__logo" />
        {onPick ? (
          <div className="desk__tabs" role="group" aria-label="Show the dashboard for">
            {DESKS.map((d) => (
              <button key={d.slug} type="button" aria-pressed={d.slug === desk.slug} onClick={() => onPick(d.slug)}>{d.tab}</button>
            ))}
          </div>
        ) : null}
        <span className="desk__round"><Icon name="magnifying-glass" size={12} /></span>
        <span className="desk__round"><Icon name="bell" size={12} /></span>
        <span className="desk__me">4T</span>
      </div>
      <div className="desk__head">
        <div>
          <p className="desk__hi">Good morning, <span>{desk.tab}</span></p>
          <div className="desk__split">
            {desk.split.map(([k, v], i) => <span key={i} style={{ flexGrow: v }} className={`is-${i}`}><small>{k}</small><b>{v}%</b></span>)}
          </div>
        </div>
        <div className="desk__kpis">
          {desk.kpis.map(([k, v, up, unit], i) => (
            <p key={i}>
              <b><Num value={v} />{unit ? <u> {unit}</u> : null}</b>
              <small>{k}{up ? <em className={up > 0 ? 'is-up' : 'is-down'}>{up > 0 ? '+' : '−'}{Math.abs(up)}%</em> : null}</small>
            </p>
          ))}
        </div>
      </div>
      <div className="desk__grid3">
        <section className="desk__list">
          <h4>Needs a look</h4>
          {desk.list.map(([k, v], i) => <p key={i}><i className={`is-${i}`} />{k}<b>{v}</b></p>)}
        </section>
        <section className="desk__chart"><h4>{desk.chart}</h4><Chart desk={desk} /></section>
        <section className="desk__card">
          <h4>{desk.card[0]}</h4>
          <p>{desk.card[1]}</p>
          <span className="is-x">{desk.card[2]}<i><Icon name="check" size={9} /></i></span>
          <span className="is-y">{desk.card[3]}<i><Icon name="arrow-right" size={9} /></i></span>
        </section>
      </div>
    </div>
  )
}
