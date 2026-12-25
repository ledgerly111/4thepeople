// Warehouse: the shop runs low, the forklift takes a crate across, both counts change.
import { C, PI, TONE, TOP, appBar, at, box, bump, chip, ease, gold, group, mix, out, plate, pop, round, seg, set, tablet, text, visit, wave } from '../kit.js'
import { crate, forklift, rack } from '../parts.js'

const T = 8.5

export default {
  seconds: T,
  build(stage) {
    const { scene, square } = stage
    set(stage, TONE.cyan, { w: square ? 8.4 : 11.4, d: 5.8, r: 1.6 })
    const left = square ? -2.6 : -3.75, right = square ? 2.65 : 3.7, z = 1.35
    const store = at(rack(2, square ? 2 : 3), left, TOP, -0.65); scene.add(store)
    const tones = [C.orange, C.coral, C.yellow, C.pink, C.violet, C.mint]
    for (let r = 0; r < (square ? 2 : 3); r++) for (let c = 0; c < 2; c++) scene.add(at(crate(tones[(r * 2 + c) % 6], 0.86), left - 0.65 + c * 1.3, TOP + 0.24 + r * 1.12, -0.65))
    // The shop's own shelf, nearly empty
    const shopShelf = group(plate(2.3, 1.7, 0.5, 0.2, C.pink), plate(2.36, 1.76, 0.07, 0.2, gold(), 0, 0.36, 0), plate(2.36, 1.76, 0.1, 0.2, C.cream, 0, 0.5, 0))
    scene.add(at(shopShelf, right, TOP, z - 0.1))
    const goal = crate(C.orange), wait = crate(C.orange)
    scene.add(goal, wait)
    const small = at(crate(C.sky, 0.62), right + 0.62, TOP + 0.6, z - 0.42, 0.2); scene.add(small)
    // Lane marks
    for (let i = 0; i < (square ? 5 : 8); i++) { const m = box(0.46, 0.012, 0.1, 0.005, C.orange, (square ? -1.9 : -3.2) + i * (square ? 0.8 : 0.82), TOP + 0.006, z + 1.05); m.castShadow = false; scene.add(m) }
    const truck = forklift(); scene.add(truck)
    const tags = [chip('Shop is low', { color: C.coral, ink: '#17151f', size: 0.32 }), chip('+60 received', { check: true, size: 0.32 })]; scene.add(...tags)

    const DROP = 4.6
    const screen = tablet(stage, square ? 5.6 : 4.9, square ? 3.35 : 3.3, (g, t, H) => {
      const back = seg(t, 7.9, 8.3), sent = out(seg(t, 1.35, 1.9)) * (1 - back), got = out(seg(t, DROP, DROP + 0.6)) * (1 - back)
      const st = t < 0.9 || back > 0.5 ? ['Low stock', 'warn'] : t < 1.4 ? ['Approved', 'info'] : t < DROP ? ['On the way', 'info'] : ['Received', 'ok']
      appBar(g, 'Stock transfer', ...st)
      ;[['Warehouse', 240 - 60 * sent, 240, '#ece6fb', C.violet], ['Shop', 12 + 60 * got, 90, got > 0.5 ? '#d6f4df' : '#ffe3d6', got > 0.5 ? '#2f9e63' : C.coral]].forEach(([n, val, full, bg, bar], i) => {
        const x = 32 + i * 478
        round(g, x, 152, 458, 270, 40, bg); text(g, n, x + 34, 204, 40, { weight: 600 }); text(g, String(Math.round(val)), x + 32, 302, 118, { face: 'Outfit', track: -0.03 })
        round(g, x + 34, 376, 390, 22, 11, '#ffffffcc'); round(g, x + 34, 376, Math.max(22, (390 * val) / full), 22, 11, bar)
      })
      text(g, 'Rice 5 kg', 52, H - 88, 44, { weight: 650 })
      const p = seg(t, 1.4, DROP) * (1 - back)
      round(g, 330, H - 100, 620, 24, 12, '#ece8f5'); round(g, 330, H - 100, Math.max(24, 620 * ease(p)), 24, 12, C.violet); g.beginPath(); g.arc(342 + 596 * ease(p), H - 88, 26, 0, 7); g.fillStyle = C.ink; g.fill()
    })
    scene.add(at(screen, square ? 0.55 : 0.55, square ? 4.75 : 3.9, -1.75, square ? 0 : -0.04))
    screen.rotation.x = -0.09

    const x0 = square ? -1.25 : -2.1, x1 = right - (square ? 2.42 : 2.42)
    return (t) => {
      const v = stage.view
      Object.assign(v, square ? { at: [0, 3.0, 0], far: 22.2, lift: 0.27 } : { at: [0, 2.42, 0], far: 18.2, lift: 0.26 })
      v.turn = 0.15 * wave(t, T); v.lift += 0.035 * wave(t, T, 1, 1.2)
      // Lift, drive, lower, back away; then home for the next one.
      const there = ease(seg(t, 1.7, 3.7)), home = ease(seg(t, 5.0, 7.0))
      const x = mix(x0, x1, there - home), raise = ease(seg(t, 0.9, 1.6)) * 0.95 - ease(seg(t, 3.85, 4.55)) * 0.32 - ease(seg(t, 5.1, 6)) * 0.63
      const lean = bump(t, 1.7, 0.5) * -0.035 + bump(t, 3.4, 0.5) * 0.035 + bump(t, 5, 0.5) * 0.03 - bump(t, 6.6, 0.5) * 0.03
      truck.position.set(x, TOP, z); truck.rotation.z = lean
      truck.userData.forks.position.y = raise
      truck.userData.wheels.forEach((w) => { w.rotation.z = -x / 0.24 })
      const y = TOP + 0.09 + raise, cx = x + 1.52
      goal.position.set(t < DROP ? cx : x1 + 1.52, t < DROP ? y : TOP + 0.6 + 0.12, z); goal.visible = t < 7.95
      const soft = Math.max(0.0001, 1 - ease(seg(t, 7.55, 7.95))); goal.scale.set(0.96 * soft, 0.96 * soft * (1 - 0.06 * bump(t, DROP, 0.3)), 0.96 * soft)
      wait.position.set(x0 + 1.52, TOP + 0.09, z); wait.scale.setScalar(Math.max(0.0001, 0.96 * Math.min(1, pop(t, 7.5, 0.6)))); wait.visible = t > 7.5
      at(tags[0], right - 0.1, TOP + 1.75 + out(seg(t, 0.2, 1)) * 0.35, z + 0.8); tags[0].scale.setScalar(visit(t, 0.2, 1.7)); tags[0].visible = t > 0.2 && t < 2.05
      at(tags[1], right - 0.2, TOP + 1.85 + out(seg(t, DROP, 5.6)) * 0.4, z + 0.8); tags[1].scale.setScalar(visit(t, DROP + 0.05, 6.3)); tags[1].visible = t > DROP && t < 6.65
    }
  },
}
void PI
