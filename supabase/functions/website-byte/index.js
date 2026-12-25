// The backend of Byte, the chat on the 4TP website. Runs as the Edge Function `website-byte` in the
// Typing Centre Supabase project, apart from everything else there. `npm run byte` builds and deploys it.
// It keeps the AI key away from the browser, limits how much one visitor can ask, and lets the model
// look things up. Messages are not stored.
import { SYSTEM, TOOLS, runTool } from './knowledge'

const API = 'https://www.freeai.com/api/v1/chat/completions'
let slowUntil = 0 // while the quickest model does not answer at all, it goes to the back of the line
const SITES = ['https://4thepeople.pages.dev', 'https://ledgerly111.github.io', 'http://localhost:4173', 'http://localhost:5173']
const TURNS = 14
const LONGEST = { user: 600, assistant: 2400 }

const env = (k) => Deno.env.get(k) ?? ''
// The first is the quickest. The others answer when it cannot; the last picks any model that is free.
const MODELS = (env('WEBSITE_BYTE_MODELS') || 'cheaperinference/beam-contributor,cheaperinference/glyph-cluster,auto/chat:free').split(',')
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')

// One visitor for one day. Neither the address nor the hash of it alone can be read back.
async function whoIs(req) {
  const ip = req.headers.get('cf-connecting-ip') || (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || 'unknown'
  const bytes = (s) => new TextEncoder().encode(s)
  const key = await crypto.subtle.importKey('raw', bytes(env('WEBSITE_BYTE_API_KEY')), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  return hex(await crypto.subtle.sign('HMAC', key, bytes(`${new Date().toISOString().slice(0, 10)} ${ip}`)))
}

async function take(req) {
  const key = env('SUPABASE_SERVICE_ROLE_KEY')
  const r = await fetch(`${env('SUPABASE_URL')}/rest/v1/rpc/website_byte_take`, {
    method: 'POST',
    headers: { apikey: key, authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({ p_who: await whoIs(req) }),
    signal: AbortSignal.timeout(6000),
  })
  if (!r.ok) throw new Error(`limit check ${r.status}`)
  return r.json()
}

// The last few turns, checked and cut to size. Null if this is not a conversation.
function clean(messages) {
  if (!Array.isArray(messages)) return null
  const turns = messages.slice(-TURNS).filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, LONGEST[m.role]) }))
  while (turns.length && turns[0].role !== 'user') turns.shift()
  return turns.at(-1)?.role === 'user' ? turns : null
}

// Asks one model once. `onWord` hears when it starts to answer and says if it may go on. Resolves to the
// words, the tool calls and the model's own reasoning, which some models want back with the results.
async function ask({ model, messages, tools, signal, onWord, onText }) {
  const quiet = new AbortController()
  let gap = setTimeout(() => quiet.abort(), 32000)
  try {
    const res = await fetch(API, {
      method: 'POST',
      headers: { authorization: `Bearer ${env('WEBSITE_BYTE_API_KEY')}`, 'content-type': 'application/json' },
      body: JSON.stringify({ model, messages, stream: true, max_tokens: 1800, temperature: 0.3, ...(tools ? { tools: TOOLS, tool_choice: 'auto' } : {}) }),
      signal: AbortSignal.any([signal, quiet.signal]),
    })
    if (!res.ok) throw Object.assign(new Error(`${model} ${res.status} ${(await res.text()).slice(0, 200)}`), { status: res.status })
    const read = new TextDecoder()
    const calls = []
    const thoughts = []
    let text = ''
    let rest = ''
    for await (const chunk of res.body) {
      rest += read.decode(chunk, { stream: true })
      const lines = rest.split('\n')
      rest = lines.pop()
      for (const line of lines) {
        if (!line.startsWith('data:')) continue
        const data = line.slice(5).trim()
        if (!data || data === '[DONE]') continue
        const j = JSON.parse(data)
        if (j.error) throw Object.assign(new Error(`${model} ${j.error.code} ${j.error.message}`), { status: j.error.code === 'task_limit' ? 429 : 502 })
        const d = j.choices?.[0]?.delta ?? {}
        for (const t of d.reasoning_details ?? []) {
          const kept = thoughts[t.index ?? 0]
          if (kept) kept.text = (kept.text ?? '') + (t.text ?? '')
          else thoughts[t.index ?? 0] = { ...t }
        }
        if (!d.content && !d.tool_calls?.length) continue
        if (!text && !calls.length && !onWord()) throw new Error(`${model} came second`)
        clearTimeout(gap)
        gap = setTimeout(() => quiet.abort(), 12000)
        for (const c of d.tool_calls ?? []) {
          const call = (calls[c.index ?? 0] ??= { id: '', name: '', args: '' })
          if (c.id) call.id = c.id
          if (c.function?.name) call.name = c.function.name
          call.args += c.function?.arguments ?? ''
        }
        if (d.content) { text += d.content; onText(d.content) }
      }
    }
    if (!text.trim() && !calls.length) throw new Error(`${model} said nothing`)
    return { text, calls: calls.filter((c) => c?.name), thoughts: thoughts.filter(Boolean) }
  } finally {
    clearTimeout(gap)
  }
}

// The free service leaves about one request in six without an answer, while a healthy one speaks within
// three seconds. So a silent request gets company: the same model again, then the others. The first to
// say a word goes on and the rest are dropped.
function race({ messages, plain, tools, signal, onText, onClear }) {
  const [quick, ...others] = MODELS
  const line = (Date.now() < slowUntil ? [others[0], quick, ...others.slice(1)] : [quick, quick, ...others]).filter(Boolean)
  const after = [3500, 4000, 6000]
  return new Promise((resolve, reject) => {
    const tries = []
    let winner = -1
    let timer = 0
    let ended = 0
    let said = false
    const drop = () => tries.forEach((t, i) => { if (i !== winner) t.abort() })
    const next = () => {
      clearTimeout(timer)
      const i = tries.length
      if (i >= line.length || winner >= 0 || signal.aborted) return
      const stop = new AbortController()
      tries.push(stop)
      timer = setTimeout(next, after[i] ?? 6000)
      ask({
        model: line[i], messages: i ? plain : messages, tools, signal: AbortSignal.any([signal, stop.signal]),
        onWord: () => { if (winner >= 0) return false; winner = i; clearTimeout(timer); drop(); return true },
        onText: (v) => { said = true; onText(v) },
      }).then((out) => {
        if (line[i] !== quick && tries.length > 2) slowUntil = Date.now() + 120000
        else if (line[i] === quick) slowUntil = 0
        resolve(out)
      }, (error) => {
        ended++
        if (winner >= 0 && winner !== i) return
        console.error('byte', error.name === 'AbortError' ? `${line[i]} went silent` : error.message)
        // It broke off half way. What it said is taken off the screen and the next one starts clean.
        if (winner === i) { winner = -1; if (said) { said = false; onClear() } }
        if (signal.aborted || (tries.length >= line.length && ended >= tries.length)) { clearTimeout(timer); reject(error) }
        else if (error.status === 429) { clearTimeout(timer); timer = setTimeout(next, 2000) }
        else next()
      })
    }
    next()
  })
}

// The conversation as one message. The quickest model refuses its own earlier replies as messages.
const script = (turns) => (turns.length === 1 ? turns[0].content : `The conversation so far:\n${turns.slice(0, -1).map((m) => `${m.role === 'user' ? 'Visitor' : 'Byte'}: ${m.content}`).join('\n')}\n\nThe visitor now writes:\n${turns.at(-1).content}`)

// Thinks, looks things up as often as it needs to (three rounds at most), and answers.
async function answer(turns, send, signal) {
  const asked = script(turns)
  const messages = [{ role: 'system', content: SYSTEM }, { role: 'user', content: asked }]
  const found = []
  // The same conversation with the results as plain text, for a model that refuses the tool messages.
  const plain = () => [messages[0], { role: 'user', content: `${asked}${found.length ? `\n\n[Looked up on the 4TP site for this question]\n${found.join('\n\n')}` : ''}` }]
  let said = ''
  for (let round = 0; round < 4; round++) {
    const out = await race({ messages, plain: plain(), tools: round < 3, signal, onText: (v) => { said += v; send({ t: 'text', v }) }, onClear: () => { said = ''; send({ t: 'clear' }) } })
    if (!out.calls.length) return
    // Anything it said before looking something up was thinking aloud.
    if (said) { said = ''; send({ t: 'clear' }) }
    messages.push({ role: 'assistant', content: out.text || null, ...(out.thoughts.length ? { reasoning_details: out.thoughts } : {}), tool_calls: out.calls.map((c) => ({ id: c.id, type: 'function', function: { name: c.name, arguments: c.args || '{}' } })) })
    for (const c of out.calls) {
      let args = {}
      try { args = JSON.parse(c.args || '{}') } catch { /* the tool answers that nothing was chosen */ }
      const got = runTool(c.name, args ?? {})
      send({ t: 'step', v: c.name, label: got.label ?? null })
      if (got.quote) send({ t: 'quote', v: got.quote })
      found.push(`${c.name} ${c.args}\n${got.text}`)
      messages.push({ role: 'tool', tool_call_id: c.id, content: got.text })
    }
  }
}

Deno.serve(async (req) => {
  const origin = req.headers.get('origin') ?? ''
  const known = SITES.includes(origin)
  const cors = { 'access-control-allow-origin': known ? origin : SITES[0], 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400', vary: 'origin' }
  const no = (status, code) => new Response(JSON.stringify({ error: code }), { status, headers: { ...cors, 'content-type': 'application/json' } })
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors })
  if (req.method !== 'POST') return no(405, 'method')
  if (!known) return no(403, 'origin')
  let turns = null
  try {
    const body = await req.text()
    if (body.length > 60000) return no(413, 'long')
    turns = clean(JSON.parse(body).messages)
  } catch { /* answered below */ }
  if (!turns) return no(400, 'bad')
  try {
    const left = await take(req)
    if (left !== 'ok') return no(429, left)
  } catch (error) {
    console.error('byte', error.message)
    return no(503, 'down')
  }

  const gone = new AbortController()
  const signal = AbortSignal.any([gone.signal, AbortSignal.timeout(90000)])
  const enc = new TextEncoder()
  const stream = new ReadableStream({
    async start(out) {
      const send = (e) => { try { out.enqueue(enc.encode(`data: ${JSON.stringify(e)}\n\n`)) } catch { /* the visitor left */ } }
      send({ t: 'step', v: 'think' })
      try {
        await answer(turns, send, signal)
        send({ t: 'done' })
      } catch (error) {
        send({ t: 'error', v: error.status === 429 ? 'busy' : 'down' })
      }
      try { out.close() } catch { /* the visitor left */ }
    },
    cancel() { gone.abort() },
  })
  return new Response(stream, { headers: { ...cors, 'content-type': 'text/event-stream; charset=utf-8', 'cache-control': 'no-store', 'x-accel-buffering': 'no' } })
})
