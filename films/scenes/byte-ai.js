// BYTE: someone asks, BYTE reads the figures, the answer stands up as a chart, and waits for a yes.
import { C, PI, TONE, TOP, appBar, at, ball, box, bump, card, chip, clay, cyl, ease, gold, group, mix, out, plate, pop, ring, round, seg, set, tablet, text, visit, wave } from '../kit.js'
import { robot } from '../parts.js'

const T = 8
const BARS = [0.45, 0.6, 0.5, 0.78, 0.66, 0.92, 1.25]

export default {
  seconds: T,
  build(stage) {
    const { scene, square } = stage
    set(stage, TONE.lilac, { w: square ? 8.2 : 11, d: 5.6, r: 1.6 })
    const rx = square ? -2.0 : -3.15, rz = 0.95
    scene.add(at(group(cyl(1.35, 0.26, 0.1, C.violet), ring(1.33, 0.035, gold(), 0, 0.15, 0).rotateX(PI / 2)), rx, TOP, rz))
    const bot = robot(); scene.add(at(bot, rx, TOP + 0.26, rz)); bot.scale.setScalar(square ? 0.9 : 1.08)
    const bx = square ? 0.35 : -0.35, bw = square ? 0.52 : 0.62
    scene.add(plate(BARS.length * bw + 0.45, 1.3, 0.16, 0.2, C.violet, bx + BARS.length * bw * 0.5 - bw / 2, TOP, 1.75))
    const bars = BARS.map((h, i) => { const b = group(box(bw * 0.68, 1, 0.5, 0.12, [C.lilac, C.pink, C.sky, C.yellow, C.mint, C.orange, C.ink][i], 0, 0.5, 0)); scene.add(at(b, bx + i * bw, TOP + 0.14, 1.75)); return b })
    const ask = card(square ? 3.9 : 4.1, 0.86, (g, W, H) => text(g, 'What did we sell today?', W / 2, H * 0.53, 66, { align: 'center', color: '#fff', weight: 600 }), { color: C.ink, r: 0.42 })
    const no = chip('It will wait for you', { size: 0.3 }), yes = chip('Approved', { check: true, size: 0.4 })
    scene.add(ask, no, yes)
    const dots = [0, 1, 2].map((i) => { const d = ball(0.12, C.violet); scene.add(d); d.userData.i = i; return d })

    const screen = tablet(stage, square ? 5.8 : 5.4, square ? 3.35 : 3.4, (g, t, H) => {
      const p = out(seg(t, 2.5, 3.5)), fade = 1 - seg(t, 7.4, 7.7), look = t > 1.2 && t < 2.5
      appBar(g, 'BYTE', look ? 'Reading sales' : t > 6.05 && t < 7.5 ? 'Order sent' : t > 4.8 && t < 6.05 ? 'Waits for you' : 'Ready', look ? 'info' : t > 6.05 && t < 7.5 ? 'ok' : t > 4.8 && t < 6.05 ? 'warn' : 'lilac')
      const idle = Math.max(1 - seg(t, 2.2, 2.45), seg(t, 7.6, 7.85))
      g.globalAlpha = idle; text(g, 'Good morning.', 52, 226, 92, { face: 'Outfit', track: -0.03 }); text(g, 'What do you need?', 52, 326, 92, { face: 'Outfit', track: -0.03, color: C.deep }); round(g, 48, H - 158, 904, 112, 56, '#f1eef9'); text(g, look ? 'Reading your sales' : 'Ask in English or Arabic', 96, H - 100, 42, { weight: 500, color: '#6a6579' })
      g.globalAlpha = p * fade
      text(g, 'Today', 52, 182, 42, { color: '#6a6579' }); text(g, `AED ${Math.round(12650 * p).toLocaleString('en-US')}`, 48, 278, 132, { face: 'Outfit', track: -0.035 })
      text(g, '214 receipts, 8% more than last Friday', 52, 378, 41, { weight: 550 })
      g.globalAlpha = 1
      const q = pop(t, 4.75, 0.5) * fade, ok = t > 6.0
      if (q > 0.01) { g.globalAlpha = Math.min(1, q); round(g, 32, H - 172, 936, 142, 44, ok ? '#1d7a4a' : '#ece6fb'); text(g, 'Order rice, 40 bags', 76, H - 99, 46, { color: ok ? '#fff' : C.ink }); round(g, 700, H - 140, 236, 78, 39, ok ? '#ffffff33' : C.ink); text(g, ok ? 'Approved' : 'Approve', 818, H - 99, 38, { align: 'center', color: '#fff', weight: 650 }); g.globalAlpha = 1 }
    })
    scene.add(at(screen, square ? 0 : 1.9, square ? 5.45 : 4.15, -1.4, square ? 0 : -0.14)); screen.rotation.x = -0.09

    return (t) => {
      const v = stage.view
      Object.assign(v, square ? { at: [0, 3.3, 0], far: 22.6, lift: 0.2 } : { at: [0, 2.6, 0], far: 18.6, lift: 0.2 })
      v.turn = 0.14 * wave(t, T); v.lift += 0.03 * wave(t, T, 1, 1.2)
      const { head, la, ra } = bot.userData
      const hop = bump(t, 6.05, 0.45)
      bot.position.y = TOP + 0.26 + 0.02 + 0.03 * wave(t, T, 4) + hop * 0.45
      bot.rotation.y = 0.28 + 0.08 * wave(t, T) + ease(seg(t, 1.2, 1.7)) * 0.3 - ease(seg(t, 2.6, 3.1)) * 0.3
      head.rotation.set(0.03 * wave(t, T, 3), 0, 0.05 * wave(t, T, 2, 1) + 0.12 * bump(t, 0.6, 0.7))
      const hello = seg(t, 7.0, 7.25) + (1 - seg(t, 0.35, 0.6)) // waves across the join
      const cheer = Math.max(bump(t, 5.95, 0.9), 0)
      ra.rotation.z = 0.35 + Math.min(1, hello) * (2.0 + 0.32 * Math.sin(t * PI * 4)) + cheer * 2.1
      la.rotation.z = -0.35 - cheer * 2.1
      ask.scale.setScalar(visit(t, 0.35, 2.3)); ask.visible = t > 0.35 && t < 2.65
      at(ask, square ? 0.95 : 0.55, TOP + 1.9 + out(seg(t, 0.35, 1.2)) * 0.35, 2.3)
      dots.forEach((d, i) => { const on = seg(t, 1.25, 1.4) * (1 - seg(t, 2.4, 2.55)); d.visible = on > 0; d.scale.setScalar(Math.max(0.0001, on)); d.position.set(rx + (square ? 1.0 : 1.35) + i * 0.32, TOP + 3.6 + 0.13 * Math.sin(t * 9 - i * 0.9), rz + 0.3) })
      bars.forEach((b, i) => { const h = BARS[i] * 1.35 * Math.max(0.0001, pop(t, 2.45 + i * 0.09, 0.75)) * (1 - ease(seg(t, 7.2 + i * 0.03, 7.6 + i * 0.03))); b.scale.set(1, Math.max(0.06, h), 1) })
      no.scale.setScalar(visit(t, 4.9, 5.8)); no.visible = t > 4.9 && t < 6.15; at(no, rx + (square ? 1.35 : 1.7), TOP + (square ? 3.35 : 3.7), rz + 1.1)
      yes.scale.setScalar(visit(t, 6.05, 7.2)); yes.visible = t > 6.05 && t < 7.55; at(yes, square ? 1.9 : 1.7, TOP + 2.2 + out(seg(t, 6.05, 6.8)) * 0.3, 2.3)
    }
  },
}
void [clay, mix]
