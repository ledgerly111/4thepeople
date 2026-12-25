import ByteAurora from '../components/byte/ByteAurora'
import Icon from '../ui/Icon'
import { useInView, useIsPhone, useSettled } from '../lib/hooks'
import { useByteChat } from './host'

const TRY = ['I am opening a cafeteria. What do I need?', 'How much for 3 vans?', 'When must I start e-invoicing?']

// A way into the chat from the home page: looks like the chat's own box, with questions to tap.
export default function AskByte() {
  const { openByte } = useByteChat()
  const phone = useIsPhone()
  // On a phone it smiles once, when the page stops at it. On a desktop it moves while it is on screen.
  const [settled, on] = useSettled({ threshold: 0.4 })
  const [seen, inView] = useInView()
  return (
    <section ref={phone ? settled : seen} className="asky">
      <ByteAurora size={120} state={phone ? (on ? 'done' : 'static') : inView ? 'idle' : 'static'} title="" className="asky__orb" />
      <div>
        <h2>Not sure what you need? Ask Byte.</h2>
        <p>Say what you run, in English or Arabic. Byte finds the package and works out the price.</p>
        <button type="button" className="asky__box" onClick={() => openByte()}><span>Ask about your business</span><i><Icon name="arrow-right" size={15} /></i></button>
        <ul>{TRY.map((t) => <li key={t}><button type="button" onClick={() => openByte(t)}>{t}</button></li>)}</ul>
      </div>
    </section>
  )
}
