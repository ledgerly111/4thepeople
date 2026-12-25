// CRM: people climb from new, to quoted, to won.
import { C, PI, TONE, TOP, TAU, appBar, at, box, bump, chip, decal, ease, gold, group, mix, money, out, plate, pop, round, seg, set, tablet, text, visit, wave, cyl, lathe, ring } from '../kit.js'
import { person } from '../parts.js'

const T = 8
const STEPS = [['New', C.sky], ['Quoted', C.yellow], ['Won', C.mint]]
const FOLK = [[C.coral, '#eab48e', '#2a2030'], [C.violet, '#b97a50', '#1b1826'], [C.paper, '#d79a72', '#fff4e3']]
const MOVES = [[0.9, 0, 0, 1], [2.5, 1, 0, 1], [3.9, 0, 1, 2], [5.4, 1, 1, 2]] // when, who, from, to

export default {
  seconds: T,
  build(stage) {
    const { scene, square } = stage
    set(stage, TONE.pink, { w: square ? 8.2 : 11, d: 5.6, r: 1.6 })
    const gap = square ? 2.35 : 2.6, x0 = square ? 0 : -1.35, z0 = 1.2, high = [0.6, 1.25, 1.95]
    STEPS.forEach(([name, color], i) => {
      const x = x0 + (i - 1) * gap, w = gap - 0.18
      const d = decal(w * 0.8, 0.36, 260, (c, W, H) => text(c, name, W / 2, H * 0.52, 74, { align: 'center', weight: 700 }), 0.2)
      d.position.set(x, TOP + high[i] - 0.34, z0 + 1.105)
      scene.add(plate(w, 2.2, high[i], 0.24, color, x, TOP, z0), plate(w + 0.05, 2.25, 0.05, 0.24, gold(), x, TOP + high[i] - 0.13, z0, 0.02), d)
    })
    const spot = (k, who) => [x0 + (k - 1) * gap + (who === 0 ? -0.5 : who === 1 ? 0.5 : 0), TOP + high[k] + 0.01, z0 + (who === 2 ? -0.35 : 0.2)]
    const folk = FOLK.map((f) => { const p = person(...f); scene.add(p); return p })
    const cup = group(cyl(0.34, 0.14, 0.04, C.ink), cyl(0.09, 0.3, 0.03, gold(), 0, 0.14, 0), lathe([[0.001, 0.4], [0.2, 0.42], [0.36, 0.62], [0.42, 1.0], [0.38, 1.0], [0.3, 0.66], [0.001, 0.5]], gold()), ring(0.17, 0.035, gold(), 0.42, 0.78, 0), ring(0.17, 0.035, gold(), -0.42, 0.78, 0)); scene.add(cup)
    const calls = [chip('Follow up today', { color: C.ink, ink: '#fff', size: 0.32 }), chip('Agreed', { check: true, size: 0.34 }), chip('Agreed', { check: true, size: 0.34 })]; scene.add(...calls)
    const LEADS = [['Gulf Star Contracting', 32000], ['Al Noor Trading', 16500]]
    const state = (t, who) => MOVES.reduce((a, [m, w, , to]) => (w === who && t > m + 0.55 ? to : a), 0)
    const screen = tablet(stage, square ? 5.6 : 5, square ? 3.4 : 3.35, (g, t, H) => {
      const fade = 1 - seg(t, 7.4, 7.7), won = LEADS.reduce((a, [, v], i) => a + v * out(seg(t, MOVES[i + 2][0] + 0.55, MOVES[i + 2][0] + 1.1)), 0) * fade
      appBar(g, 'Leads', t < 0.9 ? '2 new today' : won > 40000 ? 'All agreed' : 'Follow-ups', won > 40000 ? 'ok' : 'lilac')
      LEADS.forEach(([n, v], i) => {
        const s = fade > 0.5 ? state(t, i) : 0, y = 152 + i * 124
        round(g, 32, y, 936, 108, 32, '#f6f3fb'); text(g, n, 66, y + 38, 42, { weight: 650 }); text(g, `AED ${money(v, 0)}`, 66, y + 80, 32, { weight: 500, color: '#6a6579' })
        const [bg, ink] = [['#dbe9ff', '#1f55a0'], ['#ffedc4', '#7a4b00'], ['#d6f4df', '#15653b']][s]
        round(g, 744, y + 24, 196, 60, 30, bg); text(g, STEPS[s][0], 842, y + 55, 34, { align: 'center', weight: 650, color: ink })
      })
      round(g, 32, H - 176, 936, 146, 44, won > 40000 ? '#1d7a4a' : C.ink); text(g, 'Won this week', 78, H - 101, 46, { color: '#fff' }); text(g, money(won, 0), 922, H - 99, 84, { color: '#fff', align: 'right', face: 'Outfit', track: -0.02 })
    })
    scene.add(at(screen, square ? 0 : 3.0, square ? 5.75 : 4.45, -1.4, square ? 0 : -0.16)); screen.rotation.x = -0.09

    return (t) => {
      const v = stage.view
      Object.assign(v, square ? { at: [0, 3.45, 0], far: 23.2, lift: 0.24 } : { at: [0.1, 2.85, 0], far: 19.2, lift: 0.24 })
      v.turn = 0.02 + 0.14 * wave(t, T); v.lift += 0.03 * wave(t, T, 1, 1.2)
      folk.forEach((p, who) => {
        const born = who === 2 ? -9 : 0.05 + who * 0.2, gone = 7.35 + who * 0.1
        let [x, y, z] = spot(0, who), turn = 0, hop = 0
        for (const [m, w, from, to] of MOVES) if (w === who && t > m) { const q = seg(t, m, m + 0.55), a = spot(from, who), b = spot(to, who); x = mix(a[0], b[0], ease(q)); y = mix(a[1], b[1], q) + Math.sin(q * PI) * 0.95; z = mix(a[2], b[2], q); turn = q < 1 ? q * TAU : 0; hop = bump(t, m + 0.55, 0.3) + bump(t, m - 0.18, 0.2) }
        if (who === 2) { [x, y, z] = [spot(0, 2)[0] + 0.05, spot(0, 2)[1], z0 - 0.6]; hop = 0.4 + 0.4 * wave(t, T, 6) }
        const s = who === 2 ? 0.86 : Math.max(0.0001, Math.min(1.1, pop(t, born)) * (1 - ease(seg(t, gone, gone + 0.35))))
        p.position.set(x, y, z); p.rotation.y = turn + 0.15 * wave(t, T, 2, who); p.scale.set(s * (1 + 0.1 * hop), s * (1 - 0.13 * hop), s * (1 + 0.1 * hop))
      })
      const c = pop(t, 6.05, 0.7) * (1 - ease(seg(t, 7.35, 7.7))); cup.scale.setScalar(Math.max(0.0001, c * 1.05)); cup.visible = t > 6.05 && t < 7.7
      cup.position.set(x0 + gap, TOP + high[2] + 0.02 + 0.05 * Math.sin(t * 5), z0 - 0.65); cup.rotation.y = t * 1.2
      const when = [1.55, 4.5, 6.0], ends = [2.75, 5.3, 7.0], on = [spot(1, 0), spot(2, 0), spot(2, 1)]
      calls.forEach((k, i) => { k.scale.setScalar(visit(t, when[i], ends[i])); k.visible = t > when[i] && t < ends[i] + 0.35; at(k, on[i][0] + (i === 0 ? -0.2 : square ? -0.6 : i === 1 ? -1.6 : -2.6), on[i][1] + (i && !square ? 0.85 : 1.55) + out(seg(t, when[i], when[i] + 0.8)) * 0.3, z0 + 0.95) })
    }
  },
}
void box
