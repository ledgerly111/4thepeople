import { useCallback, useEffect, useRef, useState } from 'react'

// Byte's backend: supabase/functions/website-byte. The AI key stays there.
const URL = 'https://gtmtyacqrrfdwlfdafay.supabase.co/functions/v1/website-byte'
const KEEP = '4tp-byte'
export const LONGEST = 600

// The chat lasts as long as the browser tab. It is kept on the visitor's own device.
const load = () => {
  try { return JSON.parse(sessionStorage.getItem(KEEP)) ?? [] } catch { return [] }
}
const save = (log) => {
  try { sessionStorage.setItem(KEEP, JSON.stringify(log.filter((m) => !m.live).slice(-40))) } catch { /* private window */ }
}

const WHY = {
  minute: 'That was a lot of questions in one minute. Give me a moment, then ask again.',
  day: 'We have talked a lot today. The team can take it from here.',
  site: 'Many people are asking me things today and I have to stop until tomorrow. The team can help you now.',
  busy: 'I am busy with other visitors right now. Try again in a few seconds.',
  cut: 'My answer was cut off. Try once more.',
  offline: 'You seem to be offline. Check your connection and try again.',
  down: 'I cannot answer right now. Try again in a moment, or see the prices yourself.',
}

// The whole conversation and the way to add to it. Each of Byte's turns has `steps` (what it looked up),
// `quotes` (choices for the price card), `text`, and `failed` when there is no answer.
export function useByte() {
  const [log, setLog] = useState(load)
  const [busy, setBusy] = useState(false)
  const now = useRef(null)
  const latest = useRef(log)
  useEffect(() => { latest.current = log; save(log) }, [log])
  useEffect(() => () => now.current?.abort(), [])

  const run = useCallback(async (turns) => {
    const stop = new AbortController()
    now.current?.abort()
    now.current = stop
    const began = Date.now()
    const id = `b${began}`
    const blank = { id, who: 'byte', text: '', steps: [], quotes: [], live: true, began }
    const change = (fn) => { if (now.current === stop) setLog((l) => l.map((m) => (m.id === id ? { ...m, ...fn(m) } : m))) }
    const end = (extra = {}) => { change((m) => ({ live: false, took: Date.now() - began, ...extra, ...(m.text || extra.failed ? {} : { failed: 'down' }) })); if (now.current === stop) { now.current = null; setBusy(false) } }
    setBusy(true)
    setLog([...turns, blank])
    const messages = turns.filter((m) => m.text && !m.failed).slice(-14).map((m) => ({ role: m.who === 'me' ? 'user' : 'assistant', content: m.text }))
    let finished = false
    try {
      const res = await fetch(URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages }), signal: stop.signal })
      if (!res.ok) {
        const { error } = await res.json().catch(() => ({}))
        return end({ failed: WHY[error] ? error : 'down' })
      }
      const reader = res.body.getReader()
      const decode = new TextDecoder()
      let rest = ''
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        rest += decode.decode(value, { stream: true })
        const parts = rest.split('\n\n')
        rest = parts.pop()
        for (const part of parts) {
          const e = JSON.parse(part.slice(5))
          if (e.t === 'text') change((m) => ({ text: m.text + e.v }))
          else if (e.t === 'clear') change(() => ({ text: '' }))
          else if (e.t === 'step') change((m) => ({ steps: [...m.steps, { kind: e.v, label: e.label }] }))
          else if (e.t === 'quote') change((m) => ({ quotes: [...m.quotes.filter((q) => q.slug !== e.v.slug), e.v].slice(-3) }))
          else if (e.t === 'done') { finished = true; end() }
          else if (e.t === 'error') { finished = true; end({ failed: e.v }) }
        }
      }
      if (!finished) end({ failed: 'cut' })
    } catch {
      if (stop.signal.aborted) return undefined
      end({ failed: navigator.onLine ? 'down' : 'offline' })
    }
    return undefined
  }, [])

  const ask = useCallback((text) => {
    const said = text.trim().slice(0, LONGEST)
    if (!said || now.current) return false
    run([...latest.current.filter((m) => !m.failed), { id: `m${Date.now()}`, who: 'me', text: said }])
    return true
  }, [run])
  const again = useCallback(() => {
    if (now.current) return
    const turns = [...latest.current]
    while (turns.length && turns.at(-1).who !== 'me') turns.pop()
    if (turns.length) run(turns)
  }, [run])
  // Keeps what was already written.
  const halt = useCallback(() => {
    now.current?.abort()
    now.current = null
    setBusy(false)
    setLog((l) => l.flatMap((m) => (!m.live ? [m] : m.text ? [{ ...m, live: false, took: Date.now() - m.began }] : [])))
  }, [])
  const clear = useCallback(() => { now.current?.abort(); now.current = null; setBusy(false); setLog([]) }, [])
  return { log, busy, ask, again, halt, clear }
}

export const whyOf = (code) => WHY[code] ?? WHY.down
