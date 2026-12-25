// Builds Byte's backend into one file and deploys it as the Edge Function `website-byte`.
//   SUPABASE_ACCESS_TOKEN=... npm run byte
//   ... npm run byte -- --sql      also applies supabase/website-byte.sql
//   WEBSITE_BYTE_API_KEY=... npm run byte -- --key      also stores the AI key as a secret
//   npm run byte -- --build        only builds node_modules/.byte/index.js
// It only ever touches things named website-byte: the Typing Centre software lives in the same project.
import { mkdirSync, readFileSync } from 'node:fs'
import { rolldown } from 'rolldown'

const PROJECT = 'gtmtyacqrrfdwlfdafay'
const NAME = 'website-byte'
const has = (flag) => process.argv.includes(flag)

const OUT = 'node_modules/.byte'
mkdirSync(OUT, { recursive: true })
const bundle = await rolldown({ input: `supabase/functions/${NAME}/index.js`, platform: 'browser' })
await bundle.write({ file: `${OUT}/index.js`, format: 'esm' })
await bundle.close()
const code = readFileSync(`${OUT}/index.js`, 'utf8')
console.log(`Built ${OUT}/index.js, ${Math.round(code.length / 1024)} KB`)
if (has('--build')) process.exit(0)

const token = process.env.SUPABASE_ACCESS_TOKEN?.trim()
if (!token) throw new Error('Set SUPABASE_ACCESS_TOKEN first.')
const api = async (path, init) => {
  const r = await fetch(`https://api.supabase.com/v1/projects/${PROJECT}/${path}`, { ...init, headers: { authorization: `Bearer ${token}`, ...init.headers } })
  const text = await r.text()
  if (!r.ok) throw new Error(`${path}: ${r.status} ${text.slice(0, 400)}`)
  return text
}
const json = (body) => ({ method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })

if (has('--sql')) {
  await api('database/query', json({ query: `begin;\n${readFileSync('supabase/website-byte.sql', 'utf8')}\ncommit;` }))
  console.log('Applied supabase/website-byte.sql')
}
if (has('--key')) {
  const key = process.env.WEBSITE_BYTE_API_KEY?.trim()
  if (!key) throw new Error('Set WEBSITE_BYTE_API_KEY first.')
  await api('secrets', json([{ name: 'WEBSITE_BYTE_API_KEY', value: key }]))
  console.log('Stored the AI key as the secret WEBSITE_BYTE_API_KEY')
}
// Anyone may talk to Byte without signing in, so the platform does not check for a login.
const form = new FormData()
form.append('metadata', JSON.stringify({ name: NAME, entrypoint_path: 'index.js', verify_jwt: false }))
form.append('file', new Blob([code], { type: 'application/javascript' }), 'index.js')
const done = JSON.parse(await api(`functions/deploy?slug=${NAME}`, { method: 'POST', headers: {}, body: form }))
console.log(`Deployed ${done.slug} version ${done.version}: https://${PROJECT}.supabase.co/functions/v1/${NAME}`)
