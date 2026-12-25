// Custom software: bricks click together while the same screen fills in beside them.
import { C, PI, TAU, THREE, TONE, TOP, at, box, bump, chip, clay, cyl, ease, extrude, gold, group, logo, mix, out, plate, pop, round, seg, set, tablet, text, visit, wave } from '../kit.js'
import { brick } from '../parts.js'

const T = 8
// x, row, width, colour, and when it lands
const WALL = [[-1.2, 0, 1.6, C.violet, 1.0], [0.4, 0, 1.6, C.coral, 1.3], [1.6, 0, 0.8, C.yellow, 1.6], [-1.6, 1, 0.8, C.mint, 2.0], [-0.4, 1, 1.6, C.sky, 2.35], [1.2, 1, 1.6, C.pink, 2.7], [-1.2, 2, 1.6, C.orange, 3.15], [0.4, 2, 1.6, C.violet, 3.5], [1.6, 2, 0.8, C.coral, 3.85], [-0.8, 3, 2.4, C.yellow, 4.35], [1.2, 3, 1.6, C.mint, 4.75]]

export default {
  seconds: T,
  build(stage) {
    const { scene, square } = stage
    set(stage, TONE.cyan, { w: square ? 8.2 : 11, d: 5.6, r: 1.6 })
    const wx = square ? -0.75 : -2.35, wz = 1.15, k = square ? 0.92 : 1.05
    const wall = group(plate(4.6, 1.7, 0.2, 0.16, C.lilac)); scene.add(at(wall, wx, TOP, wz)); wall.scale.setScalar(k)
    for (let i = 0; i < 11; i++) for (const z of [-0.6, 0.6]) wall.add(cyl(0.12, 0.09, 0.03, C.lilac, -2 + i * 0.4, 0.19, z))
    const bricks = WALL.map(([, , w, color]) => { const b = brick(w, color, Math.round(w / 0.4)); wall.add(b); return b })
    const gear = (r, n, color) => { const s = new THREE.Shape(); for (let i = 0; i <= n * 4; i++) { const a = (i / (n * 4)) * TAU, q = i % 4 < 2 ? r : r * 0.8; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q) } const h = new THREE.Path(); h.absarc(0, 0, r * 0.3, 0, TAU, true); s.holes.push(h); return extrude(s, 0.26, 0.05, color) }
    const g1 = gear(0.78, 10, C.orange), g2 = gear(0.52, 7, C.violet); scene.add(g1, g2)
    const live = chip('It is running', { check: true, size: 0.36 }); scene.add(live)

    const PARTS = [[32, 154, 260, 96, '#8f74e0', 1.0], [312, 154, 312, 96, '#ffd9c8', 1.3], [644, 154, 324, 96, '#fdeabc', 1.6], [32, 270, 260, 316, '#e2f7e4', 2.35]]
    const screen = tablet(stage, square ? 5.7 : 5.4, square ? 3.5 : 3.5, (g, t, H) => {
      const f = 1 - seg(t, 7.2, 7.5), ok = t > 5.6 && f > 0.5
      logo(g, 44, 36, 128); text(g, 'Your own app', 200, 62, 42, { weight: 650 }); g.fillStyle = '#e9e5f3'; g.fillRect(0, 122, 1000, 3)
      const w = ok ? 154 : 246; round(g, 960 - w, 32, w, 60, 30, ok ? '#d6f4df' : '#dbe9ff'); text(g, ok ? 'Live' : `Building ${Math.round(100 * seg(t, 0.9, 5.2) * f)}%`, 960 - w / 2, 63, 33, { weight: 650, align: 'center', color: ok ? '#15653b' : '#1f55a0' })
      const show = (at0, draw) => { const p = pop(t, at0, 0.45) * f; if (p > 0.01) { g.save(); g.globalAlpha = Math.min(1, p); draw(p); g.restore() } }
      PARTS.slice(0, 3).forEach(([x, y, ww, h, c, at0], i) => show(at0, () => { round(g, x, y, ww, h, 28, c); text(g, ['Orders', 'Site visits', 'Payments'][i], x + ww / 2, y + h / 2 + 2, 40, { align: 'center', color: i ? C.ink : '#fff', weight: 650 }) }))
      show(2.0, () => { round(g, 32, 270, 300, H - 300, 32, '#f6f3fb'); [0, 1, 2, 3].forEach((i) => { round(g, 58, 300 + i * 78, 50, 50, 16, [C.mint, C.sky, C.pink, C.orange][i]); round(g, 126, 314 + i * 78, [160, 120, 175, 140][i], 22, 11, '#cfc8e0') }) })
      show(2.7, () => round(g, 352, 270, 616, H - 420, 32, '#ece6fb'))
      ;[0.4, 0.62, 0.5, 0.8, 0.7, 1].forEach((h, i) => show(3.15 + i * 0.13, (p) => { const hh = (H - 480) * h * Math.min(1.08, p); round(g, 396 + i * 92, H - 172 - hh, 62, hh, 20, i === 5 ? C.ink : C.violet) }))
      show(4.75, () => { round(g, 352, H - 130, 616, 100, 50, ok ? '#1d7a4a' : C.ink); text(g, ok ? 'Saved' : 'Send for approval', 660, H - 78, 42, { align: 'center', color: '#fff', weight: 650 }) })
    })
    scene.add(at(screen, square ? 0 : 2.0, square ? 5.35 : 3.95, -1.4, square ? 0 : -0.14)); screen.rotation.x = -0.09

    return (t) => {
      const v = stage.view
      Object.assign(v, square ? { at: [0, 3.35, 0], far: 22.6, lift: 0.22 } : { at: [0, 2.55, 0], far: 18.2, lift: 0.22 })
      v.turn = 0.02 + 0.14 * wave(t, T); v.lift += 0.03 * wave(t, T, 1, 1.2)
      bricks.forEach((b, i) => {
        const [x, r, w, , l] = WALL[i], p = seg(t, l - 0.42, l), off = ease(seg(t, 7.0 + (10 - i) * 0.035, 7.4 + (10 - i) * 0.035))
        b.visible = p > 0 && off < 1
        const from = (i % 2 ? 1 : -1) * 1.2 * (1 - p)
        b.position.set(x + from + off * (x * 0.9), 0.19 + r * 0.62 + (1 - p * p) * 2.4 + Math.sin(off * PI) * 1.5, off * 1.2)
        b.rotation.set(off * 2, (1 - p) * 1.2, (1 - p) * (i % 2 ? -0.7 : 0.7) + off * (x > 0 ? -2 : 2))
        const s = Math.max(0.0001, (1 - off) * Math.min(1, p * 3)), sq = bump(t, l, 0.24); b.scale.set(s * (1 + 0.05 * sq), s * (1 - 0.12 * sq), s * (1 + 0.05 * sq)); void w
      })
      const a = (t / T) * TAU, y = square ? 2.85 : 1.95, gx = square ? 2.55 : 3.15
      at(g1, gx, TOP + (square ? 0.86 : 0.86), square ? 1.6 : 1.7); g1.rotation.z = a; at(g2, gx + 1.12, TOP + 1.42, square ? 1.6 : 1.7); g2.rotation.z = -a * (10 / 7) * 1 + 0.2; g2.rotation.z = -Math.round(10 / 7) * a + 0.2; void y
      live.scale.setScalar(visit(t, 5.55, 6.85)); live.visible = t > 5.55 && t < 7.2; at(live, wx + 0.1, TOP + 3.2 * k + out(seg(t, 5.55, 6.2)) * 0.35, wz + 0.9)
    }
  },
}
void [box, clay, gold, mix]
