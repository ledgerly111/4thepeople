// "Good morning": the dashboard as a thing you could touch. It greets one business after the other,
// and everything on it, from the figures to the model on the stand, changes with the business.
import { MORNING } from '../../src/data/films.js'
import { C, PI, THREE, TOP, at, box, clay, clamp, cyl, decal, ease, gold, group, logo, mix, out, plate, pop, ring, round, seg, slab, text, wave } from '../kit.js'
import { burger, coin, crate, dish, floorBlock, karak, ledger, palm, passport, phone, shield, stamp, tote, van, bag, bottles } from '../parts.js'

const { each, shows } = MORNING
const N = shows.length, T = each * N

// What stands on the round stand for each business, about two units high.
const MODELS = {
  retail: () => group(at(tote(), 0, 0, 0.1).translateY(0), at(scaled(bag(), 0.72), -0.72, 0, 0.35, 0.3), at(scaled(bottles(), 0.62), 0.78, 0, 0.4, -0.3)),
  restaurant: () => { const b = burger(); b.list.forEach((p, i) => { p.position.y = b.y[i] }); return group(scaled(dish(), 1.15), scaled(at(group(b.list), 0, 0.12, 0), 1.35), at(scaled(karak(), 0.95), 0.95, 0, 0.72)) },
  'van-sales': () => scaled(van(), 1.05),
  construction: () => group(scaled(group([0, 1, 2].map((i) => at(floorBlock(i, i === 2), 0, i * 0.72, 0))), 0.72), at(palm(0.95), 1.12, 0, 0.55)),
  'typing-center-erp': () => { const p = passport(); p.rotation.set(-0.16, 0.35, 0.06); return group(at(p, -0.42, 0.82, -0.05), at(scaled(stamp(), 0.95), 0.62, 0, 0.42)) },
  'mobile-shops': () => { const p = phone(homeScreen); p.userData.layers.forEach((l, i) => { l.position.z = [0, 0.05, 0.05, 0.12][i] }); p.rotation.set(-0.08, -0.3, 0.05); return group(at(scaled(p, 0.68), -0.15, 1.12, 0), at(scaled(shield(), 0.62), 0.72, 0.62, 0.55)) },
  warehouse: () => group(at(crate(C.orange), -0.52, 0, 0, 0.1), at(crate(C.violet), 0.62, 0, 0.1, -0.12), at(crate(C.pink, 0.95), 0.02, 0.8, 0, 0.25)),
  books: () => group(at(scaled(ledger(), 0.72), 0, 0, -0.1, 0.35), ...[0, 1, 2, 3, 4].map((i) => at(coin(), 0.9, i * 0.115, 0.75, i)), ...[0, 1].map((i) => at(coin(), 0.2, i * 0.115, 1.05, i)), at(coin(), -0.1, 0.45, 0)),
}
const scaled = (o, s) => { o.scale.multiplyScalar(s); return o }
const homeScreen = (c, W, H) => { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#ffb5ea'); g.addColorStop(0.5, '#9f86f0'); g.addColorStop(1, '#6fb0ff'); round(c, 0, 0, W, H, 62, g); text(c, '9:41', W / 2, H * 0.26, 110, { align: 'center', color: '#fff', face: 'Outfit' }) }

export default {
  seconds: T,
  build(stage) {
    const { scene, shape } = stage
    const square = shape === 'square'
    // Floor and plinth take the colour of the business.
    const tones = shows.map((s) => new THREE.Color(s.tone))
    const floorMat = new THREE.MeshLambertMaterial({ color: tones[0].clone(), emissive: tones[0].clone(), emissiveIntensity: 0.16 })
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), floorMat); ground.rotation.x = -PI / 2; ground.receiveShadow = true; ground.userData.live = true
    scene.background = tones[0].clone(); scene.fog = new THREE.Fog(tones[0].clone(), square ? 25 : 22, 46)
    scene.add(ground)
    const pw = square ? 7.9 : 11.4, pd = 4.6
    scene.add(plate(pw, pd, TOP, 1.5, C.cream, 0, 0, 0.5, 0.12), plate(pw + 0.05, pd + 0.05, 0.07, 1.5, gold(), 0, 0.2, 0.5, 0.03))

    // The board: everything below is placed on its face.
    const W = square ? 7 : 9.6, H = square ? 5.85 : 4.9
    const board = group(slab(W, H, 0.34, 0.5, C.violet, 0, 0, -0.34, 0.12), slab(W - 0.3, H - 0.3, 0.1, 0.38, '#f4f1fb', 0, 0, -0.06, 0.04), slab(W + 0.06, H + 0.06, 0.08, 0.52, gold(), 0, 0, -0.22, 0.03))
    board.rotation.x = -0.12
    at(board, 0, TOP + H / 2 - 0.02, -0.55)
    scene.add(board)

    // A card that turns over when its words change
    const flips = []
    const flip = (x, y, w, h, draw, { delay = 0, color = C.paper, r = 0.26 } = {}) => {
      const face = decal(w - 0.03, h - 0.03, 190, (g, a, b, i = 0, p = 1) => draw(g, a, b, shows[i], p), 0.42)
      face.position.z = 0.184
      const back = slab(w, h, 0.18, r, color), one = group(back, face)
      at(one, x, y, 0.1); board.add(one)
      flips.push({ one, face, delay, was: '' })
      return one
    }
    const L = -W / 2 + 0.38, top = H / 2 - 0.36
    const hw = square ? 6.24 : 4.6
    flip(L + hw / 2, top - 0.6, hw, 1.2, (g, w, h, s) => { logo(g, w - 158, 30, 124); text(g, 'Good morning,', 40, h * 0.3, 44, { weight: 500, color: '#5a5568' }); text(g, s.name, 36, h * 0.68, 92, { face: 'Outfit', color: C.deep, track: -0.025 }) })
    const kw = square ? 2.0 : 1.86
    for (let k = 0; k < 3; k++) flip(L + kw / 2 + k * (kw + 0.14), top - 1.94, kw, 1.12, (g, w, h, s, p) => { const [name, v] = s.kpis[k]; text(g, name, 30, h * 0.27, 33, { weight: 550, color: k === 2 ? '#d9d4e8' : '#5a5568' }); const n = Math.round(v * p); text(g, n >= 100000 ? `${Math.round(n / 1000)}k` : n.toLocaleString('en-US'), 28, h * 0.67, 88, { face: 'Outfit', track: -0.03, color: k === 2 ? '#fff' : C.ink }) }, { delay: 0.07 + k * 0.07, color: k === 2 ? C.ink : C.paper })

    // Columns that stand off the board and grow from one business to the next
    const cw = square ? 6.24 : 5.86, chx = L + cw / 2, chH = square ? 2.12 : 1.62, chy = -H / 2 + 0.36 + chH / 2
    board.add(slab(cw, chH, 0.12, 0.26, C.paper, chx, chy, 0.05))
    const accent = clay('#8f74e0').clone(), soft = clay('#d9ccf7')
    const bars = Array.from({ length: 7 }, (_, i) => { const b = group(box(0.48, 1, 0.44, 0.16, i === 6 ? C.ink : i % 2 ? soft : accent, 0, 0.5, 0)); at(b, L + 0.52 + i * ((cw - 1.04) / 6), chy - chH / 2 + 0.2, 0.36); board.add(b); return b })

    // The stand, and the model that jumps on to it
    const sx = square ? 2.12 : 3.15
    const stand = group(cyl(square ? 1.12 : 1.55, 0.3, 0.1, C.paper), ring(square ? 1.1 : 1.53, 0.04, gold(), 0, 0.16, 0).rotateX(PI / 2))
    at(stand, sx, TOP, square ? 1.7 : 1.05); scene.add(stand)
    const models = shows.map((s) => { const m = group(MODELS[s.slug]()); scene.add(m); return m })
    if (!square) { // share of cash, card and the rest, as a ring of colour above the stand
      flip(W / 2 - 0.38 - 1.28, top - 0.86, 2.56, 1.72, (g, w, h, s) => { s.split.forEach(([n, v], i) => { const y = 40 + i * 100; text(g, n, 28, y, 34, { weight: 600 }); text(g, `${v}%`, w - 28, y, 34, { align: 'right', weight: 650 }); round(g, 28, y + 26, w - 56, 26, 13, '#eae5f6'); round(g, 28, y + 26, Math.max(26, (w - 56) * (v / 100)), 26, 13, [C.violet, C.ink, C.orange][i]) }) }, { delay: 0.12 })
    }
    const spark = Array.from({ length: 18 }, (_, i) => { const m = i % 2 ? box(0.12, 0.12, 0.12, 0.03, [C.coral, C.yellow, C.pink][i % 3]) : cyl(0.07, 0.07, 0.02, [C.violet, C.mint, C.sky][i % 3]); scene.add(m); return m })

    stage.perFrame.push((t) => {
      const i = Math.floor(t / each) % N, u = t - i * each
      flips.forEach((f) => {
        const s = u - f.delay, show = s < 0.17 ? (i + N - 1) % N : i, p = s < 0.17 ? 1 : out(seg(s, 0.2, 1.0)), key = `${show}:${p}`
        if (key !== f.was) { f.was = key; f.face.userData.paint(show, p) }
      })
    })
    const at0 = new THREE.Color()
    return (t) => {
      const i = Math.floor(t / each) % N, u = t - i * each, prev = (i + N - 1) % N
      const v = stage.view
      if (square) Object.assign(v, { at: [0, 3.05, 0], far: 21.4, lift: 0.16 })
      else if (shape === 'tilt') Object.assign(v, { at: [0.35, 2.75, 0], far: 15.2, lift: 0.2, roll: -0.12, lens: 0.09 })
      else Object.assign(v, { at: [0, 2.55, 0], far: 17.2, lift: 0.16 })
      v.turn = (shape === 'tilt' ? -0.42 : 0) + 0.16 * wave(t, T, shape === 'tilt' ? 1 : 2); v.lift += 0.03 * wave(t, T, 2, 1.2)
      const k = ease(seg(u, 0, 0.7))
      at0.copy(tones[prev]).lerp(tones[i], k)
      floorMat.color.copy(at0); floorMat.emissive.copy(at0); scene.background.copy(at0); scene.fog.color.copy(at0)
      flips.forEach((f) => { const s = seg(u, f.delay, f.delay + 0.42), a = s < 0.4 ? (s / 0.4) * (PI / 2) : -(1 - out((s - 0.4) / 0.6)) * (PI / 2); f.one.rotation.x = a; f.one.position.z = 0.1 + Math.sin(s * PI) * 0.55 })
      bars.forEach((b, j) => { const p = clamp(pop(u, 0.1 + j * 0.045, 0.75), 0, 1.25), h = mix(shows[prev].bars[j], shows[i].bars[j], p) / 100; b.scale.y = Math.max(0.08, h * (chH + 0.12)) })
      models.forEach((m, j) => {
        const base = (square ? 0.78 : 1.06), cx = sx, cz = square ? 1.7 : 1.05
        if (j === i) { const p = pop(u, 0.22, 0.75); m.visible = u > 0.22; m.scale.setScalar(Math.max(0.0001, base * p)); at(m, cx, TOP + 0.31 + Math.max(0, 1 - p) * 0.6, cz); m.rotation.y = -0.35 + (1 - out(seg(u, 0.22, 1.1))) * 3 + 0.22 * u }
        else if (j === prev && u < 0.3) { const p = ease(seg(u, 0, 0.28)); m.visible = true; m.scale.setScalar(Math.max(0.0001, base * (1 - p))); at(m, cx, TOP + 0.31 + p * 0.9, cz); m.rotation.y = -0.35 + 0.22 * (each + u) + p * 1.6 }
        else m.visible = false
      })
      spark.forEach((m, j) => { const p = seg(u, 0.24, 1.15), a = j * 2.4, r = 1.1 + (j % 5) * 0.24; m.visible = p > 0 && p < 1; m.position.set(sx + Math.cos(a) * r * out(p), TOP + 0.9 + ((j * 7) % 9) * 0.22 + Math.sin(p * PI) * 0.7, (square ? 1.7 : 1.05) + Math.sin(a) * r * out(p) * 0.8); m.rotation.set(p * 6 + j, p * 5, 0); m.scale.setScalar(Math.max(0.0001, Math.sin(Math.min(1, p * 1.15) * PI))) })
    }
  },
}
