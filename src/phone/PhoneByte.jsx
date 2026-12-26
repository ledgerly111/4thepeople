import { useEffect, useRef, useState } from 'react'
import { PAGES } from '../data/packages'
import ByteWorking from '../byte/ByteWorking'
import ByteAurora from '../components/byte/ByteAurora'
import Art from '../ui/Art'
import Icon from '../ui/Icon'
import Btn from '../ui/Btn'
import Story from '../ui/Story'
import { Words } from '../ui/Money'
import { usePlan } from '../lib/plan'
import { reducedMotion } from '../lib/hooks'
import { TALK } from './examples'

const BYTE = PAGES.find((p) => p.slug === 'byte-ai')

// A chat you can try: tap a question, BYTE thinks for a moment and answers. The answers are examples.
export default function PhoneByte() {
  const [log, setLog] = useState([0])
  const [busy, setBusy] = useState(false)
  const end = useRef(null)
  const timer = useRef(0)
  const { add } = usePlan()
  useEffect(() => () => clearTimeout(timer.current), [])

  const ask = (i) => {
    if (busy) return
    setLog((l) => [...l.filter((x) => x !== i), i])
    setBusy(true)
    timer.current = setTimeout(() => setBusy(false), reducedMotion() ? 0 : 1900)
    requestAnimationFrame(() => end.current?.scrollIntoView({ block: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' }))
  }
  return (
    <div className="ph pb">
      <header className="pb__top">
        <Art name="byte-ai" icon="byte" eager />
        <h1>Ask BYTE</h1>
        <p>It reads your live figures and answers in English or Arabic. Nothing changes until you say yes.</p>
      </header>
      <div className="pb__log" aria-live="polite">
        {log.map((i, n) => {
          const t = TALK[i]
          const wait = busy && n === log.length - 1
          return (
            <div key={i} className="pb__turn">
              <p className="pb__me">{t.ask}</p>
              {wait ? <ByteWorking scanning icon="chart-column" line="Reading your figures" /> : (
                <><p className="bw"><ByteAurora size={40} state={n === log.length - 1 ? 'done' : 'static'} title="" /><strong>BYTE</strong></p>
                <div className="pb__byte"><p><Words>{t.reply}</Words></p><dl>{t.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div></>
              )}
            </div>
          )
        })}
        <span ref={end} className="pb__end" />
      </div>
      <div className="pb__ask" role="group" aria-label="Try a question">
        {TALK.map((t, i) => i === log.at(-1) ? null : <button key={t.ask} type="button" disabled={busy} onClick={() => ask(i)}>{t.ask}<Icon name="arrow-right" size={12} /></button>)}
      </div>
      <p className="ph__fine">These answers are examples.</p>
      <section className="pb__film is-lilac">
        <h2>From question to order</h2>
        <Story slug="byte-ai" name="BYTE AI" shape="square" />
      </section>
      <section className="ph__core">
        <h2>What it can read</h2>
        <ul className="rows">{BYTE.modules.map((m) => <li key={m.name}><span className="rows__dot is-lilac"><Icon name="check" size={13} /></span><span><strong>{m.name}</strong><small>{m.copy}</small></span></li>)}</ul>
        <Btn to="/contact" className="btn--wide" onClick={() => add('byte-ai')}>Ask for BYTE AI</Btn>
      </section>
    </div>
  )
}
