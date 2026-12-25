// The things in the films: goods, machines and furniture, each in the same soft clay.
import { C, PI, TAU, THREE, at, ball, box, card, clay, cyl, decal, extrude, glass, glow, gold, group, lathe, mesh, mix, pill, plate, ring, round, slab, steel, text, tick, tube } from './kit.js'

// ---- shop goods ----
export function bag(label = ['Basmati', '5 kg'], color = '#f3b23f') {
  const g = new THREE.BoxGeometry(1.05, 1.35, 0.62, 18, 22, 12), p = g.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) / 0.525, y = p.getY(i) / 0.675, z = p.getZ(i) / 0.31
    const top = Math.max(0, (y - 0.55) / 0.45), puff = Math.sqrt(Math.max(0, 1 - y * y * 0.72))
    p.setXYZ(i, x * 0.525 * (1 - 0.06 * Math.abs(y) ** 4) * (1 - 0.05 * z * z), p.getY(i) + 0.675, z * 0.31 * mix(0.35 + 0.75 * puff * (1 - 0.35 * x * x), 0.14, top ** 0.8))
  }
  g.computeVertexNormals()
  const tag = decal(0.72, 0.6, 300, (c, W, H) => { round(c, 0, 0, W, H, 34, C.cream); text(c, label[0], W / 2, H * 0.36, 48, { align: 'center', weight: 700, color: '#8a4b12' }); text(c, label[1], W / 2, H * 0.7, 44, { align: 'center', weight: 600, color: '#8a4b12' }) })
  tag.position.set(0, 0.6, 0.362)
  return group(mesh(g, color), tag, box(1.0, 0.07, 0.12, 0.03, C.coral, 0, 1.27, 0))
}
export function bottles() {
  const g = group()
  for (const x of [-0.36, 0, 0.36]) for (const z of [-0.19, 0.19]) g.add(lathe([[0.001, 0], [0.15, 0], [0.175, 0.04], [0.175, 0.3], [0.155, 0.36], [0.175, 0.42], [0.175, 0.72], [0.13, 0.86], [0.07, 0.95], [0.07, 1.02], [0.001, 1.02]], clay('#a9d4ff', { roughness: 0.18, clearcoat: 1 }), x, 0, z, 28), cyl(0.09, 0.12, 0.02, '#3f7be0', x, 1.0, z))
  const wrap = decal(1.02, 0.34, 260, (c, W, H) => { round(c, 0, 0, W, H, 20, '#ffffff'); text(c, 'Water 1.5 L', W / 2, H / 2, 40, { align: 'center', weight: 700, color: '#2560ad' }) })
  wrap.position.set(0, 0.5, 0.385)
  g.add(box(1.1, 0.36, 0.76, 0.1, glass('#dcecff', 0.75), 0, 0.5, 0), wrap)
  return g
}
export function carton(title = 'Dates', sub = '500 g', color = C.coral) {
  const face = decal(0.86, 0.5, 300, (c, W, H) => { round(c, 0, 0, W, H, 30, C.cream); text(c, title, W / 2, H * 0.38, 58, { align: 'center', weight: 700, color: '#8a2f12' }); text(c, sub, W / 2, H * 0.75, 38, { align: 'center', color: '#8a2f12' }) })
  face.position.set(0, 0.42, 0.366)
  const lid = box(1.22, 0.16, 0.8, 0.06, '#e85f30', 0, 0.84, 0)
  return group(box(1.14, 0.84, 0.72, 0.07, color, 0, 0.42, 0), lid, face)
}
export function crate(color = C.orange, s = 1) {
  const g = group(box(1.1, 0.8, 0.9, 0.07, color, 0, 0.4, 0), box(0.24, 0.82, 0.92, 0.02, C.cream, 0, 0.4, 0))
  const face = decal(0.34, 0.24, 300, (c, W, H) => { text(c, '4TP', W / 2, H / 2, 52, { align: 'center', weight: 700, color: '#7a4310' }) })
  face.position.set(0.34, 0.24, 0.457)
  g.add(face)
  g.scale.setScalar(s)
  return g
}
export function terminal() {
  const face = decal(0.62, 0.5, 300, (c, W, H) => { round(c, 0, 0, W, H, 26, '#dff5e6'); text(c, 'AED', W / 2, H * 0.3, 34, { align: 'center', color: '#15653b' }); text(c, '68.50', W / 2, H * 0.65, 56, { align: 'center', weight: 700, color: '#15653b' }) }, 0.6)
  face.position.set(0, 0.28, 0.163)
  const body = group(slab(0.82, 1.24, 0.16, 0.16, C.ink), face)
  for (let i = 0; i < 9; i++) body.add(box(0.17, 0.12, 0.06, 0.03, i === 8 ? C.mint : i === 6 ? C.coral : '#6d6880', -0.21 + (i % 3) * 0.21, -0.12 - Math.floor(i / 3) * 0.16, 0.16))
  body.position.set(0, 0.72, 0)
  body.rotation.x = -0.5
  const ok = group(cyl(0.3, 0.1, 0.04, C.green), decal(0.4, 0.4, 260, (c, W) => tick(c, W / 2, W / 2, W * 0.55, '#fff')))
  ok.children[0].rotation.x = PI / 2
  ok.children[1].position.z = 0.105
  ok.position.set(0, 1.72, 0.1)
  const g = group(plate(1, 0.8, 0.14, 0.2, C.cream), body, ok)
  g.userData.ok = ok
  return g
}
// A paper roll that feeds out upward and curls back. show(out, gone)
export function receipt(lines, total) {
  const L = 1.75, N = 40
  const geo = new THREE.PlaneGeometry(0.86, L, 1, N)
  const paper = decal(0.86, L, 260, (c, W, H) => {
    round(c, 0, 0, W, H, 0, '#fffdf8')
    text(c, '4TP', W / 2, 52, 54, { align: 'center', weight: 700 })
    lines.forEach((s, i) => { text(c, s, 18, 122 + i * 48, 27, { weight: 500 }); c.fillStyle = '#d9d4e4'; c.fillRect(18, 148 + i * 48, W - 36, 2) })
    text(c, total, W / 2, 312, 54, { align: 'center', weight: 700 })
    for (let i = 0, x = 26; x < W - 30; i++) { const w = 3 + ((i * 7) % 4) * 2; c.fillStyle = C.ink; c.fillRect(x, 362, w, 60); x += w + 5 }
  }, 0.3)
  paper.material.side = THREE.DoubleSide
  paper.geometry = geo
  paper.castShadow = true
  paper.userData.live = true
  const base = group(box(1.1, 0.62, 0.86, 0.14, C.cream, 0, 0.31, 0), box(0.94, 0.05, 0.12, 0.02, C.ink, 0, 0.615, 0.08), box(1.13, 0.07, 0.89, 0.03, C.coral, 0, 0.16, 0))
  const g = group(base, paper)
  const p = geo.attributes.position, uv = geo.attributes.uv
  return {
    group: g,
    show(p1, gone) {
      const len = Math.max(0.001, p1 * L)
      for (let i = 0; i <= N; i++) {
        const s = (1 - i / N) * len // distance out of the slot; row 0 is the free end
        const k = s / L, bend = k * k * 0.75
        for (const j of [0, 1]) { const n = i * 2 + j; p.setXYZ(n, (j ? 0.43 : -0.43), 0.6 + s * Math.cos(bend), 0.08 + s * Math.sin(bend) * 0.8); uv.setY(n, 1 - (len - s) / L) }
      }
      p.needsUpdate = uv.needsUpdate = true
      geo.computeVertexNormals()
      paper.visible = p1 > 0.002 && gone < 1
      paper.position.set(gone * 0.2, gone * 1.6, gone * 0.6)
      paper.scale.setScalar(Math.max(0.0001, 1 - gone))
    },
  }
}
// A paper carrier bag with rope handles.
export function tote(color = C.yellow) {
  const face = decal(0.62, 0.3, 300, (c, W, H) => text(c, '4TP', W / 2, H / 2, 74, { align: 'center', weight: 700 }))
  face.position.set(0, 0.56, 0.381)
  const wall = (w, h, d, x, z) => box(w, h, d, 0.03, color, x, h / 2, z)
  const loop = (z) => tube([[-0.24, 1.02, z], [-0.22, 1.36, z], [0, 1.5, z], [0.22, 1.36, z], [0.24, 1.02, z]], 0.028, C.cream)
  return group(wall(1.12, 1.12, 0.05, 0, 0.35), wall(1.12, 1.12, 0.05, 0, -0.35), wall(0.05, 1.12, 0.7, -0.535, 0), wall(0.05, 1.12, 0.7, 0.535, 0), box(1.1, 0.05, 0.7, 0.02, color, 0, 0.03, 0), box(1.0, 0.03, 0.62, 0.01, '#5a4313', 0, 0.75, 0), loop(0.33), loop(-0.33), face)
}
export function shelf() {
  const g = group(box(3, 3.5, 0.16, 0.08, C.lilac, 0, 1.75, -0.4), box(0.16, 3.5, 0.95, 0.07, C.violet, -1.5, 1.75, 0), box(0.16, 3.5, 0.95, 0.07, C.violet, 1.5, 1.75, 0))
  const tones = [C.coral, C.yellow, C.sky, C.mint, C.pink, C.orange]
  for (let r = 0; r < 3; r++) {
    const y = 0.12 + r * 1.12
    g.add(box(3, 0.13, 0.95, 0.05, C.cream, 0, y, 0), box(3, 0.09, 0.05, 0.02, gold(), 0, y, 0.48))
    for (let i = 0; i < 6; i++) {
      const x = -1.15 + i * 0.46, c = tones[(i * 2 + r * 3) % 6]
      if (r === 1) g.add(cyl(0.17, 0.62, 0.05, c, x, y + 0.06, 0.1), cyl(0.09, 0.14, 0.03, C.cream, x, y + 0.68, 0.1))
      else if (r === 0) g.add(box(0.38, 0.6, 0.5, 0.06, c, x, y + 0.37, 0.08), box(0.39, 0.16, 0.51, 0.02, C.cream, x, y + 0.36, 0.08))
      else g.add(cyl(0.19, 0.42, 0.04, c, x, y + 0.06, 0.1), cyl(0.195, 0.05, 0.02, C.gold, x, y + 0.47, 0.1))
    }
  }
  return g
}
void [TAU, at, ball, card, extrude, glow, pill, ring, steel, tube]

// ---- kitchen ----
export function burger() {
  const seeds = group()
  for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 0.09 + 0.38 * Math.sqrt(i / 26); const s = ball(0.022, C.cream, Math.cos(a) * r, 0.4 * Math.sqrt(1 - (r / 0.62) ** 2) + 0.075, Math.sin(a) * r); s.scale.y = 0.6; seeds.add(s) }
  const top = group(lathe([[0.001, 0], [0.56, 0], [0.62, 0.05], [0.61, 0.15], [0.54, 0.29], [0.4, 0.4], [0.22, 0.46], [0.001, 0.48]], '#e9973e'), seeds)
  const leaf = new THREE.Shape()
  for (let i = 0; i <= 120; i++) { const a = (i / 120) * TAU, r = 0.64 + 0.045 * Math.sin(a * 11); leaf[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r) }
  const salad = extrude(leaf, 0.07, 0.03, '#79c85a'); salad.rotation.x = -PI / 2
  const cheese = plate(1.02, 1.02, 0.07, 0.05, '#ffc93c'); cheese.rotation.z = 0.6
  const list = [cyl(0.6, 0.2, 0.08, '#e9973e'), group(cyl(0.61, 0.2, 0.09, '#6d3a22')), group(cheese), group(salad), group(cyl(0.3, 0.09, 0.03, C.red, 0.24, 0, 0.06), cyl(0.3, 0.09, 0.03, C.red, -0.24, 0.01, -0.06)), top]
  return { list, y: [0, 0.2, 0.39, 0.44, 0.51, 0.58] }
}
export function karak() {
  const cup = group(lathe([[0.001, 0], [0.2, 0], [0.23, 0.03], [0.3, 0.56], [0.285, 0.58], [0.26, 0.55], [0.22, 0.12], [0.001, 0.12]], C.cream), cyl(0.262, 0.03, 0.01, '#c98246', 0, 0.47, 0), ring(0.262, 0.045, C.coral, 0, 0.3, 0))
  cup.children[2].rotation.x = PI / 2
  const handle = ring(0.14, 0.035, C.cream, 0.34, 0.32, 0)
  cup.add(handle)
  return cup
}
export function dish(color = C.cream) { return group(lathe([[0.001, 0], [0.5, 0], [0.62, 0.05], [0.94, 0.15], [0.95, 0.18], [0.9, 0.18], [0.6, 0.09], [0.001, 0.08]], color), Object.assign(ring(0.93, 0.02, gold(), 0, 0.17, 0), {}).rotateX(PI / 2)) }
export function bell() { return group(cyl(0.36, 0.1, 0.04, C.ink), lathe([[0.001, 0.12], [0.35, 0.12], [0.33, 0.16], [0.3, 0.32], [0.2, 0.42], [0.08, 0.46], [0.001, 0.46]], gold()), cyl(0.07, 0.12, 0.04, C.ink, 0, 0.46, 0)) }
export function fries() {
  const g = group(box(0.62, 0.62, 0.4, 0.06, C.red, 0, 0.31, 0), box(0.64, 0.14, 0.42, 0.04, C.cream, 0, 0.3, 0))
  for (let i = 0; i < 13; i++) { const f = box(0.085, 0.62, 0.085, 0.02, C.yellow, -0.24 + (i % 5) * 0.12, 0.72 + ((i * 7) % 4) * 0.05, -0.1 + Math.floor(i / 5) * 0.1); f.rotation.z = ((i * 5) % 7 - 3) * 0.05; g.add(f) }
  return g
}

// ---- the road ----
export function van(color = C.violet) {
  const side = new THREE.Shape()
  side.moveTo(-1.05, 0.2); side.lineTo(1.02, 0.2); side.quadraticCurveTo(1.12, 0.22, 1.12, 0.36); side.lineTo(1.1, 0.62); side.quadraticCurveTo(1.08, 0.74, 0.96, 0.78); side.lineTo(0.72, 1.16); side.quadraticCurveTo(0.66, 1.26, 0.52, 1.26); side.lineTo(-0.95, 1.26); side.quadraticCurveTo(-1.08, 1.26, -1.08, 1.12); side.lineTo(-1.08, 0.3); side.closePath()
  const body = extrude(side, 0.96, 0.07, color, 0, 0, -0.48)
  const glassy = clay('#2c2a44', { roughness: 0.15, clearcoat: 1 })
  const wind = box(0.035, 0.42, 0.74, 0.015, glassy, 0.87, 0.98, 0); wind.rotation.z = 0.56
  const door = (z) => { const s = new THREE.Shape(); s.moveTo(0.2, 0.78); s.lineTo(0.8, 0.78); s.lineTo(0.6, 1.12); s.lineTo(0.2, 1.12); s.closePath(); return extrude(s, 0.03, 0.01, glassy, 0, 0, z) }
  const sign = (z, flip) => { const d = decal(0.92, 0.46, 260, (c, W, H) => { round(c, 0, 0, W, H, 40, '#ffffff'); text(c, '4TP', W / 2, H * 0.54, 78, { align: 'center', weight: 700 }) }); d.position.set(-0.48, 0.8, z); if (flip) d.rotation.y = PI; return d }
  const wheels = [[-0.62, 0.5], [0.66, 0.5], [-0.62, -0.5], [0.66, -0.5]].map(([x, z]) => { const w = group(cyl(0.25, 0.18, 0.05, C.ink), cyl(0.13, 0.2, 0.03, C.cream, 0, -0.01, 0), box(0.2, 0.21, 0.05, 0.01, steel(), 0, 0.1, 0)); w.children.forEach((k) => { k.position.y -= 0.09 }); w.rotation.x = PI / 2; return at(group(w), x, 0.25, z) })
  const g = group(body, box(2.2, 0.12, 1, 0.05, C.cream, 0.01, 0.34, 0), wind, door(0.475), door(-0.505), sign(0.488), sign(-0.488, true), ball(0.08, glow('#ffe9a8', 1.1), 1.1, 0.5, 0.33), ball(0.08, glow('#ffe9a8', 1.1), 1.1, 0.5, -0.33), wheels)
  g.userData.wheels = wheels
  return g
}
export function shop(color, awning, name) {
  const g = group(box(1.5, 1.3, 1.15, 0.09, C.cream, 0, 0.65, 0), box(1.66, 0.2, 1.3, 0.08, color, 0, 1.36, 0), box(0.36, 0.72, 0.05, 0.03, color, -0.42, 0.4, 0.58), box(0.62, 0.46, 0.05, 0.04, clay('#bfe0ff', { roughness: 0.15, clearcoat: 1 }), 0.3, 0.56, 0.58))
  for (let i = 0; i < 6; i++) { const s = box(0.275, 0.05, 0.56, 0.025, i % 2 ? C.cream : awning, -0.69 + i * 0.275, 0.98, 0.76); s.rotation.x = 0.42; g.add(s) }
  if (name) { const d = decal(1.3, 0.3, 260, (c, W, H) => { round(c, 0, 0, W, H, 34, '#ffffff'); text(c, name, W / 2, H * 0.54, 44, { align: 'center', weight: 700 }) }); d.position.set(0, 1.66, 0.62); g.add(box(1.36, 0.36, 0.08, 0.04, C.paper, 0, 1.66, 0.57), d) }
  return g
}
export function pin(color = C.coral) {
  const s = new THREE.Shape(); s.absarc(0, 0.62, 0.34, -0.55, PI + 0.55); s.quadraticCurveTo(-0.12, 0.2, 0, 0); s.quadraticCurveTo(0.12, 0.2, 0.29, 0.44)
  const m = clay(color).clone()
  const dot = decal(0.4, 0.4, 240, (c, W, H, done) => { c.beginPath(); c.arc(W / 2, H / 2, W * 0.48, 0, TAU); c.fillStyle = '#fff'; c.fill(); if (done) tick(c, W / 2, H / 2, W * 0.5, '#1d7a4a') }, 0.5)
  dot.position.set(0, 0.62, 0.125)
  const g = group(extrude(s, 0.24, 0.08, m, 0, 0, -0.12), dot)
  let was
  g.userData.done = (d) => { if (d !== was) { was = d; m.color.set(d ? '#39b56f' : color); dot.userData.paint(d) } }
  return g
}
export function palm(h = 1.5) {
  const g = group(tube([[0, 0, 0], [0.05, h * 0.5, 0], [0.16, h, 0]], 0.075, '#c58a55'))
  for (let i = 0; i < 7; i++) {
    const s = new THREE.Shape(); s.moveTo(0, -0.03); s.quadraticCurveTo(0.45, -0.2, 0.92, 0); s.quadraticCurveTo(0.45, 0.2, 0, 0.03)
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, curveSegments: 12 }), p = geo.attributes.position
    for (let k = 0; k < p.count; k++) { const x = p.getX(k), y = p.getY(k), z = p.getZ(k); p.setXYZ(k, x, 0.22 * Math.sin(x * 2.4) - x * x * 0.62 + z - Math.abs(y) * 0.35, y) }
    geo.computeVertexNormals()
    const leaf = mesh(geo, i % 2 ? '#5fbf6b' : '#48a95c', 0.16, h, 0); leaf.rotation.y = (i / 7) * TAU + 0.2; g.add(leaf)
  }
  g.add(ball(0.09, C.brown, 0.24, h - 0.1, 0.07), ball(0.09, C.brown, 0.1, h - 0.11, 0.09))
  return g
}

// ---- phones ----
// A phone in four layers that can slide apart along z. Its face looks down +z.
export function phone(screenDraw) {
  const W = 1.62, H = 3.2
  const shellBack = group(slab(W, H, 0.12, 0.3, C.violet), slab(0.72, 0.8, 0.1, 0.2, '#7a5fd0', -0.34, 1.05, -0.06), ...[[-0.5, 1.22], [-0.18, 1.22], [-0.5, 0.88]].map(([x, y]) => { const c = group(cyl(0.14, 0.1, 0.03, C.ink), cyl(0.07, 0.11, 0.02, clay('#4a6bd0', { roughness: 0.1, clearcoat: 1 }))); c.rotation.x = -PI / 2; return at(c, x, y, -0.04) }))
  const chips = [[-0.38, 1.0, 0.5, 0.42, '#1f4d3a'], [0.3, 0.75, 0.44, 0.5, '#245c45'], [-0.36, 0.42, 0.34, 0.3, C.ink], [0.34, 0.2, 0.3, 0.3, C.ink]]
  const board = group(slab(W - 0.24, 1.55, 0.07, 0.12, '#2f8f63', 0, 0.62, 0), ...chips.map(([x, y, w, h, c]) => slab(w, h, 0.07, 0.04, c, x, y, 0.07)), ...Array.from({ length: 12 }, (_, i) => box(0.07, 0.12, 0.05, 0.01, gold(), -0.55 + i * 0.1, -0.05, 0.08)), slab(W - 0.5, 0.18, 0.06, 0.05, gold(), 0, -1.4, 0))
  const cellFace = decal(0.9, 0.3, 240, (c, w, h) => text(c, '5,000 mAh', w / 2, h / 2, 44, { align: 'center', color: '#fff' })); cellFace.position.set(0, -0.62, 0.145)
  const cell = group(slab(W - 0.36, 1.05, 0.14, 0.1, '#3c3750', 0, -0.72, 0), slab(W - 0.36, 0.12, 0.15, 0.05, C.coral, 0, -0.24, 0), cellFace)
  const face = decal(W - 0.14, H - 0.14, 260, screenDraw, 0.75); face.position.z = 0.107
  const front = group(slab(W, H, 0.1, 0.3, C.ink), face)
  const g = group(shellBack, board, cell, front)
  g.userData.layers = [shellBack, board, cell, front]
  g.userData.face = face
  return g
}
export function phoneBox() {
  const f = decal(1.5, 0.9, 260, (c, W, H) => {
    round(c, 0, 0, W, H, 24, '#ffffff')
    text(c, 'IMEI', 24, 40, 34, { weight: 700 })
    for (let i = 0, x = 24; x < W - 30; i++) { const w = 4 + ((i * 7) % 5) * 2; c.fillStyle = C.ink; c.fillRect(x, 66, w, 92); x += w + 6 }
    text(c, '490154203237518', W / 2, 196, 38, { align: 'center', weight: 600 })
  })
  f.position.set(0, 0.62, 0.606)
  return group(box(1.9, 1.05, 1.2, 0.08, C.cream, 0, 0.525, 0), box(1.96, 0.36, 1.26, 0.08, C.pink, 0, 1.2, 0), f)
}
export function shield() {
  const s = new THREE.Shape(); s.moveTo(0, 0.62); s.quadraticCurveTo(0.3, 0.46, 0.55, 0.42); s.quadraticCurveTo(0.58, -0.3, 0, -0.66); s.quadraticCurveTo(-0.58, -0.3, -0.55, 0.42); s.quadraticCurveTo(-0.3, 0.46, 0, 0.62)
  const d = decal(0.7, 0.7, 260, (c, W) => tick(c, W / 2, W / 2, W * 0.62, '#ffffff'), 0.5); d.position.z = 0.215
  const rim = extrude(s, 0.12, 0.04, gold(), 0, 0, 0); rim.scale.set(1.12, 1.12, 1)
  return group(rim, extrude(s, 0.2, 0.07, '#2fa868', 0, 0, 0), d)
}

// ---- building site ----
export function floorBlock(i, top) {
  const w = 2.5, d = 1.9, h = 0.72, g = group(plate(w + 0.22, d + 0.22, 0.13, 0.1, C.cream, 0, 0, 0), box(w, h - 0.1, d, 0.05, i % 2 ? '#ffd98a' : C.peach, 0, 0.13 + (h - 0.13) / 2, 0))
  const pane = clay('#8fc4ff', { roughness: 0.15, clearcoat: 1 })
  for (const x of [-0.84, -0.28, 0.28, 0.84]) g.add(box(0.38, 0.4, 0.06, 0.03, C.paper, x, 0.43, d / 2), box(0.29, 0.31, 0.07, 0.02, pane, x, 0.43, d / 2 + 0.01))
  for (const z of [-0.5, 0.1, 0.7 - 0.1]) for (const s of [-1, 1]) g.add(box(0.06, 0.4, 0.36, 0.03, C.paper, (s * w) / 2, 0.43, z), box(0.07, 0.31, 0.27, 0.02, pane, s * (w / 2 + 0.01), 0.43, z))
  if (top) g.add(plate(w + 0.26, d + 0.26, 0.14, 0.12, C.violet, 0, h, 0), box(0.6, 0.34, 0.5, 0.06, C.cream, 0.6, h + 0.28, -0.3), cyl(0.05, 0.9, 0.02, steel(), -0.8, h + 0.1, -0.4))
  return g
}
const lattice = (len, w, m) => {
  const g = group(...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => box(0.055, len, 0.055, 0.015, m, (a * w) / 2, len / 2, (b * w) / 2)))
  const n = Math.round(len / (w * 1.15))
  for (let i = 0; i < n; i++) for (const [z, x] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const b = box(0.035, w * 1.5, 0.035, 0.01, m, (x * w) / 2, ((i + 0.5) / n) * len, (z * w) / 2); if (z) b.rotation.z = (i % 2 ? 1 : -1) * 0.72; else b.rotation.x = (i % 2 ? 1 : -1) * 0.72; g.add(b) }
  return g
}
export function crane(h = 5.1, reach = 3.6) {
  const y = clay(C.orange), jib = lattice(reach, 0.32, y); jib.rotation.z = -PI / 2
  const tail = lattice(1.3, 0.32, y); tail.rotation.z = PI / 2
  const cable = mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 8), C.ink), trolley = box(0.36, 0.14, 0.4, 0.04, C.ink, 0, -0.2, 0)
  const hook = group(box(0.2, 0.2, 0.2, 0.05, C.ink, 0, 0, 0))
  const arm = group(jib, tail, box(0.7, 0.5, 0.5, 0.08, '#8b86a0', -1.15, -0.2, 0), box(0.46, 0.56, 0.5, 0.1, C.cream, 0.1, -0.38, 0.38), box(0.3, 0.26, 0.05, 0.02, clay('#2c2a44', { roughness: 0.1 }), 0.12, -0.3, 0.64), box(0.08, 0.95, 0.08, 0.02, y, 0, 0.5, 0), tube([[0, 0.95, 0], [reach * 0.62, 0.14, 0]], 0.018, C.ink), tube([[0, 0.95, 0], [-1.1, 0.14, 0]], 0.018, C.ink), trolley, cable, hook)
  arm.position.y = h
  const g = group(plate(1.1, 1.1, 0.24, 0.14, '#b9b4c9'), lattice(h, 0.4, y), arm)
  g.userData.arm = arm
  // Put the hook `out` along the arm and `down` below it.
  g.userData.hook = (o, down) => { trolley.position.x = o; cable.position.set(o, -0.25 - down / 2, 0); cable.scale.y = Math.max(0.01, down); hook.position.set(o, -0.3 - down, 0) }
  return g
}

// ---- warehouse ----
export function rack(cols = 3, rows = 3) {
  const g = group(), w = cols * 1.3
  for (let c = 0; c <= cols; c++) for (const z of [-0.5, 0.5]) g.add(box(0.1, rows * 1.12 + 0.2, 0.1, 0.03, C.violet, -w / 2 + c * 1.3, (rows * 1.12 + 0.2) / 2, z))
  for (let r = 0; r < rows; r++) for (const z of [-0.5, 0.5]) g.add(box(w + 0.1, 0.13, 0.09, 0.03, C.orange, 0, 0.16 + r * 1.12, z))
  for (let r = 0; r < rows; r++) g.add(box(w, 0.05, 1, 0.02, C.cream, 0, 0.21 + r * 1.12, 0))
  return g
}
export function forklift() {
  const wheels = [[-0.62, 0.4], [0.42, 0.4], [-0.62, -0.4], [0.42, -0.4]].map(([x, z]) => { const w = group(cyl(0.24, 0.2, 0.05, C.ink, 0, -0.1, 0), cyl(0.12, 0.22, 0.03, C.yellow, 0, -0.11, 0), box(0.18, 0.225, 0.05, 0.01, C.ink, 0, 0, 0)); w.rotation.x = PI / 2; return at(group(w), x, 0.24, z) })
  const forks = group(box(0.1, 0.5, 0.86, 0.03, steel(), 0, 0.28, 0), box(1.0, 0.07, 0.14, 0.02, steel(), 0.52, 0.05, 0.24), box(1.0, 0.07, 0.14, 0.02, steel(), 0.52, 0.05, -0.24))
  forks.position.x = 0.92
  const mast = group(box(0.1, 2.5, 0.12, 0.03, C.ink, 0.82, 1.3, 0.34), box(0.1, 2.5, 0.12, 0.03, C.ink, 0.82, 1.3, -0.34), box(0.1, 0.1, 0.8, 0.03, C.ink, 0.82, 2.5, 0))
  const cage = [[-0.62, 0.38], [0.38, 0.38], [-0.62, -0.38], [0.38, -0.38]].map(([x, z]) => box(0.07, 1.15, 0.07, 0.02, C.ink, x, 1.45, z))
  const driver = group(pill(0.2, 0.24, C.violet, -0.2, 1.05, 0), ball(0.2, '#e9b58c', -0.18, 1.52, 0), lathe([[0.23, 0], [0.22, 0.06], [0.16, 0.17], [0.001, 0.22]], C.yellow, -0.18, 1.55, 0))
  const g = group(box(1.5, 0.52, 0.86, 0.16, C.coral, -0.12, 0.56, 0), box(0.5, 0.5, 0.82, 0.16, C.coral, -0.66, 0.95, 0), box(0.4, 0.14, 0.5, 0.05, C.ink, -0.2, 0.86, 0), cage, box(1.18, 0.09, 0.92, 0.04, C.coral, -0.12, 2.05, 0), mast, forks, driver, wheels)
  g.userData = { forks, wheels }
  return g
}

// ---- books and money ----
const bright = () => clay('#ffc64f', { metalness: 0.4, roughness: 0.3, clearcoat: 0.3 })
export const coin = (m = bright()) => group(cyl(0.34, 0.11, 0.035, m), cyl(0.25, 0.125, 0.02, clay('#ffdc8a', { metalness: 0.3, roughness: 0.35 }), 0, -0.0075, 0))
export function scales() {
  const beam = group(box(4.2, 0.14, 0.16, 0.06, gold()), ball(0.17, C.coral, 0, 0, 0))
  const pan = () => group(...[0, 1, 2].map((i) => { const a = (i / 3) * TAU + 0.5; return tube([[0, 0, 0], [Math.cos(a) * 0.72, -1.3, Math.sin(a) * 0.72]], 0.018, C.ink, false, 4) }), lathe([[0.001, -1.46], [0.5, -1.42], [0.8, -1.28], [0.8, -1.24], [0.5, -1.35], [0.001, -1.38]], C.violet), ring(0.8, 0.028, gold(), 0, -1.26, 0).rotateX(PI / 2))
  const l = pan(), r = pan()
  beam.position.y = 2.95
  const g = group(cyl(0.85, 0.2, 0.08, C.violet), cyl(0.16, 2.75, 0.05, C.lilac, 0, 0.18, 0, 0.1), ring(0.83, 0.03, gold(), 0, 0.1, 0).rotateX(PI / 2), beam, l, r)
  // Positive tilt puts the left pan down.
  g.userData.tilt = (a) => { beam.rotation.z = a; for (const [p, s] of [[l, -1], [r, 1]]) p.position.set(Math.cos(a) * 2.02 * s, 2.95 + Math.sin(a) * 2.02 * s, 0) }
  g.userData.pans = [l, r]
  return g
}
export function ledger(color = C.violet) {
  const f = decal(1.3, 0.6, 260, (c, W, H) => { text(c, 'Books', W / 2, H * 0.36, 78, { align: 'center', color: '#fff', face: 'Outfit' }); text(c, '2026', W / 2, H * 0.78, 40, { align: 'center', color: '#e9e0ff' }) })
  f.rotation.x = -PI / 2; f.position.set(0.08, 0.565, 0)
  return group(box(2, 0.1, 2.5, 0.05, color, 0, 0.05, 0), box(1.86, 0.42, 2.34, 0.04, C.paper, 0.05, 0.28, 0), box(2, 0.1, 2.5, 0.05, color, 0, 0.51, 0), box(0.14, 0.56, 2.5, 0.06, color, -0.95, 0.28, 0), box(0.2, 0.02, 1, 0.01, C.coral, 0.55, 0.28, 1.4), f)
}

// ---- typing centre ----
export function idCard() {
  const f = decal(2.2, 1.36, 260, (c, W, H) => {
    const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#fff7ea'); g.addColorStop(1, '#ffe2c4'); round(c, 0, 0, W, H, 34, g)
    c.fillStyle = '#2f9e63'; c.fillRect(0, 0, W, 16); text(c, 'SAMPLE ID CARD', 32, 58, 32, { weight: 700, color: '#7a4b12' })
    round(c, 32, 96, 150, 196, 18, '#d8ccf5'); c.fillStyle = '#6b4fc4'; c.beginPath(); c.arc(107, 162, 36, 0, 7); c.fill(); c.beginPath(); c.ellipse(107, 262, 60, 52, 0, PI, TAU); c.fill()
    ;[['Name', 'Sample Customer'], ['Number', '784-0000-0000'], ['Expires', '14 Jan 2027']].forEach(([a, b], i) => { text(c, a, 212, 112 + i * 70, 23, { weight: 500, color: '#8a6a45' }); text(c, b, 212, 140 + i * 70, 31, { weight: 650 }) })
    round(c, W - 118, 36, 82, 62, 12, '#e8b54c')
  }, 0.35)
  f.position.z = 0.066
  return group(slab(2.24, 1.4, 0.06, 0.13, C.cream, 0, 0, 0, 0.02), f)
}
export function stamp() {
  const handle = group(lathe([[0.001, 0], [0.16, 0], [0.13, 0.2], [0.12, 0.5], [0.2, 0.68], [0.26, 0.86], [0.2, 1.06], [0.001, 1.12]], C.coral, 0, 0.4, 0), box(1.0, 0.3, 0.7, 0.09, C.coral, 0, 0.27, 0), box(1.04, 0.07, 0.74, 0.02, gold(), 0, 0.2, 0), box(0.92, 0.12, 0.62, 0.02, C.ink, 0, 0.06, 0))
  return handle
}
export function passport(color = '#8d2f45') {
  const f = decal(1.0, 1.3, 260, (c, W, H) => { text(c, 'PASSPORT', W / 2, H * 0.2, 38, { align: 'center', weight: 700, color: '#f2cf7c', track: 0.06 }); c.strokeStyle = '#f2cf7c'; c.lineWidth = 9; c.beginPath(); c.arc(W / 2, H * 0.52, 62, 0, 7); c.stroke(); c.beginPath(); c.arc(W / 2, H * 0.52, 26, 0, 7); c.stroke(); round(c, W / 2 - 34, H * 0.82, 68, 30, 6, '#f2cf7c') })
  f.position.z = 0.155
  return group(slab(1.1, 1.5, 0.15, 0.1, color, 0, 0, 0, 0.03), box(1.02, 1.42, 0.09, 0.02, C.paper, 0.05, 0, 0.075), f)
}

// ---- BYTE and friends ----
export function robot() {
  const body = clay('#c3b1f2'), face = clay('#1d1830', { roughness: 0.15, clearcoat: 1 })
  const eye = (x) => { const s = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.042, 12, 30, PI), glow('#fff6ea', 1)); s.position.set(x, 1.98, 0.86); return s }
  const head = group(box(2.05, 1.5, 1.5, 0.62, body, 0, 2.02, 0), box(1.62, 1.02, 0.5, 0.42, face, 0, 2.0, 0.58), eye(-0.34), eye(0.34), cyl(0.28, 0.16, 0.06, '#e79cf0', 0, 0, 0), cyl(0.28, 0.16, 0.06, '#e79cf0', 0, 0, 0), cyl(0.1, 0.12, 0.03, gold(), 0, 2.72, 0), cyl(0.045, 0.34, 0.02, C.cream, 0, 2.8, 0), ball(0.17, '#f7a3e6', 0, 3.24, 0))
  head.children[4].rotation.z = PI / 2; head.children[4].position.set(-1.0, 2.0, 0); head.children[5].rotation.z = -PI / 2; head.children[5].position.set(1.0, 2.0, 0)
  const arm = () => group(pill(0.17, 0.42, body, 0, -0.34, 0), ball(0.21, '#e79cf0', 0, -0.7, 0))
  const la = at(arm(), -0.78, 1.18, 0.05), ra = at(arm(), 0.78, 1.18, 0.05)
  const legs = [-0.32, 0.32].map((x) => group(pill(0.19, 0.16, body, x, 0.3, 0), box(0.42, 0.22, 0.56, 0.11, '#e79cf0', x, 0.11, 0.08)))
  const g = group(box(1.3, 1.0, 1.0, 0.4, body, 0, 0.92, 0), slab(0.7, 0.36, 0.07, 0.15, C.cream, 0, 0.92, 0.47), ...[-0.18, 0, 0.18].map((x) => ball(0.045, '#e79cf0', x, 0.92, 0.55)), head, la, ra, legs)
  Object.assign(g.userData, { head, la, ra })
  return g
}
export function person(shirt, skin = '#eab48e', hair = C.ink) {
  return group(lathe([[0.001, 0], [0.42, 0], [0.44, 0.08], [0.4, 0.4], [0.24, 0.66], [0.001, 0.72]], shirt), ball(0.29, skin, 0, 0.95, 0), lathe([[0.3, 0], [0.31, 0.08], [0.25, 0.22], [0.12, 0.31], [0.001, 0.33]], hair, 0, 0.96, -0.03))
}
export function plug(color) {
  return group(box(0.72, 0.62, 0.62, 0.17, color), box(0.2, 0.44, 0.44, 0.08, C.cream, 0.42, 0, 0), box(0.34, 0.09, 0.09, 0.03, gold(), 0.64, 0, 0.12), box(0.34, 0.09, 0.09, 0.03, gold(), 0.64, 0, -0.12), cyl(0.1, 0.22, 0.03, C.ink, -0.36, 0, 0).rotateZ(PI / 2))
}
export function brick(w, color, studs = 2) {
  const g = group(box(w, 0.62, 0.9, 0.06, color, 0, 0.31, 0))
  for (let i = 0; i < studs; i++) for (const z of [-0.21, 0.21]) g.add(cyl(0.14, 0.13, 0.03, color, (i - (studs - 1) / 2) * (w / studs), 0.61, z))
  return g
}
