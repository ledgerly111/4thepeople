// The page the renderer drives. By hand: open /?film=retail&shape=square in `npx vite films`.
import { LOGO_DOT, LOGO_FOUR, LOGO_P_HOLE, LOGO_TP } from '../src/brand/logoPaths.js'
import { Studio, FPS } from './studio.js'
import { LOGO } from './kit.js'

const FILMS = Object.fromEntries(Object.entries(import.meta.glob('./scenes/*.js')).map(([p, load]) => [p.slice(9, -3), load]))
Object.assign(LOGO, { four: new Path2D(LOGO_FOUR), tp: new Path2D(`${LOGO_TP} ${LOGO_P_HOLE}`), dot: new Path2D(LOGO_DOT) })
let studio

window.films = Object.keys(FILMS)
window.openFilm = async (name, shape, width, height, samples) => {
  await fonts()
  const film = (await FILMS[name]()).default
  studio = new Studio(width, height, samples)
  document.body.replaceChildren(studio.renderer.domElement)
  studio.open(film, shape)
  return Math.round(film.seconds * FPS)
}
window.still = (t, type = 'image/png') => { studio.frame(Math.round(t * FPS)); studio.finishTo(false); return studio.renderer.domElement.toDataURL(type, 0.86) }
window.bench = (n) => { const g = studio.renderer.getContext(); studio.frame(0); studio.bitmap(); const a = performance.now(); for (let i = 0; i < n; i++) { studio.frame(i * 9); studio.bitmap() } const ms = (performance.now() - a) / n; studio.renderer.info.autoReset = false; studio.renderer.info.reset(); studio.frame(0); return JSON.stringify({ ms: Math.round(ms), calls: studio.renderer.info.render.calls / studio.samples, tris: studio.renderer.info.render.triangles / studio.samples }) + (g.isContextLost() ? ' lost' : '') }
window.film = async (from, count, total) => {
  let sending // one frame travels while the next is made
  for (let i = 0; i < count; i++) {
    studio.frame((from + i) % total)
    const body = studio.bitmap().slice()
    await sending
    sending = send(i, body)
  }
  await sending
}
// The words are painted with the site's own fonts, which come over the internet. Without them a film
// would be shot in Times, so it waits for them, and gives up rather than film without.
async function fonts() {
  const need = [...['500', '550', '600', '650', '700'].map((w) => [`${w} 40px Inter`, 'AED 0123']), ['600 40px Outfit', 'Good morning']]
  for (let tries = 0; tries < 60; tries++) {
    const got = await Promise.all(need.map(([f, words]) => document.fonts.load(f, words).catch(() => [])))
    if (got.every((g) => g.length)) return
    const sheet = document.querySelector('link[rel=stylesheet]')
    const again = sheet.cloneNode()
    again.href = `${sheet.href.split('&try=')[0]}&try=${tries}`
    sheet.replaceWith(again)
    await new Promise((r) => setTimeout(r, 4000))
  }
  throw new Error('The fonts did not load')
}
// A busy computer can drop a request. The renderer keeps each frame once, so asking again is safe.
async function send(i, body) {
  for (let left = 8; ; left--) {
    try { if ((await fetch(`/__frame?${i}`, { method: 'POST', body })).ok) return } catch (e) { if (!left) throw e }
    if (!left) throw new Error(`frame ${i} was refused`)
    await new Promise((r) => setTimeout(r, 700))
  }
}

const q = new URLSearchParams(location.search)
if (q.get('film')) {
  const square = q.get('shape') === 'square'
  const frames = await window.openFilm(q.get('film'), q.get('shape') ?? 'wide', square ? 640 : 960, square ? 640 : 540, 4)
  let i = 0
  const run = () => { studio.frame(i++ % frames); studio.finishTo(false); requestAnimationFrame(run) }
  run()
}
