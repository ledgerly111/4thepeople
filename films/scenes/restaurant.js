// Restaurant: an order comes in, the burger builds itself, the bell rings and the tray goes out.
import { C, PI, TONE, TOP, appBar, at, ball, box, bump, chip, clay, clamp, cyl, ease, go, gold, group, mesh, mix, out, plate, pop, ring, round, seg, set, tablet, text, THREE, tick, visit, wave } from '../kit.js'
import { bell, burger, dish, fries, karak } from '../parts.js'

const T = 8
const DROP = [1.0, 1.45, 1.9, 2.3, 2.7, 3.15]

export default {
  seconds: T,
  build(stage) {
    const { scene, square } = stage
    set(stage, TONE.orange, { w: square ? 8.2 : 11, d: 5.6, r: 1.6 })
    const cz = 1.15, cw = square ? 7 : 9.4
    scene.add(at(group(box(cw, 0.72, 2, 0.2, C.coral, 0, 0.36, 0), box(cw + 0.06, 0.1, 2.06, 0.05, gold(), 0, 0.62, 0), plate(cw + 0.12, 2.12, 0.13, 0.3, C.cream, 0, 0.7, 0)), 0, TOP, cz))
    const y0 = TOP + 0.83

    const tray = group(plate(3.7, 1.8, 0.12, 0.34, C.violet), plate(3.4, 1.5, 0.03, 0.24, '#a78ff0', 0, 0.115, 0))
    const plateA = at(dish(), -0.55, 0.13, 0.02)
    const b = burger()
    const stack = at(group(b.list), -0.55, 0.22, 0.02)
    const cup = at(karak(), 0.95, 0.14, 0.36), chips = at(fries(), 1.05, 0.14, -0.36, -0.3)
    plateA.scale.setScalar(1.12); stack.scale.setScalar(1.22); cup.scale.setScalar(1.2)
    tray.add(plateA, stack, cup, chips)
    scene.add(tray)
    const steam = [0, 1, 2].map((i) => { const m = mesh(new THREE.SphereGeometry(0.13, 20, 14), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.4, depthWrite: false })); m.castShadow = m.receiveShadow = false; m.userData.i = i; tray.add(m); return m })

    const ding = at(bell(), square ? 2.55 : 3.4, y0, cz + 0.35)
    const waves = [0, 1].map(() => { const r = ring(0.4, 0.035, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0 })); r.castShadow = false; ding.add(r); r.position.y = 0.35; return r })
    scene.add(ding)
    // Order tickets on the rail
    const rail = group()
    if (!square) {
      rail.add(box(3.1, 0.12, 0.12, 0.05, gold(), 0, 2.9, 0), box(0.14, 2.9, 0.14, 0.05, C.violet, -1.5, 1.45, 0), box(0.14, 2.9, 0.14, 0.05, C.violet, 1.5, 1.45, 0))
      ;[['Table 9', C.sky], ['Pickup 118', C.pink], ['Table 2', C.mint]].forEach(([n, c], i) => { const k = chipCard(n, c); at(k, -0.95 + i * 0.95, 2.28, 0.06); k.rotation.z = [0.05, -0.04, 0.03][i]; rail.add(k) })
      scene.add(at(rail, -3.6, TOP, -1.15, 0.36))
    }
    const stage4 = (t) => (t < 0.75 ? 0 : t < 3.5 ? 1 : t < 6.3 ? 2 : 3)
    const LOOK = [['Waiting', '#fff0cf', '#7a4b00'], ['Cooking', '#dbe9ff', '#1f55a0'], ['Ready', '#d6f4df', '#15653b'], ['Served', '#ece6fb', '#4d35a0']]
    const items = [['2', 'Burger meal', 3.2], ['1', 'Fries', 3.9], ['2', 'Karak chai', 4.3]]
    const screen = tablet(stage, square ? 5.6 : 5.5, square ? 3.55 : 3.5, (g, t, H) => {
      const s = stage4(t), [word, bg, ink] = LOOK[s]
      appBar(g, 'Kitchen display', s === 2 ? 'Ready for pickup' : '3 open orders', s === 2 ? 'ok' : 'lilac')
      const slide = 1 - out(seg(t, 0.05, 0.55)), gone = ease(seg(t, 7.3, 7.9))
      g.save(); g.translate(slide * 1000 - gone * 1000, 0)
      round(g, 32, 154, 620, H - 186, 40, bg)
      text(g, 'Table 4', 72, 214, 58, { face: 'Outfit', weight: 600 })
      const mins = Math.min(9, 1 + Math.floor(t * 1.3))
      text(g, `${mins} min`, 612, 214, 40, { align: 'right', weight: 650, color: ink })
      items.forEach(([q, n, at0], i) => { const y = 304 + i * 74, done = t > at0; text(g, q, 72, y, 44, { weight: 700, color: ink }); text(g, n, 124, y, 44, { weight: 550 }); if (done) { g.beginPath(); g.arc(590, y, 24, 0, 7); g.fillStyle = '#2f9e63'; g.fill(); tick(g, 590, y, 24, '#fff') } })
      round(g, 62, H - 124, 560, 68, 34, ink); text(g, word, 342, H - 89, 40, { align: 'center', color: '#fff', weight: 650 })
      g.restore()
      ;[['Table 9', 'Cooking', '#dbe9ff'], ['Pickup 118', 'Waiting', '#fff0cf']].forEach(([a, c, k], i) => { const h = (H - 206) / 2, y = 154 + i * (h + 20); round(g, 676, y, 292, h, 36, k); text(g, a, 708, y + h * 0.36, 40, { weight: 650 }); text(g, c, 708, y + h * 0.68, 34, { weight: 500, color: '#5a5568' }) })
    })
    scene.add(at(screen, square ? 0 : 1.1, square ? 4.15 : 3.8, -1.2, square ? 0 : -0.1))
    screen.rotation.x = -0.09
    const pops = [chip('Order in', { color: C.ink, ink: '#fff', size: 0.34 }), chip('Table 4 ready', { check: true, size: 0.34 })]
    scene.add(...pops)

    return (t) => {
      const v = stage.view
      Object.assign(v, square ? { at: [0, 2.68, 0], far: 21, lift: 0.27 } : { at: [0, 2.35, 0], far: 17.6, lift: 0.25 })
      v.turn = (square ? 0.03 : -0.03) + 0.15 * wave(t, T)
      v.lift += 0.035 * wave(t, T, 1, 1.2)
      const come = out(seg(t, 0.1, 0.9)), leave = ease(seg(t, 6.35, 7.3)), far = square ? 6.6 : 8.4
      tray.position.set(square ? -0.4 : -0.2, y0, cz + 0.02)
      tray.position.x += -(1 - come) * far + leave * far
      tray.rotation.y = 0.1 + (1 - come) * 0.3 - leave * 0.35
      tray.visible = t > 0.1 && t < 7.3
      const inn = seg(tray.position.x, -far * 0.94, -far * 0.6) * (1 - seg(tray.position.x, far * 0.6, far * 0.94))
      tray.scale.setScalar(Math.max(0.0001, out(inn)))
      b.list.forEach((part, i) => {
        const p = seg(t, DROP[i], DROP[i] + 0.34), land = bump(t, DROP[i] + 0.34, 0.3)
        part.position.y = b.y[i] + (1 - p * p) * 2.3
        part.visible = p > 0
        const later = DROP.slice(i).reduce((a, d) => a + bump(t, d + 0.34, 0.26), 0)
        part.scale.set(1 + 0.05 * later, 1 - 0.1 * land, 1 + 0.05 * later)
        part.rotation.y = (1 - p) * 1.4
      })
      cup.scale.setScalar(Math.max(0.0001, 1.2 * pop(t, 4.15, 0.6))); chips.scale.setScalar(Math.max(0.0001, 1.1 * pop(t, 3.75, 0.6)))
      steam.forEach((m, i) => { const p = ((t * 0.55 + i / 3) % 1), on = seg(t, 4.5, 5) * (1 - seg(t, 6.2, 6.6)); m.position.set(0.95 + Math.sin(p * 5 + i) * 0.09, 0.86 + p * 0.85, 0.36); m.scale.setScalar(0.5 + p * 1.1); m.visible = on > 0; m.material.opacity = 0.42 * on * Math.sin(p * PI) })
      const hit = bump(t, 5.05, 0.22) + bump(t, 5.4, 0.2)
      ding.children[2].position.y = 0.46 - hit * 0.07
      ding.rotation.z = 0.05 * Math.sin(t * 60) * clamp(seg(t, 5.05, 5.1) * (1 - seg(t, 5.7, 6.1)))
      waves.forEach((r, i) => { const p = seg(t, 5.1 + i * 0.32, 5.85 + i * 0.32); r.scale.setScalar(0.7 + p * 1.9); r.material.opacity = 0.85 * (1 - p) * (p > 0 ? 1 : 0); r.visible = p > 0 && p < 1 })
      const px = square ? -2.3 : -2.7
      at(pops[0], px + 0.3, y0 + mix(1.3, 1.75, out(seg(t, 0.3, 1.2))), cz + 0.9); pops[0].scale.setScalar(visit(t, 0.35, 1.75)); pops[0].visible = t > 0.35 && t < 2.1
      at(pops[1], square ? 1.7 : 2.3, y0 + mix(1.25, 1.7, out(seg(t, 5.1, 6))), cz + 0.7); pops[1].scale.setScalar(visit(t, 5.1, 6.7)); pops[1].visible = t > 5.1 && t < 7.05
    }
  },
}
function chipCard(name, color) {
  const g = group(box(0.86, 1.1, 0.05, 0.05, C.paper, 0, 0, 0), box(0.86, 0.3, 0.07, 0.05, color, 0, 0.38, 0))
  for (let i = 0; i < 3; i++) g.add(box(0.6 - i * 0.12, 0.06, 0.03, 0.02, '#cfc8e0', -0.08 - i * 0.04, 0.06 - i * 0.17, 0.03))
  return g
}
void [ball, clay, cyl, go, round]
