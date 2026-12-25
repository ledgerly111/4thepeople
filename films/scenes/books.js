// Books: every entry drops a coin on the scales until both sides weigh the same.
import { C, PI, TONE, TOP, appBar, at, box, bump, chip, ease, group, max, mix, money, out, plate, round, row, seg, set, tablet, text, tick, visit, wave } from '../kit.js'
import { coin, ledger, scales } from '../parts.js'

const T = 8
const ROWS = [['Bank', 2100, 0], ['Sales', 0, 2000], ['VAT to pay', 0, 100]]
const LAND = [1.15, 2.75, 3.85]

export default {
  seconds: T,
  build(stage) {
    const { scene, square } = stage
    set(stage, TONE.peach, { w: square ? 8.2 : 11, d: 5.6, r: 1.6 })
    const sx = square ? -0.7 : -2.55, sz = 1.05
    const s = scales(); scene.add(at(s, sx, TOP, sz)); s.scale.setScalar(square ? 0.9 : 1.02)
    // Left: 3 coins for the bank. Right: 2 for sales, a small one for VAT.
    const falling = [[0, 0, 0], [0, 0.16, 1], [0, 0.3, 2], [1, 0, 3], [1, 0.16, 4], [2, 0, 5]].map(([line, d, k]) => { const c = k === 5 ? coin(C.coral) : coin(); s.add(c); return { c, line, at: LAND[line] + d, k } })
    const place = [[-0.26, 0.12], [0.28, 0.1], [0.02, -0.3], [-0.24, 0.05], [0.3, -0.1], [0.05, 0.36]]
    // Money growing in columns
    const cols = (square ? [1.9, 2.75] : [1.2, 2.1, 3.0]).map((x, i) => Array.from({ length: [4, 6, 9][i + (square ? 1 : 0)] }, (_, k) => { const c = coin(); scene.add(c); c.rotation.y = k; return { c, x, k } }))
    if (!square) scene.add(at(ledger(), 4.2, TOP, 0.3, -0.4))
    const tag = chip('Balanced', { check: true, size: 0.38 }); scene.add(tag)

    const screen = tablet(stage, square ? 5.6 : 5.3, square ? 3.5 : 3.45, (g, t, H) => {
      const n = LAND.filter((l) => t > l).length, fade = 1 - seg(t, 7.5, 7.85), even = n === 3 && fade > 0.4
      appBar(g, 'Journal', even ? 'Balanced' : 'Posting', even ? 'ok' : 'lilac')
      text(g, 'Debit', 690, 164, 34, { align: 'right', color: '#6a6579' }); text(g, 'Credit', 952, 164, 34, { align: 'right', color: '#6a6579' })
      let dr = 0, cr = 0
      ROWS.forEach(([name, d, c], i) => {
        const p = out(seg(t, LAND[i], LAND[i] + 0.4)) * fade, y = 230 + i * 82, q = out(seg(t, LAND[i], LAND[i] + 0.5)) * fade
        dr += d * q; cr += c * q
        if (p > 0) row(g, y, name, c ? money(c, 0) : '', p, { size: 44 })
        if (p > 0 && d) { g.globalAlpha = p; text(g, money(d, 0), 690 + (1 - p) * 60, y, 44, { align: 'right', weight: 650 }); g.globalAlpha = 1 }
      })
      round(g, 32, H - 166, 936, 136, 44, even ? '#1d7a4a' : C.ink)
      if (even) { g.beginPath(); g.arc(98, H - 98, 32, 0, 7); g.fillStyle = '#ffffff33'; g.fill(); tick(g, 98, H - 98, 32, '#fff') }
      text(g, 'Total', even ? 152 : 78, H - 96, 46, { color: '#fff' }); text(g, money(dr, 0), 690, H - 95, 64, { align: 'right', color: '#fff', face: 'Outfit' }); text(g, money(cr, 0), 940, H - 95, 64, { align: 'right', color: '#fff', face: 'Outfit' })
    })
    scene.add(at(screen, square ? 0 : 2.15, square ? 5.55 : 3.95, -1.45, square ? 0 : -0.12))
    screen.rotation.x = -0.09

    const tiltAt = (t) => { const w = (l, k) => out(seg(t, l, l + 0.5)) * k; return (w(LAND[0], 0.2) - w(LAND[1], 0.165) - w(LAND[2], 0.035)) * (1 - ease(seg(t, 7.2, 7.8))) }
    return (t) => {
      const v = stage.view
      Object.assign(v, square ? { at: [0, 3.45, 0], far: 22.8, lift: 0.22 } : { at: [0, 2.5, 0], far: 18, lift: 0.22 })
      v.turn = 0.15 * wave(t, T); v.lift += 0.03 * wave(t, T, 1, 1.2)
      // A soft spring after every landing
      const ring0 = LAND.reduce((a, l, i) => a + (t > l && t < l + 1.6 ? Math.exp(-(t - l) * 3) * Math.sin((t - l) * 11) * [0.05, -0.04, -0.018][i] : 0), 0)
      s.userData.tilt(tiltAt(t) + ring0)
      falling.forEach(({ c, line, at: l, k }) => {
        const pan = s.userData.pans[line ? 1 : 0].position, p = seg(t, l - 0.45, l), y = pan.y - 1.36, off = ease(seg(t, 7.1 + k * 0.04, 7.5 + k * 0.04))
        const lift = [0, 0.02, 0.12, 0, 0.05, 0.12][k]
        c.visible = p > 0 && off < 1
        c.position.set(pan.x + place[k][0], y + lift + (1 - p * p) * 3 + off * 1.2, place[k][1]); c.rotation.set((1 - p) * 5, k, (1 - p) * 2); c.scale.setScalar(max(0.0001, (k === 5 ? 0.8 : 1) * (1 - off)))
      })
      cols.forEach((col, i) => col.forEach(({ c, x, k }) => {
        const l = 4.25 + i * 0.14 + k * 0.13, p = seg(t, l, l + 0.26), off = ease(seg(t, 7.2 + k * 0.03, 7.55 + k * 0.03))
        c.visible = p > 0 && off < 1
        c.position.set(x, TOP + k * 0.115 + (1 - p * p) * 1.6, square ? 2.05 : 1.7); c.scale.setScalar(max(0.0001, 1 - off))
      }))
      const l = 4.0; tag.scale.setScalar(visit(t, l, 6.6)); tag.visible = t > l && t < 6.95
      at(tag, sx, TOP + (square ? 2.75 : 3.2) + out(seg(t, l, l + 0.8)) * 0.35, sz + 0.75)
    }
  },
}
void [PI, box, bump, group, mix, plate]
