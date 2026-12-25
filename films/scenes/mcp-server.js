// AI connectors: assistants plug into 4TP, read what they may, and prepare work for a yes.
import { C, PI, THREE, TONE, TOP, appBar, at, ball, box, bump, chip, decal, ease, glow, gold, group, logo, mix, out, plate, round, seg, set, tablet, text, tick, tube, visit, wave } from '../kit.js'
import { plug } from '../parts.js'

const T = 8
const WHO = [['Claude', C.coral], ['ChatGPT', C.mint], ['Gemini', C.sky]]

export default {
  seconds: T,
  build(stage) {
    const { scene, square } = stage
    set(stage, TONE.sky, { w: square ? 8.4 : 11.2, d: 5.8, r: 1.6 })
    const hx = square ? 1.55 : 0.55, hz = 1.15, side = 0.98
    const mark = decal(1.35, 0.55, 260, (g, W) => logo(g, 0, 8, W, '#ffffff'), 0.7); mark.position.set(0, 1.12, 1.005)
    const hub = group(plate(2.7, 2.7, 0.24, 0.4, C.violet), plate(2.74, 2.74, 0.06, 0.4, gold(), 0, 0.1, 0), box(1.95, 1.75, 1.95, 0.32, C.ink, 0, 1.12, 0), mark)
    const lamp = [0, 1, 2].map((i) => { const m = ball(0.07, glow('#4de39a', 1), -0.62 + i * 0.2, 1.72, 0.985); hub.add(m); return m })
    scene.add(at(hub, hx, TOP, hz))
    const lanes = WHO.map(([name, color], i) => {
      const z = hz + (i - 1) * 0.78, y = TOP + [1.62, 1.12, 0.66][i]
      const p = plug(color); p.scale.setScalar(0.86); scene.add(p)
      const socket = at(box(0.1, 0.5, 0.5, 0.05, color), hx - side - 0.02, y, hz + (i - 1) * 0.56); scene.add(socket)
      const tag = chip(name, { size: 0.3 }); scene.add(tag)
      const sx = square ? -4.6 : -5.9
      const pulse = [0, 1].map(() => { const b = ball(0.11, glow('#ffffff', 1.1)); b.castShadow = false; scene.add(b); return b })
      return { p, tag, y, z: hz + (i - 1) * 0.56, sx, pulse, color, cable: null, start: z }
    })
    // Cables hang between the edge and the plug: redrawn as the plug moves.
    const cables = lanes.map(({ color }) => { const m = tube([[0, 0, 0], [1, 0, 0], [2, 0, 0]], 0.06, color); m.userData.live = true; scene.add(m); return m })
    const curve = (l, x) => new THREE.CatmullRomCurve3([[l.sx, TOP + 0.09, l.start + 0.25], [mix(l.sx, x, 0.35), TOP + 0.09, l.start + 0.2], [mix(l.sx, x, 0.72), mix(TOP + 0.1, l.y, 0.35), l.z + 0.06], [x - 0.62, l.y, l.z], [x - 0.38, l.y, l.z]].map((p) => new THREE.Vector3(...p)))
    const yes = chip('You approve', { check: true, size: 0.36 }); scene.add(yes)

    const ON = [0.95, 1.35, 1.75]
    const screen = tablet(stage, square ? 5.7 : 5, square ? 3.4 : 3.3, (g, t, H) => {
      const fade = 1 - seg(t, 7.3, 7.6), ok = t > 5.6 && fade > 0.5
      appBar(g, 'AI Connectors', ok ? 'Approved' : t > 3.0 && fade > 0.5 ? 'Needs your yes' : 'Connecting', ok ? 'ok' : t > 3.0 && fade > 0.5 ? 'warn' : 'info')
      WHO.forEach(([n, c], i) => { const y = 180 + i * 78, on = t > ON[i] + 0.35 && fade > 0.4; g.beginPath(); g.arc(76, y, 24, 0, 7); g.fillStyle = c; g.fill(); text(g, n, 122, y, 44, { weight: 600 }); round(g, 846, y - 27, 104, 54, 27, on ? '#2f9e63' : '#d9d4e6'); g.beginPath(); g.arc(on ? 923 : 873, y, 21, 0, 7); g.fillStyle = '#fff'; g.fill() })
      const q = out(seg(t, 3.0, 3.5)) * fade
      round(g, 32, H - 184, 936, 154, 44, q > 0 ? (ok ? '#1d7a4a' : '#ece6fb') : '#f6f3fb')
      g.globalAlpha = q; text(g, 'Draft invoice, Gulf Star', 76, H - 128, 42, { color: ok ? '#fff' : C.ink }); text(g, 'AED 12,400', 76, H - 76, 40, { weight: 500, color: ok ? '#e4f6ea' : '#5a5568' })
      round(g, 724, H - 148, 212, 82, 41, ok ? '#ffffff33' : C.ink); if (ok) tick(g, 830, H - 107, 40, '#fff'); else text(g, 'Approve', 830, H - 105, 38, { align: 'center', color: '#fff', weight: 650 }); g.globalAlpha = 1
    })
    scene.add(at(screen, square ? -0.1 : 2.75, square ? 5.05 : 4.25, square ? -1.5 : -1.45, square ? 0 : -0.18)); screen.rotation.x = -0.09

    return (t) => {
      const v = stage.view
      Object.assign(v, square ? { at: [0, 3.1, 0], far: 22.4, lift: 0.27 } : { at: [0.1, 2.6, 0], far: 18.8, lift: 0.26 })
      v.turn = -0.04 + 0.14 * wave(t, T); v.lift += 0.03 * wave(t, T, 1, 1.2)
      lanes.forEach((l, i) => {
        const inn = ease(seg(t, ON[i] - 0.75, ON[i] + 0.1)), off = ease(seg(t, 7.0 + i * 0.12, 7.6 + i * 0.12)), k = inn - off
        const x = mix(l.sx + 1.5, hx - side - 0.72, k) + bump(t, ON[i] + 0.1, 0.25) * 0.05
        l.p.position.set(x, l.y, l.z); l.p.rotation.x = (1 - k) * 0.5
        const path = curve(l, x)
        cables[i].geometry.dispose(); cables[i].geometry = new THREE.TubeGeometry(path, 60, 0.06, 12)
        l.pulse.forEach((b, j) => { const go = seg(t, ON[i] + 0.3, ON[i] + 0.4) * (1 - seg(t, 6.7, 6.9)), u = ((t * 0.8 + j * 0.5 + i * 0.21) % 1); b.visible = go > 0; b.position.copy(path.getPointAt(u)); b.position.y += 0.05; b.scale.setScalar(Math.max(0.0001, go * Math.sin(u * PI) * 1.25)) })
        const cx = x - 0.95; at(l.tag, cx - (square ? 0.15 : 0.2), l.y + 0.62, l.z + 0.12); l.tag.scale.setScalar(visit(t, ON[i] - 0.2, 6.9 + i * 0.1)); l.tag.visible = t > ON[i] - 0.2 && t < 7.3 + i * 0.1
        lamp[i].scale.setScalar(t > ON[i] + 0.2 && t < 7.1 ? 1.25 + 0.3 * Math.sin(t * 8 + i) : 0.4)
      })
      const beat = Math.max(...ON.map((o) => bump(t, o + 0.05, 0.3)), bump(t, 5.6, 0.45) * 1.6)
      hub.scale.set(1 + 0.025 * beat, 1 - 0.03 * beat, 1 + 0.025 * beat)
      yes.scale.setScalar(visit(t, 5.6, 6.9)); yes.visible = t > 5.6 && t < 7.25; at(yes, hx + (square ? 0.35 : 0.5), TOP + 2.45 + out(seg(t, 5.6, 6.3)) * 0.35, hz + 0.9)
    }
  },
}
void round
