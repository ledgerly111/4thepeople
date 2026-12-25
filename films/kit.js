// Shapes, materials, easing and little moving helpers shared by all the films.
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { DIRHAM } from '../src/ui/dirham.js'

export { THREE, mergeGeometries }
export const { PI, sin, cos, abs, min, max, floor, sqrt, pow, exp } = Math
export const TAU = PI * 2

export const C = {
  ink: '#1b1826', cream: '#fff4e3', paper: '#ffffff', gold: '#e8b04a', steel: '#c9c6d6', violet: '#8f74e0', lilac: '#c9baef', pink: '#fda9ee', orange: '#ffab3d', coral: '#fc7340',
  yellow: '#f9c846', sky: '#8fbfff', mint: '#97e29c', cyan: '#9ce6f0', peach: '#ffbb9c', red: '#e5484d', green: '#35a86a', brown: '#a9693f', deep: '#6b4fc4',
}
export const TONE = { lilac: '#cdbff2', orange: '#ffc56b', mint: '#b5ecb8', sky: '#a9cfff', pink: '#fdbef4', yellow: '#f9d066', cyan: '#b9f0f7', peach: '#ffcbb4' }

// ---- time ----
export const clamp = (x, a = 0, b = 1) => min(b, max(a, x))
export const seg = (t, a, b) => clamp((t - a) / (b - a))
export const mix = (a, b, p) => a + (b - a) * p
export const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - pow(-2 * p + 2, 3) / 2)
export const soft = (p) => p * p * (3 - 2 * p)
export const out = (p) => 1 - pow(1 - p, 3)
export const go = (t, a, b) => ease(seg(t, a, b))
// Springs in from nothing at `a`: 0 before, one soft overshoot, then 1.
export const pop = (t, a, len = 0.7) => { const x = (t - a) / len; return x <= 0 ? 0 : x >= 1.6 ? 1 : 1 - exp(-6.2 * x) * cos(x * 9.2) }
// In at `a`, gone at `b`.
export const visit = (t, a, b, len = 0.6) => max(0.0001, pop(t, a, len) * (1 - ease(seg(t, b, b + 0.35))))
export const bump = (t, a, len) => { const p = seg(t, a, a + len); return sin(p * PI) }
export const wave = (t, T, n = 1, phase = 0) => sin((t / T) * TAU * n + phase)

// ---- materials ----
const mats = new Map()
export function clay(color, o = {}) {
  const key = color + JSON.stringify(o)
  if (!mats.has(key)) mats.set(key, new THREE.MeshPhysicalMaterial({ color, roughness: 0.52, clearcoat: 0.22, clearcoatRoughness: 0.4, ...o }))
  return mats.get(key)
}
export const gold = () => clay(C.gold, { metalness: 0.62, roughness: 0.32, clearcoat: 0 })
export const steel = () => clay('#d6d3e0', { metalness: 0.75, roughness: 0.3, clearcoat: 0 })
export const glow = (color, k = 1.6) => { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), toneMapped: false }); return m }
export const glass = (color, opacity = 0.4) => clay(color, { transparent: true, opacity, roughness: 0.12, clearcoat: 1, depthWrite: false })

// ---- shapes ----
export const mesh = (geo, m, x = 0, y = 0, z = 0) => {
  const o = new THREE.Mesh(geo, typeof m === 'string' ? clay(m) : m)
  o.position.set(x, y, z)
  o.castShadow = o.receiveShadow = true
  return o
}
export const group = (...kids) => { const g = new THREE.Group(); for (const k of kids.flat()) if (k) g.add(k); return g }
export const at = (o, x, y, z, ry = 0) => { o.position.set(x, y, z); if (ry) o.rotation.y = ry; return o }
export const box = (w, h, d, r, m, x, y, z) => mesh(new RoundedBoxGeometry(w, h, d, 4, min(r, w / 2.01, h / 2.01, d / 2.01)), m, x, y, z)
export const ball = (r, m, x, y, z) => mesh(new THREE.SphereGeometry(r, 40, 28), m, x, y, z)
export const pill = (r, len, m, x, y, z) => mesh(new THREE.CapsuleGeometry(r, len, 10, 28), m, x, y, z)
export const ring = (r, tube, m, x, y, z) => mesh(new THREE.TorusGeometry(r, tube, 16, 72), m, x, y, z)
export const lathe = (pts, m, x, y, z, seg = 56) => mesh(new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), seg), m, x, y, z)
// A cylinder standing on its base, with rounded edges. r2 is the radius at the top.
export function cyl(r, h, b, m, x, y, z, r2 = r) {
  const p = [[0.0001, 0]]
  for (let i = 0; i <= 6; i++) { const a = (i / 6) * PI / 2; p.push([r - b + sin(a) * b, b - cos(a) * b]) }
  for (let i = 0; i <= 6; i++) { const a = (i / 6) * PI / 2; p.push([r2 - b + cos(a) * b, h - b + sin(a) * b]) }
  p.push([0.0001, h])
  return lathe(p, m, x, y, z)
}
export function rrect(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, PI / 2)
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, PI / 2, PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, PI, PI * 1.5)
  return s
}
const thick = (shape, d, bevel, curve = 18) => { const g = new THREE.ExtrudeGeometry(shape, { depth: d - bevel * 2, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 5, curveSegments: curve }); g.translate(0, 0, bevel); return g }
export const extrude = (shape, d, bevel, m, x, y, z) => mesh(thick(shape, d, bevel), m, x, y, z)
// A rounded slab facing the camera, its back on z = 0.
export const slab = (w, h, d, r, m, x, y, z, bevel = min(0.05, d / 2.2)) => extrude(rrect(w, h, r), d, bevel, m, x, y, z)
// The same lying down: a table top or a plinth, its underside on y = 0.
export function plate(w, d, h, r, m, x = 0, y = 0, z = 0, bevel = min(0.09, h / 2.2)) { const o = slab(w, d, h, r, m, x, y, z, bevel); o.rotation.x = -PI / 2; return o }
export const tube = (pts, r, m, closed = false, n = 90) => mesh(new THREE.TubeGeometry(pts instanceof THREE.Curve ? pts : new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed), n, r, 14, closed), m)

// ---- pictures and text on things ----
export const LOGO = {}
export function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas')
  c.width = w; c.height = h
  const g = c.getContext('2d')
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 16
  const paint = (...a) => { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); draw(g, w, h, ...a); tex.needsUpdate = true }
  return { tex, paint }
}
// A print on a surface: lit by the room, but bright enough to read.
export const printed = (tex, self = 0.45) => new THREE.MeshPhysicalMaterial({ map: tex, emissiveMap: tex, emissive: '#ffffff', emissiveIntensity: self, color: new THREE.Color(1 - self * 0.8, 1 - self * 0.8, 1 - self * 0.8), roughness: 0.5, transparent: true })
export function decal(w, h, px, draw, self = 0.3) {
  const { tex, paint } = canvasTexture(Math.round(w * px), Math.round(h * px), draw)
  paint()
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), printed(tex, self))
  m.receiveShadow = true
  m.userData.paint = paint
  return m
}
export const font = (size, weight = 600, face = 'Inter') => `${weight} ${size}px ${face}`
const SIGN = new Path2D(DIRHAM)
export function text(g, s, x, y, size, { weight = 600, color = C.ink, align = 'left', face = 'Inter', track = 0 } = {}) {
  g.font = font(size, weight, face); g.fillStyle = color; g.textAlign = align; g.textBaseline = 'middle'; g.letterSpacing = `${track * size}px`
  if (!s.startsWith('AED ')) return g.fillText(s, x, y)
  // An amount: the dirham symbol, as tall as the digits, then the number.
  const rest = s.slice(4), at = g.measureText('0'), h = at.actualBoundingBoxAscent + at.actualBoundingBoxDescent
  const w = (h * 1000) / 870, gap = size * 0.16, all = w + gap + g.measureText(rest).width
  const left = x - (align === 'right' ? all : align === 'center' ? all / 2 : 0)
  g.save(); g.translate(left, y - at.actualBoundingBoxAscent); g.scale(h / 870, h / 870); g.fill(SIGN); g.restore()
  g.textAlign = 'left'; g.fillText(rest, left + w + gap, y)
}
export const round = (g, x, y, w, h, r, color) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fillStyle = color; g.fill() }
export function tick(g, x, y, s, color) { g.beginPath(); g.moveTo(x - s * 0.5, y + s * 0.02); g.lineTo(x - s * 0.12, y + s * 0.38); g.lineTo(x + s * 0.52, y - s * 0.36); g.lineWidth = s * 0.24; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = color; g.stroke() }
export function logo(g, x, y, w, color = C.ink) {
  const k = w / 984
  g.save(); g.translate(x, y); g.scale(k, k); g.translate(-232, -374)
  g.fillStyle = color; g.fill(LOGO.four); g.fill(LOGO.tp, 'evenodd'); g.fillStyle = '#ff751f'; g.fill(LOGO.dot); g.restore()
}
export const money = (v, dp = 2) => v.toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp })

// A thick rounded card with something printed on its face.
export function card(w, h, draw, { d = 0.16, r = 0.22, color = C.paper, px = 220, self = 0.4 } = {}) {
  const face = decal(w - 0.03, h - 0.03, px, draw, self)
  face.position.z = d + 0.004
  const g = group(slab(w, h, d, r, color), face)
  g.userData.paint = face.userData.paint
  return g
}
// A black, white or coloured pill with a word on it, for things that pop up.
export function chip(label, { color = C.paper, ink = C.ink, size = 0.34, check = false, d = 0.16 } = {}) {
  const probe = document.createElement('canvas').getContext('2d')
  probe.font = font(100, 650)
  const tw = (probe.measureText(label).width / 100) * size, h = size * 1.95, w = tw + size * (check ? 2.75 : 1.5)
  return card(w, h, (g, W, H) => {
    const k = W / w
    if (check) { g.beginPath(); g.arc(H * 0.5, H * 0.5, H * 0.32, 0, TAU); g.fillStyle = C.mint; g.fill(); tick(g, H * 0.5, H * 0.5, H * 0.32, C.ink) }
    text(g, label, (check ? size * 1.95 : size * 0.75) * k, H * 0.53, size * k, { weight: 650, color: ink })
  }, { d, r: h / 2 - 0.001, color, px: 260, self: 0.35 })
}

// ---- the set ----
// Everything stands on a cream plinth with a gold line, on an endless floor in the colour of the business.
export function set(stage, tone, { w = 10.6, d = 5.6, r = 1.5, plinth = C.cream, z = 0 } = {}) {
  const color = new THREE.Color(tone)
  stage.scene.background = color
  stage.scene.fog = new THREE.Fog(color, stage.square ? 24 : 21, stage.square ? 46 : 40)
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshLambertMaterial({ color, emissive: color, emissiveIntensity: 0.16 }))
  ground.rotation.x = -PI / 2
  ground.receiveShadow = true
  stage.scene.add(ground)
  if (plinth) stage.scene.add(plate(w, d, 0.42, r, plinth, 0, 0, z, 0.12), plate(w + 0.05, d + 0.05, 0.07, r, gold(), 0, 0.2, z, 0.03))
  return color
}
export const TOP = 0.42

// ---- the 4TP screen: a tablet on a stand ----
export const SW = 1000
export function tablet(stage, w, h, draw, { stand = true, frame = C.ink } = {}) {
  const px = 1000 / w
  const { tex, paint } = canvasTexture(1400, Math.round((1400 * h) / w), (g, W, H, t) => { g.scale(W / SW, W / SW); round(g, 0, 0, SW, (SW * H) / W, 0, '#fff'); draw(g, t, (SW * H) / W) })
  const face = new THREE.Mesh(new THREE.ShapeGeometry(rrect(w, h, 0.16), 14), printed(tex, 0.62))
  const uv = face.geometry.attributes.uv, p = face.geometry.attributes.position
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5)
  face.material.transparent = false
  face.receiveShadow = true
  face.position.z = 0.205
  const g = group(slab(w + 0.26, h + 0.26, 0.2, 0.28, frame, 0, 0, 0, 0.06), slab(w + 0.3, h + 0.3, 0.08, 0.3, gold(), 0, 0, 0.05, 0.03), face)
  if (stand) { const s = group(box(0.5, h * 0.7, 0.18, 0.08, steel(), 0, -h * 0.36, -0.12)); s.rotation.x = 0; g.add(s) }
  stage.perFrame.push((t) => paint(t))
  g.userData.px = px
  return g
}
// The bar at the top of every app screen: what it is on the left, how it stands on the right.
export function appBar(g, title, note, tone = 'lilac') {
  logo(g, 44, 36, 128)
  text(g, title, 200, 62, 42, { weight: 650 })
  if (note) {
    const [bg, ink] = { ok: ['#d6f4df', '#15653b'], warn: ['#ffedc4', '#7a4b00'], info: ['#dbe9ff', '#1f55a0'], lilac: ['#ece6fb', '#4d35a0'] }[tone]
    g.font = font(33, 650); g.letterSpacing = '0px'
    const w = g.measureText(note).width + 44
    round(g, SW - 40 - w, 32, w, 60, 30, bg); text(g, note, SW - 40 - w / 2, 63, 33, { weight: 650, color: ink, align: 'center' })
  }
  g.fillStyle = '#e9e5f3'; g.fillRect(0, 122, SW, 3)
}
// One line of a list that slides in when `p` goes 0 to 1.
export function row(g, y, left, right, p = 1, { size = 42, note, line = true } = {}) {
  if (p <= 0) return
  g.save(); g.globalAlpha = clamp(p * 1.4); g.translate((1 - p) * 60, 0)
  text(g, left, 48, y, size, { weight: 550 })
  if (note) text(g, note, 48, y + size, size * 0.72, { weight: 500, color: '#6a6579' })
  text(g, right, SW - 48, y, size, { weight: 650, align: 'right' })
  if (line) { g.fillStyle = '#ebe7f4'; g.fillRect(48, y + size * (note ? 1.72 : 0.92), SW - 96, 3) }
  g.restore()
}
