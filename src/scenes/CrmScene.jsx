import { useSteps } from '../lib/hooks'
import Icon from '../ui/Icon'
import Win from './Win'

const TIMES = [1500, 1500, 1500, 2600]
const COLS = ['New', 'Contacted', 'Qualified', 'Won']
const REST = [['Office fit-out'], ['Cafeteria POS', 'Van fleet'], ['Villa extension'], ['Phone shop']]

export default function CrmScene({ play }) {
  const step = useSteps(TIMES, play)
  return (
    <Win icon="address-book" title="Leads" note={['Enquiry on WhatsApp', 'Called, follow up Tuesday', 'Ready to quote', 'Customer created'][step]} tone={step === 3 ? 'is-ok' : 'is-info'}>
      <div className="crm">
        {COLS.map((c, i) => (
          <section key={c}>
            <header>{c}<b>{REST[i].length + (step === i ? 1 : 0)}</b></header>
            <div className={`crm__slot ${step === i ? 'is-open' : ''}`} />
            {REST[i].map((t) => <p key={t}>{t}<small>Follow up set</small></p>)}
          </section>
        ))}
        <article className="crm__lead" style={{ '--col': step }}>
          <strong>Warehouse racking</strong>
          <small>AED 86,000</small>
          <span><Icon name="clock" size={10} />{['Today', 'Tuesday', 'Tomorrow', 'Quotation sent'][step]}</span>
        </article>
      </div>
    </Win>
  )
}
