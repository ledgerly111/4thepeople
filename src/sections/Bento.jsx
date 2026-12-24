import Title from '../ui/Title'
import Reveal from '../ui/Reveal'
import Btn from '../ui/Btn'
import Beam from '../ui/Beam'
import Motes from '../ui/Motes'
import ByteAurora from '../components/byte/ByteAurora'
import Desk, { DESKS } from '../scenes/Desk'

const FEED = [
  ['Discount 15%', 'Asked by the cashier, till 2', 'Waiting', 'warn'],
  ['Load request, Van 5', '18 products from Main warehouse', 'Approved', 'ok'],
  ['Purchase order PO-118', 'Kitchen, AED 2,340', 'Waiting', 'warn'],
  ['Void one item', 'Table 4, wrong dish', 'Approved', 'ok'],
  ['Quotation Rev 2', 'Villa extension, client agreed', 'Approved', 'ok'],
]

export default function Bento() {
  return (
    <section className="wrap">
      <Title lines={['For the person', 'who runs the place']} className="is-center" />
      <div className="bento">
        <Reveal className="bento__solid">
          <Motes count={36} color="48 18 8" />
          <h3>The whole day on one dashboard</h3>
          <p>Sales, stock, cash and what needs a look, from the office or from your phone.</p>
        </Reveal>
        <Reveal className="bento__tilt" delay={90}>
          <div className="lit"><Beam className="beam--tilt" /><div inert aria-hidden="true"><Desk desk={DESKS[1]} /></div></div>
        </Reveal>
        <Reveal className="bento__feed" delay={60}>
          <h3>Approvals reach you, not the other way round</h3>
          <div className="feed" aria-hidden="true">
            <div className="feed__run">
              {[...FEED, ...FEED].map(([t, s, state, tone], i) => (
                <article key={i}><b className={`is-${tone}`}>{state}</b><strong>{t}</strong><small>{s}</small></article>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal className="bento__byte" delay={150}>
          <ByteAurora size={64} state="idle" title="BYTE" />
          <h3>Ask BYTE instead of opening a report</h3>
          <p>It reads your live figures and prepares the next step. You approve it.</p>
          <Btn to="/byte-ai">Meet BYTE</Btn>
        </Reveal>
      </div>
    </section>
  )
}
