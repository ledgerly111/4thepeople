// Retail: goods ride the belt under the scanner and hop into the bag, a card pays, the receipt prints.
import { C, PI, THREE, TONE, TOP, appBar, at, box, bump, card, chip, ease, go, gold, glow, group, mesh, mix, money, out, plate, pop, round, row, seg, set, tablet, text, visit, wave } from '../kit.js'
import { bag, bottles, carton, receipt, shelf, terminal, tote } from '../parts.js'

const T = 8
const GOODS = [['Basmati rice 5 kg', 38.5], ['Water 1.5 L × 6', 12], ['Dates 500 g', 18]]
const SCAN = [0.95, 2.95, 4.95]

export default {
  seconds: T,
  build(stage) {
    const { scene, square } = stage
    const GAP = square ? 3.2 : 3.6 // one place to the next: off the belt, under the scanner, in the bag
    set(stage, TONE.mint, { w: square ? 8.4 : 11.4, d: 5.6, r: 1.6 })
    const bz = 1.2, x0 = square ? -1.35 : -1.1, BL = square ? 5.1 : 6

    const belt = group(box(BL, 0.72, 1.7, 0.2, C.violet, 0, 0.36, 0), box(BL + 0.06, 0.1, 1.76, 0.05, gold(), 0, 0.62, 0), plate(BL - 0.3, 1.36, 0.09, 0.3, '#2a2638', 0, 0.7, 0))
    const ribs = Array.from({ length: 16 }, () => { const m = box(0.045, 0.02, 1.2, 0.01, '#4a4560', 0, 0.795, 0); m.castShadow = false; belt.add(m); return m })
    scene.add(at(belt, x0, TOP, bz))
    const desk = group(box(2.3, 0.72, 1.7, 0.2, C.pink, 0, 0.36, 0), box(2.36, 0.1, 1.76, 0.05, gold(), 0, 0.62, 0), plate(2.4, 1.8, 0.12, 0.24, C.cream, 0, 0.7, 0))
    const dx = x0 + BL / 2 + (square ? 1.25 : 1.6)
    scene.add(at(desk, dx, TOP, bz))

    // Scanner: a neck from behind the belt, its head looking down
    const sx = x0 + (square ? 0.15 : 0.1)
    const lamp = mesh(new THREE.SphereGeometry(0.1, 24, 16), glow('#ff5a5f', 1.2), 0, 2.42, 0.62)
    const beam = mesh(new THREE.ConeGeometry(0.72, 1.35, 40, 1, true), new THREE.MeshBasicMaterial({ color: '#ff3036', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }), 0, 1.45, 0.42)
    beam.castShadow = beam.receiveShadow = false
    const arch = group(box(0.36, 2.3, 0.3, 0.14, C.coral, 0, 1.15, -1.0), box(0.36, 0.32, 1.5, 0.14, C.coral, 0, 2.2, -0.36), box(0.86, 0.42, 0.74, 0.2, C.coral, 0, 2.22, 0.42), box(0.6, 0.07, 0.5, 0.03, C.ink, 0, 2.02, 0.42), box(0.9, 0.08, 0.78, 0.04, C.cream, 0, 2.24, 0.42), beam, lamp)
    scene.add(at(arch, sx, TOP, bz))

    const goods = [bag(), bottles(), carton()]
    scene.add(...goods)
    const sack = tote()
    const bx = dx - (square ? 0.62 : 0.55)
    scene.add(at(sack, bx, TOP + 0.82, bz + 0.05, -0.12))
    const chips = GOODS.map(([, p]) => chip(`+${money(p)}`, { color: C.ink, ink: '#fff', size: 0.38 }))
    scene.add(...chips)

    const paid = (t) => t > 6.35 && t < 7.75
    const screen = tablet(stage, square ? 5.6 : 5.5, square ? 3.55 : 3.5, (g, t, H) => {
      const n = SCAN.filter((s) => t > s).length
      appBar(g, 'Retail POS', paid(t) ? 'Paid by card' : n ? 'Scanning' : 'Ready', paid(t) ? 'ok' : 'lilac')
      const fade = 1 - seg(t, 7.72, 7.95)
      g.globalAlpha = fade
      GOODS.forEach(([name, price], i) => row(g, 184 + i * 84, name, money(price), out(seg(t, SCAN[i], SCAN[i] + 0.4)) * fade))
      g.globalAlpha = 1
      const total = GOODS.reduce((a, [, p], i) => a + p * out(seg(t, SCAN[i], SCAN[i] + 0.6)), 0) * fade
      round(g, 32, H - 206, 936, 174, 44, paid(t) ? '#1d7a4a' : C.ink)
      text(g, paid(t) ? 'Paid' : 'Total', 80, H - 118, 52, { color: '#fff', weight: 600 })
      text(g, `AED ${money(total)}`, 920, H - 115, 104, { color: '#fff', weight: 600, face: 'Outfit', align: 'right', track: -0.03 })
    })
    scene.add(at(screen, square ? 0 : 0.9, square ? 4.1 : 3.72, -1.25, square ? 0 : -0.1))
    screen.rotation.x = -0.09

    const pay = terminal()
    scene.add(at(pay, dx + (square ? 0.68 : 0.72), TOP + 0.8, bz + 0.12, -0.3))
    const plastic = card(1.3, 0.82, (g, W, H) => { round(g, 0, 0, W, H, 0, '#7a5bd8'); round(g, W * 0.1, H * 0.36, W * 0.17, H * 0.24, 8, '#f5cf72'); text(g, '4TP', W * 0.9, H * 0.22, H * 0.2, { color: '#fff', align: 'right', weight: 700 }); text(g, '•••• 4418', W * 0.1, H * 0.8, H * 0.15, { color: '#fff' }) }, { d: 0.05, r: 0.1, color: '#7a5bd8' })
    const slip = receipt(['Rice 5 kg', 'Water × 6', 'Dates 500 g'], '68.50')
    scene.add(plastic, slip.group)
    at(slip.group, sx - (square ? 1.75 : 2.1), TOP + 0.02, bz + 1.15, 0.25)
    slip.group.scale.setScalar(0.9)

    if (!square) scene.add(at(shelf(), -4.05, TOP, -1.3, 0.34))

    return (t) => {
      const v = stage.view
      Object.assign(v, square ? { at: [0, 2.62, 0], far: 21, lift: 0.27 } : { at: [0, 2.3, 0], far: 17.6, lift: 0.25 })
      v.turn = (square ? 0.03 : -0.03) + 0.15 * wave(t, T)
      v.lift += 0.035 * wave(t, T, 1, 1.2)
      const step = Math.floor(t / 2), travel = (step + ease(seg(t - step * 2, 0.05, 0.85))) * GAP
      const span = BL - 0.7
      ribs.forEach((m, i) => { m.position.x = ((((i / ribs.length) * span + travel) % span) + span) % span - span / 2 })
      goods.forEach((g, i) => {
        // Place 0 is under the scanner. From there it goes on and hops into the bag.
        const lap = 4 * GAP
        const p = (((travel - (i + 1) * GAP + GAP * 1.5) % lap) + lap) % lap - GAP * 1.5
        const end = x0 + BL / 2 - 0.55, x = sx + p, inn = seg(x, x0 - BL / 2 + 0.2, x0 - BL / 2 + 0.9), hop = seg(x, end - 0.2, end + 1.1)
        g.position.set(mix(x, bx, soft2(hop)), TOP + 0.8 + bump(t, SCAN[i], 0.3) * 0.1 + Math.sin(hop * PI) * (square ? 1.3 : 1.75) + hop * 0.25, bz + 0.05 * hop)
        g.scale.setScalar(Math.max(0.0001, out(inn) * (1 - 0.42 * hop)))
        g.visible = inn > 0 && hop < 0.97
        g.rotation.set(0, -0.2 + 0.1 * wave(t, T, 1, i), -hop * 0.5)
      })
      const drop = Math.max(...[0, 1, 2].map((i) => bump(t, 2 * i + 2.62, 0.35)))
      sack.scale.set(1 + 0.07 * drop, 1 - 0.09 * drop, 1 + 0.07 * drop)
      const hit = Math.max(...SCAN.map((s) => bump(t, s - 0.12, 0.45)))
      beam.material.opacity = 0.42 * hit
      lamp.scale.setScalar(1 + 0.6 * hit)
      chips.forEach((c, i) => { const s = SCAN[i], p = seg(t, s, s + 1.3); c.scale.setScalar(visit(t, s + 0.02, s + 1.05)); at(c, sx - (square ? 0.95 : 1.15), TOP + 2.0 + out(p) * 0.55, bz + 0.85); c.visible = t > s && t < s + 1.42 })
      const come = go(t, 5.45, 6.15), leave = go(t, 6.75, 7.35), q = pay.position
      plastic.position.set(q.x + mix(1.5, -0.05, come) + leave * 1.5, q.y + mix(2.6, 1.0, come) + leave * 1.9 - bump(t, 6.12, 0.25) * 0.08, q.z + 0.66)
      plastic.rotation.set(-0.5, -0.25, mix(0.6, 0.08, come) - leave * 0.5)
      plastic.scale.setScalar(Math.max(0.0001, Math.min(seg(t, 5.4, 5.7), 1 - seg(t, 7.1, 7.4))))
      pay.userData.ok.scale.setScalar(visit(t, 6.3, 7.5))
      slip.show(go(t, 6.4, 7.05), go(t, 7.5, 7.92))
    }
  },
}
const soft2 = (p) => p * p * (3 - 2 * p)
void [glow, pop]
