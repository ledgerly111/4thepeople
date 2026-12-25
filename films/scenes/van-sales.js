// Van sales: the van leaves the warehouse, stops at three shops, a box goes in at each, and comes home.
import { C, PI, TAU, TONE, TOP, THREE, appBar, at, box, bump, chip, clay, cyl, ease, gold, group, mesh, mix, money, out, plate, round, seg, set, tablet, text, tick, tube, visit, wave } from '../kit.js'
import { crate, palm, pin, shop, van } from '../parts.js'

const T = 9
// When the van stands still, and where on the loop (0..1 of the road).
const STOPS = [{ name: 'Al Madina Grocery', sale: 640, note: 'Cash' }, { name: 'Corner Cafeteria', sale: 385, note: 'Credit' }, { name: 'Sunrise Market', sale: 1120, note: 'Cash' }]
const HALT = [1.5, 3.6, 5.7]

export default {
  seconds: T,
  build(stage) {
    const { scene, square } = stage
    set(stage, TONE.sky, { w: square ? 8.4 : 11.2, d: square ? 6.4 : 6, r: 2.4, plinth: '#bfe8a8' })
    // The road: a rounded loop, driven towards the right along the front.
    const rx = square ? 3.15 : 4.3, rz = square ? 1.9 : 1.72, zc = square ? 0.75 : 0.75
    const pts = Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * TAU, c = Math.cos(a), s = Math.sin(a), e = 0.62; return new THREE.Vector3(Math.sign(c) * Math.abs(c) ** e * rx, 0, zc - Math.sign(s) * Math.abs(s) ** e * rz) })
    const path = new THREE.CatmullRomCurve3(pts, true)
    const strip = (w, y, color) => { const N = 240, pos = [], idx = [], uv = []; for (let i = 0; i <= N; i++) { const p = path.getPointAt((i / N) % 1), d = path.getTangentAt((i / N) % 1), nx = -d.z, nz = d.x; pos.push(p.x + nx * w, y, p.z + nz * w, p.x - nx * w, y, p.z - nz * w); uv.push(0, i, 1, i); if (i < N) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3) } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const m = mesh(g, clay(color, { side: THREE.DoubleSide, roughness: 0.8 })); m.castShadow = false; return m }
    scene.add(strip(0.74, TOP + 0.012, C.cream), strip(0.64, TOP + 0.02, '#5a5570'))
    for (let i = 0; i < 40; i++) { const p = path.getPointAt(i / 40), d = path.getTangentAt(i / 40), m = box(0.26, 0.012, 0.06, 0.005, C.cream, p.x, TOP + 0.028, p.z); m.rotation.y = Math.atan2(-d.z, d.x); m.castShadow = false; scene.add(m) }

    // Shops stand inside and behind the loop; the van stops beside each.
    const near = (x, z) => { let best = 0, far = 1e9; for (let i = 0; i < 600; i++) { const p = path.getPointAt(i / 600), d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < far) { far = d; best = i / 600 } } return best }
    const places = square
      ? [{ shop: [-2.2, 0.55, 0.0], stop: [-2.1, 2.7] }, { shop: [0, 0.55, 0], stop: [0, 2.7] }, { shop: [2.2, 0.55, 0], stop: [2.1, 2.7] }]
      : [{ shop: [-2.75, 0.62, 0.0], stop: [-2.7, 2.6] }, { shop: [0, 0.62, 0], stop: [0, 2.6] }, { shop: [2.75, 0.62, 0], stop: [2.7, 2.6] }]
    const looks = [[C.coral, C.coral, 'Grocery'], [C.pink, '#f76fc6', 'Cafeteria'], [C.yellow, C.orange, 'Market']]
    const homeAt = near(square ? -rx : -rx, zc - 0.4)
    const shops = places.map(({ shop: [x, z], stop }, i) => { const s = at(shop(...looks[i]), x, TOP, z); s.scale.setScalar(square ? 0.94 : 1.1); const p = at(pin(), x + 0.02, TOP + (square ? 1.86 : 2.12), z + 0.1); scene.add(s, p); return { s, p, at: near(...stop), x, z } })
    const pack = shops.map(() => { const c = crate(C.orange, 0.42); scene.add(c); return c })
    const tags = STOPS.map((s) => chip(`+${money(s.sale, 0)}`, { color: C.ink, ink: '#fff', size: 0.33 }))
    scene.add(...tags)
    const car = van()
    const nose = group(car); scene.add(nose)
    car.scale.setScalar(square ? 0.8 : 0.92)
    for (const [x, z, h] of square ? [[-3.5, 3.05, 0.8], [3.5, 2.95, 0.9]] : [[-5.0, 2.3, 1.2], [5.05, 2.1, 1.35], [-1.38, 0.3, 1.1], [1.4, 0.35, 1.2]]) scene.add(at(palm(h), x, TOP, z, x))

    const board = tablet(stage, square ? 5.4 : 5.2, square ? 3.3 : 3.15, (g, t, H) => {
      const done = HALT.filter((h) => t > h + 0.75).length, fade = 1 - seg(t, T - 0.4, T - 0.08)
      appBar(g, 'My route', done === 3 ? 'Back at base' : `Stop ${done + 1} of 3`, done === 3 ? 'ok' : 'info')
      const sold = STOPS.reduce((a, s, i) => a + s.sale * out(seg(t, HALT[i] + 0.75, HALT[i] + 1.3)), 0) * fade
      STOPS.forEach((s, i) => {
        const y = 188 + i * 88, on = t > HALT[i] + 0.75 && fade > 0.5
        g.beginPath(); g.arc(76, y, 28, 0, 7); g.fillStyle = on ? '#2f9e63' : '#ece8f5'; g.fill()
        if (on) tick(g, 76, y, 28, '#fff'); else text(g, String(i + 1), 76, y + 1, 32, { align: 'center', weight: 700 })
        text(g, s.name, 126, y, 42, { weight: 550 })
        g.globalAlpha = on ? 1 : 0.35; text(g, on ? money(s.sale, 0) : '–', 950, y, 42, { align: 'right', weight: 700 }); g.globalAlpha = 1
      })
      round(g, 32, H - 170, 936, 140, 44, done === 3 ? '#1d7a4a' : '#2560ad')
      text(g, 'Collected', 80, H - 98, 48, { color: '#fff' }); text(g, `AED ${money(sold, 0)}`, 920, H - 96, 78, { color: '#fff', align: 'right', face: 'Outfit', track: -0.02 })
    })
    scene.add(at(board, 0, square ? 4.5 : 4.15, -1.75, 0))
    board.rotation.x = -0.09

    const base = homeAt
    const lap = shops.map((s) => { let d = s.at - base; if (d < 0) d += 1; return d })
    const forward = lap[0] < lap[2]
    const legs = forward ? lap : lap.map((d) => 1 - d)
    const where = (t) => {
      const keys = [[0, 0], [HALT[0], legs[0]], [HALT[0] + 0.95, legs[0]], [HALT[1], legs[1]], [HALT[1] + 0.95, legs[1]], [HALT[2], legs[2]], [HALT[2] + 0.95, legs[2]], [T, 1]]
      for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) return mix(keys[i - 1][1], keys[i][1], i === 1 ? 1 - (1 - seg(t, 0, keys[1][0])) ** 1.8 : i === 7 ? seg(t, keys[6][0], T) ** 1.8 : ease2(seg(t, keys[i - 1][0], keys[i][0])))
      return 1
    }
    const length = path.getLength()

    return (t) => {
      const v = stage.view
      Object.assign(v, square ? { at: [0, 2.75, 0.2], far: 21.4, lift: 0.42 } : { at: [0, 2.62, 0.2], far: 18.8, lift: 0.38 })
      v.turn = 0.15 * wave(t, T); v.lift += 0.035 * wave(t, T, 1, 1.2)
      const d = where(t), u = ((forward ? base + d : base - d) % 1 + 1) % 1
      const p = path.getPointAt(u), g = path.getTangentAt(u), s = forward ? 1 : -1
      nose.position.set(p.x, TOP + 0.02 + 0.012 * Math.sin(t * 24), p.z)
      nose.rotation.y = Math.atan2(-g.z * s, g.x * s)
      const k = (where(Math.min(T, t + 0.02)) - where(Math.max(0, t - 0.02))) / 0.04
      car.rotation.z = (where(Math.min(T, t + 0.12)) + where(Math.max(0, t - 0.12)) - 2 * d) * -1.2
      car.userData.wheels.forEach((w) => { w.rotation.z = (-d * length) / 0.23 })
      void k
      shops.forEach(({ p: pn, x, z, s: house }, i) => {
        const h = HALT[i] + 0.1, q = ease2(seg(t, h, h + 0.62)), stop = path.getPointAt(shops[i].at)
        pack[i].visible = t > h && t < h + 0.64
        pack[i].position.set(mix(stop.x, x, q), TOP + 0.75 + Math.sin(q * PI) * 1.1 - q * 0.35, mix(stop.z - 0.2, z + 0.75, q)); pack[i].rotation.set(-q * 2, q * 1.2, 0)
        pn.userData.done(t > h + 0.62 && t < T - 0.25)
        pn.position.y = TOP + (square ? 1.86 : 2.12) + 0.06 * wave(t, T, 3, i * 1.6) + bump(t, h + 0.62, 0.5) * 0.34
        pn.rotation.y = ease(seg(t, h + 0.6, h + 1.2)) * TAU + (t > T - 0.5 ? ease(seg(t, T - 0.5, T)) * TAU : 0)
        const b = 1 + 0.06 * bump(t, h + 0.6, 0.35); house.scale.setScalar((square ? 0.94 : 1.1) * b)
        at(tags[i], x + (square ? 0 : 0.1), TOP + (square ? 1.3 : 1.45) + out(seg(t, h + 0.6, h + 1.4)) * 0.4, z + 2.0); tags[i].scale.setScalar(visit(t, h + 0.62, h + 1.55)); tags[i].visible = t > h + 0.62 && t < h + 1.95
      })
    }
  },
}
const ease2 = (p) => p * p * (3 - 2 * p)
void [box, cyl, gold, plate, tube]
