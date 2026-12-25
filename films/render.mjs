// Shoots the films in src/films.
//   node films/render.mjs all [--part=1/2] [--missing]           every film, about an hour (or half of them, or those not there yet)
//   node films/render.mjs video <film> <wide|square>             one of them
//   node films/render.mjs still <film> <wide|square> <folder> 0.5 2 4 [--samples=8] [--scale=0.5]
// "morning" also has a third view, tilt: closer and at an angle.
// Needs Google Chrome and an ffmpeg with libx264. Set CHROME and FFMPEG if they are not in the
// usual places.
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { createServer } from 'vite'
import { FILMS, MORNING } from '../src/data/films.js'

const args = process.argv.slice(2)
const flags = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')).map(([k, v]) => [k, v ?? true]))
const [mode, name, shape, ...rest] = args.filter((a) => !a.startsWith('--'))
if (mode === 'all') {
  const jobs = [['morning', 'wide'], ['morning', 'square'], ['morning', 'tilt'], ...Object.keys(FILMS).flatMap((f) => [[f, 'square'], [f, 'wide']])]
  const [part, of] = (flags.part ?? '1/1').split('/').map(Number)
  for (const job of jobs.filter((_, i) => i % of === part - 1).filter(([n, s]) => !flags.missing || !existsSync(resolve(import.meta.dirname, `../src/films/${n}-${s}.mp4`)))) await new Promise((r) => spawn(process.execPath, [import.meta.filename, 'video', ...job, `--port=${5290 + part}`], { stdio: 'inherit' }).on('close', r))
  process.exit(0)
}
const film = name === 'morning' ? { ...MORNING, seconds: MORNING.each * MORNING.shows.length } : FILMS[name]
const FFMPEG = process.env.FFMPEG ?? 'ffmpeg'
const CHROME = process.env.CHROME ?? ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync)
const SIZE = { wide: name === 'morning' ? [1600, 900] : [1440, 810], square: [960, 960], tilt: [1280, 800] }[shape]
const scale = Number(flags.scale ?? (mode === 'still' ? 0.6 : 1))
const [W, H] = SIZE.map((v) => Math.round((v * scale) / 2) * 2)
const samples = Number(flags.samples ?? 12)
// Nothing here should take longer than this; a stuck browser must not stay behind.
setTimeout(() => { console.log(name, shape, 'gave up'); chrome?.kill(); process.exit(1) }, (mode === 'still' ? 1.5 : 25) * 60000).unref()
let chrome
// Up to half a gigabyte of frames per film passes through here, so it sits on the project's own drive.
const rough = resolve(import.meta.dirname, '../node_modules/.films')
mkdirSync(rough, { recursive: true })
const work = mkdtempSync(join(rough, 'film-'))
process.on('exit', () => { chrome?.kill(); try { rmSync(work, { recursive: true, force: true }) } catch { /* Chrome can hold its folder a little longer */ } })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const run = (a) => new Promise((ok, no) => spawn(FFMPEG, ['-v', 'error', '-y', ...a], { stdio: ['ignore', 'inherit', 'inherit'] }).on('close', (c) => (c ? no(new Error(`ffmpeg ${c}`)) : ok())))

let sink
let kept = 0
const server = await createServer({
  root: import.meta.dirname, configFile: false, logLevel: 'error', cacheDir: join(work, 'vite'),
  server: { port: Number(flags.port ?? 5190), fs: { allow: [resolve(import.meta.dirname, '..')] }, hmr: false, watch: null },
  plugins: [{ name: 'frames', configureServer(s) { s.middlewares.use('/__frame', async (req, res) => {
    const parts = []
    for await (const p of req) parts.push(p)
    const frame = Buffer.concat(parts)
    if (Number(req.url.split('?')[1]) === kept && frame.length === Number(req.headers['content-length'])) {
      kept++
      if (!sink.write(frame)) await once(sink, 'drain')
    }
    res.end('ok')
  }) } }],
})
await server.listen()
const url = `http://localhost:${server.config.server.port}/`
chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${join(work, 'chrome')}`, '--no-first-run', '--use-angle=default', '--ignore-gpu-blocklist', '--disable-background-timer-throttling', url], { stdio: ['ignore', 'ignore', 'pipe'] })
const port = await new Promise((r) => chrome.stderr.on('data', (d) => { const m = /127\.0\.0\.1:(\d+)/.exec(d); if (m) r(m[1]) }))
let page
while (!page) { await sleep(150); page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((p) => p.type === 'page' && p.url.startsWith(url)) }
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((r) => { ws.onopen = r })
let id = 0
const waiting = new Map()
ws.onmessage = ({ data }) => { const m = JSON.parse(data); if (m.id) { waiting.get(m.id)(m.result ?? m); waiting.delete(m.id) } else if (m.method === 'Runtime.exceptionThrown') console.log(m.params.exceptionDetails.exception?.description) }
const send = (method, params = {}) => new Promise((r) => { waiting.set(++id, r); ws.send(JSON.stringify({ id, method, params })) })
const ask = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text); return r.result.value }

try {
  await send('Runtime.enable')
  while (!(await ask('typeof openFilm === "function"'))) await sleep(100)
  const frames = await ask(`openFilm(${JSON.stringify(name)}, ${JSON.stringify(shape)}, ${W}, ${H}, ${samples})`)
  if (flags.gpu) console.log(await ask(`(() => { const g = document.querySelector('canvas').getContext('webgl2'); return g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL) })()`))
  const began = Date.now()
  if (mode === 'bench') console.log(name, shape, W, H, samples, await ask('bench(8)'))
  else if (mode === 'still') {
    const [dir, ...times] = rest
    mkdirSync(dir, { recursive: true })
    for (const t of times) writeFileSync(join(dir, `${name}-${shape}-${t}.png`), Buffer.from((await ask(`still(${t})`)).split(',')[1], 'base64'))
    console.log(name, shape, `${Math.round((Date.now() - began) / times.length)} ms a frame`)
  } else {
    const master = join(work, 'master.mkv')
    const enc = spawn(FFMPEG, ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'bmp', '-framerate', '30', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '6', master], { stdio: ['pipe', 'inherit', 'inherit'] })
    sink = enc.stdin
    sink.setMaxListeners(0)
    const done = new Promise((r) => enc.on('close', r))
    // The file starts at the cover's moment and goes round from there.
    const first = Math.round(film.still * 30)
    await ask(`film(${first}, ${flags.frames ?? frames}, ${frames})`)
    sink.end()
    await done
    const out = resolve(import.meta.dirname, '../src/films')
    mkdirSync(out, { recursive: true })
    const file = join(out, `${name}-${shape}`)
    // A visitor can jump to any step (or business), so each of them starts on a full picture.
    const starts = film.shows ? film.shows.map((_, i) => i * film.each) : film.steps.map(([s]) => s)
    const cuts = ['-force_key_frames', starts.map((s) => ((Math.round(s * 30) - first + frames) % frames) / 30).sort((x, y) => x - y).join(',')]
    await run(['-i', master, '-c:v', 'libx264', '-preset', 'veryslow', '-profile:v', 'high', '-crf', flags.crf ?? '26', '-g', '300', ...cuts, '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', `${file}.mp4`])
    writeFileSync(`${file}.webp`, Buffer.from((await ask(`still(${film.still}, 'image/webp')`)).split(',')[1], 'base64'))
    console.log(name, shape, `${frames} frames in ${Math.round((Date.now() - began) / 1000)} s`)
  }
} finally {
  ws.close()
  chrome.kill()
  await server.close()
  await sleep(400)
}
process.exit(0)
