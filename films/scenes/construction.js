// Construction: the crane stacks a floor for every stage that is billed.
import { C, PI, TAU, TONE, TOP, appBar, at, ball, box, bump, chip, clamp, cyl, ease, gold, group, mix, money, out, plate, pop, round, seg, set, tablet, text, tick, visit, wave } from '../kit.js'
import { crane, floorBlock, palm } from '../parts.js'

const T = 9
const STAGES = [['Advance', 10], ['Foundation', 20], ['Structure', 40], ['Finishes', 30]]
const LAND = [1.35, 2.95, 4.55, 6.15]
const SUM = 480000

export default {
  seconds: T,
  build(stage) {
    const { scene, square } = stage
    set(stage, TONE.yellow, { w: square ? 7.4 : 11.2, d: 5.8, r: 1.6 })
    const bx = square ? 1.0 : -0.75, bz = 0.95, cx = square ? -2.75 : -4.0, cz = 0.35
    // On the square film the whole site is a little smaller, so the crane stays under the screen.
    const site = group(); scene.add(site)
    if (square) { site.scale.setScalar(0.8); site.position.set(0.1, TOP * 0.2, 0.35) }
    site.add(plate(3.4, 2.8, 0.12, 0.2, '#c9c2d6', bx, TOP, bz))
    const floors = STAGES.map((_, i) => floorBlock(i, i === 3))
    site.add(...floors)
    const tower = crane(square ? 5.0 : 5.0, square ? 4.3 : 4.0); site.add(at(tower, cx, TOP, cz))
    const sling = group(); site.add(sling)
    for (const [x, z] of [[-1, -0.7], [1, -0.7], [-1, 0.7], [1, 0.7]]) { const s = box(0.03, 1.5, 0.03, 0.01, C.ink, x / 2, 0.62, z / 2); s.rotation.set(-z * 0.52, 0, x * 0.72); sling.add(s) }
    // Bricks, cones and trees
    const cone = () => group(plate(0.44, 0.44, 0.06, 0.06, C.coral), cyl(0.16, 0.5, 0.03, C.coral, 0, 0.05, 0, 0.05), cyl(0.125, 0.12, 0.01, C.paper, 0, 0.22, 0, 0.1))
    for (const [x, z] of square ? [[-0.9, 2.5], [2.9, 2.35]] : [[-2.7, 2.35], [1.3, 2.4]]) site.add(at(cone(), x, TOP, z))
    if (!square) { const pile = group(); for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) pile.add(box(0.42, 0.2, 0.26, 0.04, r % 2 ? '#e57a4a' : C.coral, (i - (3 - r) / 2) * 0.45, 0.1 + r * 0.21, 0)); site.add(at(pile, 3.6, TOP, 2.0, -0.3)) }
    const confetti = Array.from({ length: 46 }, (_, i) => { const m = i % 3 ? box(0.13, 0.13, 0.03, 0.01, [C.coral, C.violet, C.mint, C.sky, C.pink, C.paper][i % 6]) : ball(0.06, [C.violet, C.coral, C.pink][i % 3 ? 1 : i % 2]); site.add(m); return m })
    const tags = STAGES.map(([, p]) => chip(`${p}% billed`, { check: true, size: 0.32 })); site.add(...tags)

    const screen = tablet(stage, square ? 5.9 : 4.9, square ? 3.6 : 3.5, (g, t, H) => {
      const n = LAND.filter((l) => t > l).length, fade = 1 - seg(t, 8.3, 8.7)
      appBar(g, 'Villa 12', n === 4 && fade > 0.5 ? 'All stages billed' : 'On site', n === 4 && fade > 0.5 ? 'ok' : 'info')
      STAGES.forEach(([name, p], i) => { const y = 170 + i * 66, on = i < n && fade > 0.3; g.beginPath(); g.arc(74, y, 26, 0, 7); g.fillStyle = on ? '#2f9e63' : '#ece8f5'; g.fill(); if (on) tick(g, 74, y, 26, '#fff'); text(g, name, 124, y, 42, { weight: 550 }); text(g, `${p}%`, 952, y, 42, { align: 'right', weight: 700, color: on ? C.ink : '#8d879c' }) })
      const pct = STAGES.reduce((a, [, p], i) => a + p * out(seg(t, LAND[i], LAND[i] + 0.6)), 0) * fade
      const y = H - 154
      text(g, 'Billed', 48, y + 34, 42, { color: '#5a5568' }); text(g, `AED ${money((SUM * pct) / 100, 0)}`, 952, y + 34, 66, { align: 'right', face: 'Outfit', track: -0.02 })
      round(g, 48, y + 84, 904, 40, 20, '#ece8f5'); round(g, 48, y + 84, Math.max(40, (904 * pct) / 100), 40, 20, pct > 99 ? '#2f9e63' : C.violet)
    })
    scene.add(at(screen, square ? 0.1 : 3.1, square ? 6.4 : 3.55, square ? -1.7 : -1.2, square ? 0 : -0.2))
    screen.rotation.x = -0.08
    if (!square) scene.add(at(palm(1.3), 4.75, TOP, 1.35, 1))

    const armY = 5.0 + TOP, rest = Math.atan2(-(bz - cz), bx - cx), far = Math.hypot(bx - cx, bz - cz)
    const pick = square ? rest + 1.15 : rest - 1.0 // where a new floor is lifted from
    return (t) => {
      const v = stage.view
      Object.assign(v, square ? { at: [0, 3.85, 0], far: 25, lift: 0.2 } : { at: [0, 2.7, 0], far: 19.4, lift: 0.22 })
      v.turn = 0.04 + 0.14 * wave(t, T); v.lift += 0.03 * wave(t, T, 1, 1.2)
      const sink = ease(seg(t, 8.15, 8.85))
      let carry = -1, swing = 0, down = 2.6
      LAND.forEach((l, i) => {
        const y = TOP + 0.12 + i * 0.72, from = l - 1.15
        const f = floors[i], turn = ease(seg(t, from, l - 0.38)), fall = seg(t, l - 0.42, l)
        const a = mix(pick, rest, turn), h = mix(armY - 1.75, y, fall * fall)
        const up = out(seg(t, from - 0.12, from + 0.2))
        f.visible = t > from - 0.12 && sink < 1
        f.position.set(cx + Math.cos(a) * far, (t < l ? h : y) - sink * 3.6, cz - Math.sin(a) * far)
        f.rotation.y = (a - rest) * 0.8
        const k = bump(t, l, 0.32); f.scale.set(up * (1 + 0.045 * k), up * (1 - 0.09 * k), up * (1 + 0.045 * k))
        if (f.scale.x < 0.0001) f.scale.setScalar(0.0001)
        if (t > from - 0.12 && t < l + 0.05) { carry = i; swing = a; down = armY - (t < l ? h : y) - 1.75 }
      })
      if (carry < 0) { // swing back for the next one
        const i = LAND.findIndex((l) => t < l), prev = i > 0 ? LAND[i - 1] : i === 0 ? LAND[3] - T : LAND[3], next = (i >= 0 ? LAND[i] : LAND[0] + T) - 1.27
        swing = mix(rest, pick, ease(seg(t, prev + 0.05, next))); down = mix(armY - (TOP + 0.12 + (i > 0 ? i - 1 : 3) * 0.72) - 1.75, 0, out(seg(t, prev + 0.05, prev + 0.4)))
      }
      tower.userData.arm.rotation.y = swing
      tower.userData.hook(far, Math.max(0.12, down + 0.4))
      sling.visible = carry >= 0
      if (carry >= 0) { sling.position.copy(floors[carry].position); sling.position.y += 0.72; sling.rotation.y = swing; sling.scale.setScalar(1) }
      tags.forEach((c, i) => { const l = LAND[i]; c.scale.setScalar(visit(t, l + 0.02, l + 0.95)); c.visible = t > l && t < l + 1.3; at(c, bx + (square ? 0.9 : -0.55), TOP + 0.75 + i * 0.72 + out(seg(t, l, l + 1)) * 0.3, bz + 1.5) })
      confetti.forEach((m, i) => { const p = seg(t, 6.2 + (i % 5) * 0.03, 8.0), a = i * 2.4, r = 0.6 + ((i * 37) % 10) / 4.5; m.visible = p > 0 && p < 1; m.position.set(bx + Math.cos(a) * r * out(p) * 1.25, TOP + 3.2 + Math.sin(Math.min(1, p * 1.5) * PI * 0.62) * (1.1 + ((i * 13) % 7) / 5) - p * p * 3.4, bz + Math.sin(a) * r * out(p)); m.rotation.set(p * 9 + i, p * 7, i); m.scale.setScalar(Math.max(0.0001, 1 - seg(p, 0.75, 1))) })
    }
  },
}
void [TAU, clamp, gold, pop]
