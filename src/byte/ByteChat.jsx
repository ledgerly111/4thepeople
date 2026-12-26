import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ByteAurora from '../components/byte/ByteAurora'
import Icon from '../ui/Icon'
import { reducedMotion, useIsPhone } from '../lib/hooks'
import ByteWorking from './ByteWorking'
import QuoteCard from './QuoteCard'
import Rich from './Rich'
import { LONGEST, useByte, whyOf } from './useByte'

const STARTERS = [
  { icon: 'store', tone: 'mint', text: 'Which package fits my business?' },
  { icon: 'dirham', tone: 'yellow', text: 'How much for a shop with 3 people?' },
  { icon: 'globe', tone: 'sky', text: 'I need software and a website' },
  { icon: 'language', tone: 'pink', text: 'كم سعر برنامج المطعم؟' },
]
const ARABIC = /[\u0600-\u06ff]/

// What to ask next, from what is not in the price yet.
function nextOf({ text, quotes }) {
  const ar = ARABIC.test(text)
  const q = quotes.at(-1)
  if (!q) return ar ? ['كم السعر؟', 'ماذا يشمل؟'] : ['What would I pay?', 'What is included?']
  return [
    q.slug !== 'none' && q.einvoice === 'None' ? [ 'Add e-invoicing', 'أضف الفوترة الإلكترونية'] : null,
    !q.site ? ['Add a website', 'أضف موقعا إلكترونيا'] : null,
    !q.marketing ? ['Add marketing', 'أضف التسويق الرقمي'] : null,
    ['What do I pay first?', 'كم الدفعة الأولى؟'],
  ].filter(Boolean).slice(0, 3).map((t) => t[ar ? 1 : 0])
}

const DOING = {
  price_quote: () => 'Adding up your price',
  product_details: (l) => `Reading about ${l ?? 'the product'}`,
  search_features: () => 'Searching the features',
  queue: () => 'Waiting for my turn',
}
const ICON = { price_quote: 'calculator', product_details: 'store', search_features: 'magnifying-glass', queue: 'clock' }
const DONE = {
  price_quote: (l) => `Added up the price of ${l ?? 'your choice'}`,
  product_details: (l) => `Read about ${l ?? 'the product'}`,
  search_features: () => 'Searched every feature',
}

// Seconds since Byte began, while it works.
function useSeconds(on, from) {
  const [s, set] = useState(0)
  useEffect(() => {
    if (!on) return undefined
    const timer = setInterval(() => set(Math.floor((Date.now() - from) / 1000)), 500)
    return () => clearInterval(timer)
  }, [on, from])
  return s
}

// Shows the words at an even pace, however unevenly they arrive.
function useFlow(text, live) {
  const [n, setN] = useState(live ? 0 : text.length)
  const target = useRef(text.length)
  useEffect(() => { target.current = text.length }, [text])
  const behind = n < text.length
  useEffect(() => {
    if (!live && !behind) return undefined
    if (reducedMotion()) { const f = requestAnimationFrame(() => setN(target.current)); return () => cancelAnimationFrame(f) }
    let last = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const dt = Math.min(64, now - last)
      last = now
      setN((at) => (at >= target.current ? Math.min(at, target.current) : Math.min(target.current, at + Math.max(1, Math.round(((target.current - at) / 260 + 0.045) * dt)))))
      frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [live, behind])
  const shown = text.slice(0, n)
  // A link that is only half here waits until it is whole.
  return { shown: n < text.length || live ? shown.replace(/\[[^\]]*(\]\([^)]*)?$/, '') : shown, flowing: behind }
}

// While Byte works: its orb, "Thinking" and one line for what it is doing right now, as in the app.
function Working({ m }) {
  const s = useSeconds(m.live, m.began)
  const last = m.steps.at(-1)
  const looking = DOING[last?.kind]
  const line = looking?.(last.label) ?? (m.steps.some((x) => DONE[x.kind]) ? 'Putting your answer together' : s > 15 ? 'This one takes a little longer' : 'Reading your question')
  return <ByteWorking scanning={Boolean(DONE[last?.kind])} icon={ICON[last?.kind]} line={line} seconds={s} className="bt__think" />
}

function ByteTurn({ m, last, busy, onAsk, onAgain, onLeave }) {
  const { shown, flowing } = useFlow(m.text, m.live)
  const [more, setMore] = useState(false)
  const looked = m.steps.filter((x) => DONE[x.kind])
  const writing = m.live || flowing
  return (
    <article className={`bt ${writing ? 'is-live' : ''}`}>
      {m.live && !m.text ? <Working m={m} /> : (
        <p className="bw"><ByteAurora size={40} state={!last || m.failed ? 'static' : writing ? 'typing' : 'done'} title="" /><strong>Byte</strong></p>
      )}
      <div className="bt__in">
        {!m.live && !m.failed && looked.length ? (
          <div className={`bt__how ${more ? 'is-open' : ''}`}>
            <button type="button" aria-expanded={more} onClick={() => setMore(!more)}>Thought for {Math.max(1, Math.round(m.took / 1000))}s · {looked.length} {looked.length === 1 ? 'look-up' : 'look-ups'}<Icon name="chevron-down" size={9} /></button>
            {more ? <ol>{looked.map((x, i) => <li key={i}><i><Icon name={ICON[x.kind]} size={10} /></i>{DONE[x.kind](x.label)}<Icon name="check" size={10} className="is-ok" /></li>)}</ol> : null}
          </div>
        ) : null}
        {m.text ? <div className="bt__say"><Rich text={shown} onLink={onLeave} /></div> : null}
        {!writing || !m.text ? null : <span className="sr">Byte is writing</span>}
        {m.quotes.length && !writing && !m.failed ? m.quotes.map((q) => <QuoteCard key={JSON.stringify(q)} q={q} onLeave={onLeave} />) : null}
        {m.failed ? (
          <div className="bt__fail">
            <p>{whyOf(m.failed)}</p>
            <div>
              {last && !['day', 'site'].includes(m.failed) ? <button type="button" onClick={onAgain}>Try again</button> : null}
              <Link to="/know-your-prices" onClick={onLeave}>See the prices</Link>
              <Link to="/contact" onClick={onLeave}>Ask the team</Link>
            </div>
          </div>
        ) : null}
        {last && !busy && !writing && !m.failed ? <div className="bt__next">{nextOf(m).map((t) => <button key={t} type="button" dir="auto" onClick={() => onAsk(t)}>{t}</button>)}</div> : null}
      </div>
    </article>
  )
}

// The line under Byte's name changes every few seconds while the chat waits for its first question.
const HELLO = ['I know every 4TP product and price. Tell me what you run.', 'Ask me in English or Arabic.', 'Tell me your team size and I will add up the price.', 'Not sure about e-invoicing? Ask me.']
function Greeting({ on }) {
  const [at, setAt] = useState(0)
  useEffect(() => {
    if (!on || reducedMotion()) return undefined
    const timer = setInterval(() => setAt((n) => (n + 1) % HELLO.length), 5200)
    return () => clearInterval(timer)
  }, [on])
  return <p><span key={at} className="byte__hello">{HELLO[at]}</span></p>
}

// The chat: a card in the corner on a desktop, the whole screen on a phone.
export default function ByteChat({ open, side, onClose, first }) {
  const phone = useIsPhone()
  const { log, busy, ask, again, halt, clear } = useByte()
  const [draft, setDraft] = useState('')
  const [away, setAway] = useState(false) // the reader has scrolled up
  const box = useRef(null)
  const list = useRef(null)
  const field = useRef(null)
  const stuck = useRef(true)
  const was = useRef(0)
  const asked = useRef(0)

  // A modal dialog on a phone (the phone's back button closes it), a plain one beside the page on a desktop.
  useEffect(() => {
    const d = box.current
    if (!open) {
      if (!d.open) return undefined
      d.classList.add('is-leaving')
      const timer = setTimeout(() => { d.classList.remove('is-leaving'); d.close() }, reducedMotion() ? 0 : 260)
      return () => { clearTimeout(timer); d.classList.remove('is-leaving') }
    }
    if (d.open) d.close()
    if (phone) d.showModal()
    else d.show()
    if (phone) d.focus({ preventScroll: true })
    else field.current.focus({ preventScroll: true })
    list.current.scrollTop = list.current.scrollHeight
    if (!phone) return undefined
    // The keyboard makes the visible part of the screen smaller. The chat follows it.
    const root = document.documentElement
    const view = window.visualViewport
    const fit = () => { d.style.setProperty('--vh', `${view.height}px`); d.style.setProperty('--vy', `${view.offsetTop}px`) }
    fit()
    root.classList.add('byte-open')
    view.addEventListener('resize', fit)
    view.addEventListener('scroll', fit)
    return () => { root.classList.remove('byte-open'); view.removeEventListener('resize', fit); view.removeEventListener('scroll', fit) }
  }, [open, phone])

  const toEnd = useCallback((smooth) => { stuck.current = true; setAway(false); list.current.scrollTo({ top: list.current.scrollHeight, behavior: smooth && !reducedMotion() ? 'smooth' : 'auto' }) }, [])
  const send = useCallback((text) => { if (ask(text)) { stuck.current = true; setAway(false) } }, [ask])
  // A question tapped on a page.
  useEffect(() => {
    if (!open || !first || asked.current === first.at) return
    asked.current = first.at
    send(first.text)
  }, [open, first, send])
  // New words keep the end in view, but never push the start of the answer out of it. Once the reader
  // scrolls up, the chat stays where they are.
  useEffect(() => {
    const node = list.current
    const grow = new ResizeObserver(() => {
      if (stuck.current) {
        const turn = [...node.querySelectorAll('.bt')].at(-1)
        const top = turn ? turn.getBoundingClientRect().top - node.getBoundingClientRect().top + node.scrollTop - 6 : Infinity
        node.scrollTop = Math.min(node.scrollHeight - node.clientHeight, top)
      }
      was.current = node.scrollTop
      setAway(node.scrollHeight - node.scrollTop - node.clientHeight > 60)
    })
    grow.observe(node.firstElementChild)
    grow.observe(node)
    return () => grow.disconnect()
  }, [])
  const onScroll = () => {
    const n = list.current
    const left = n.scrollHeight - n.scrollTop - n.clientHeight
    if (left < 40) stuck.current = true
    else if (n.scrollTop < was.current - 4) stuck.current = false
    was.current = n.scrollTop
    setAway(left > 60)
  }
  useLayoutEffect(() => {
    field.current.style.height = '0'
    field.current.style.height = `${Math.min(field.current.scrollHeight, 128)}px`
  }, [draft, open])

  const submit = (event) => {
    event?.preventDefault()
    if (busy || !draft.trim()) return
    send(draft)
    setDraft('')
  }
  const onKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) submit(event)
  }
  const onLeave = (always) => { if (phone || always === true) onClose() }

  // Pull the top of the chat down to put it away.
  const pull = useRef(null)
  const onPointerDown = (e) => { if (phone && !e.target.closest('button')) { pull.current = { y: e.clientY, d: 0 }; e.currentTarget.setPointerCapture(e.pointerId) } }
  const onPointerMove = (e) => { if (!pull.current) return; pull.current.d = Math.max(0, e.clientY - pull.current.y); box.current.style.translate = `0 ${pull.current.d}px` }
  const onPointerUp = () => {
    if (!pull.current) return
    const far = pull.current.d > 110
    pull.current = null
    if (far) onClose()
    else box.current.style.translate = ''
  }
  useEffect(() => { if (open) box.current.style.translate = '' }, [open])

  const end = log.at(-1)
  const said = !busy && end?.who === 'byte' ? end.failed ? whyOf(end.failed) : end.text.replace(/\*\*|\[|\]\([^)]*\)/g, '') : ''
  return (
    <dialog ref={box} className={`byte ${side}`} aria-label="Byte, the 4TP assistant" tabIndex={-1} onCancel={(e) => { e.preventDefault(); onClose() }} onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); onClose() } }}>
      <header className="byte__top" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
        <i className="byte__grab" aria-hidden="true" />
        {log.length ? <ByteAurora size={38} state={busy ? 'thinking' : 'static'} title="" /> : null}
        <h2>{log.length ? 'Byte' : ''}</h2>
        {log.length ? <button type="button" className="byte__new" onClick={() => { clear(); setDraft('') }}><Icon name="plus" size={12} />New chat</button> : null}
        <button type="button" className="byte__x" aria-label="Close the chat" onClick={onClose}><Icon name={phone ? 'chevron-down' : 'xmark'} size={16} /></button>
      </header>

      <div ref={list} className="byte__log" onScroll={onScroll}>
        <div>
          {log.length ? log.map((m) => (m.who === 'me'
            ? <p key={m.id} className="bt__me" dir="auto">{m.text}</p>
            : <ByteTurn key={m.id} m={m} last={m === end} busy={busy} onAsk={send} onAgain={again} onLeave={onLeave} />)) : (
              <div className="byte__hi">
                <ByteAurora size={phone ? 118 : 104} state={open ? 'idle' : 'static'} title="" />
                <h3>Hi, I’m Byte</h3>
                <Greeting on={open} />
                <ul>{STARTERS.map((s, i) => <li key={s.text} style={{ '--i': i }}><button type="button" className={`is-${s.tone}`} dir="auto" onClick={() => send(s.text)}><i><Icon name={s.icon} size={16} /></i><span>{s.text}</span></button></li>)}</ul>
              </div>
            )}
        </div>
      </div>
      {away ? <button type="button" className="byte__down" aria-label="Go to the latest answer" onClick={() => toEnd(true)}><Icon name="arrow-down" size={14} /></button> : null}

      <form className={`byte__ask ${busy ? 'is-busy' : ''}`} onSubmit={submit}>
        <div>
          <span className="byte__wave" aria-hidden="true" />
          <textarea ref={field} rows={1} dir="auto" value={draft} maxLength={LONGEST} enterKeyHint="send" aria-label="Your question" placeholder="Ask about 4TP" onChange={(e) => setDraft(e.target.value)} onKeyDown={onKeyDown} />
          {busy
            ? <button type="button" className="byte__go is-stop" aria-label="Stop the answer" onClick={halt}><i /></button>
            : <button type="submit" className="byte__go" aria-label="Send" disabled={!draft.trim()}><Icon name="arrow-right" size={17} /></button>}
        </div>
        <p>{draft.length > LONGEST - 80 ? `${LONGEST - draft.length} letters left` : 'Byte is an AI and can be wrong. Please leave out private details.'}</p>
      </form>
      <p className="sr" aria-live="polite">{said}</p>
    </dialog>
  )
}
