// Typing centre: the card is scanned, the form fills itself, the paper is stamped and filed.
import { C, PI, TONE, TOP, THREE, appBar, at, box, bump, chip, clay, cyl, decal, ease, glow, gold, group, mesh, mix, out, plate, round, seg, set, slab, tablet, text, visit, wave } from '../kit.js'
import { idCard, passport, stamp } from '../parts.js'

const T = 8.5
const HIT = 5.15

export default {
  seconds: T,
  build(stage) {
    const { scene, square } = stage
    set(stage, TONE.lilac, { w: square ? 8.4 : 11.2, d: 5.8, r: 1.6 })
    const cz = 1.2, cw = square ? 7.4 : 9.8, y0 = TOP + 0.83
    scene.add(at(group(box(cw, 0.72, 2.7, 0.2, C.violet, 0, 0.36, 0), box(cw + 0.06, 0.1, 2.76, 0.05, gold(), 0, 0.62, 0), plate(cw + 0.12, 2.82, 0.13, 0.3, C.cream, 0, 0.7, 0)), 0, TOP, cz))

    const ax = square ? -2.15 : -2.9
    const bed = group(plate(2.7, 1.95, 0.26, 0.2, '#3a3550'), plate(2.45, 1.66, 0.03, 0.12, clay('#cfe4ff', { roughness: 0.1, clearcoat: 1 }), 0, 0.25, 0), box(2.5, 0.05, 0.05, 0.02, gold(), 0, 0.2, 0.99))
    scene.add(at(bed, ax, y0, cz + 0.1, 0.06))
    const light = mesh(new THREE.BoxGeometry(0.07, 0.03, 1.6), glow('#59f0b0', 1.6)); light.castShadow = false; bed.add(light)
    const sheen = mesh(new THREE.PlaneGeometry(0.62, 1.6), new THREE.MeshBasicMaterial({ color: '#59f0b0', transparent: true, opacity: 0.28, depthWrite: false })); sheen.castShadow = sheen.receiveShadow = false; sheen.rotation.x = -PI / 2; bed.add(sheen)
    const id = idCard(); scene.add(id)

    const px = square ? 0.95 : 0.7
    const page = (c, W, H, inked) => {
      round(c, 0, 0, W, H, 14, '#fffdf9'); text(c, 'Application', 34, 58, 46, { weight: 700, face: 'Outfit' }); round(c, 34, 92, W - 68, 5, 2, C.violet)
      for (let i = 0; i < 5; i++) { round(c, 34, 128 + i * 52, 88, 16, 8, '#cfc8e0'); round(c, 144, 122 + i * 52, [220, 260, 190, 240, 160][i], 28, 10, '#ece6fb') }
      if (inked) { c.save(); c.translate(W * 0.63, H * 0.77); c.rotate(-0.16); c.strokeStyle = '#1d8a55'; c.lineWidth = 10; c.beginPath(); c.roundRect(-136, -50, 272, 100, 20); c.stroke(); text(c, 'APPROVED', 0, 3, 46, { align: 'center', weight: 700, color: '#1d8a55' }); c.restore() }
    }
    const paper = decal(1.62, 2.06, 260, page, 0.35), sheet = group(slab(1.64, 2.08, 0.03, 0.04, C.paper, 0, 0, 0, 0.012), paper); paper.position.z = 0.034
    scene.add(sheet)
    let inked = false
    const ink = (on) => { if (on !== inked) { inked = on; paper.userData.paint(on) } }
    const press = stamp(); scene.add(press); press.scale.setScalar(square ? 0.9 : 1)
    scene.add(at(group(cyl(0.6, 0.1, 0.04, C.ink), cyl(0.48, 0.12, 0.03, C.green)), square ? 2.55 : 2.6, y0, cz + 0.85))

    const fx = square ? 2.6 : 3.8
    const file = group(slab(1.9, 1.35, 0.08, 0.1, C.yellow, 0, 0.7, -0.16), slab(0.7, 0.24, 0.08, 0.06, C.yellow, -0.5, 1.45, -0.16), slab(1.9, 1.15, 0.08, 0.1, C.orange, 0, 0.6, 0.14)); file.rotation.x = -0.12
    const folder = group(file); scene.add(at(folder, fx, y0, square ? cz - 0.75 : cz - 0.45, -0.22)); if (square) folder.scale.setScalar(0.86)
    if (!square) { const p1 = passport(), p2 = passport('#23457a'); p1.rotation.set(-PI / 2 + 0.02, 0, 0.35); p2.rotation.set(-PI / 2, 0, -0.1); scene.add(at(p2, -0.95 + 2.95, y0 + 0.01, cz - 0.75), at(p1, 2.05, y0 + 0.17, cz - 0.7)); p1.scale.setScalar(0.62); p2.scale.setScalar(0.62) }
    const tags = [chip('Card read', { color: C.ink, ink: '#fff', size: 0.34 }), chip('Ready for pickup', { check: true, size: 0.34 })]; scene.add(...tags)

    const FIELDS = [['Name', 'Sample Customer'], ['Number', '784-0000-0000'], ['Expires', '14 Jan 2027']]
    const screen = tablet(stage, square ? 5.6 : 5.4, square ? 3.5 : 3.45, (g, t, H) => {
      const st = t < 0.7 ? ['Walk-in', 'lilac'] : t < 2.0 ? ['Reading card', 'info'] : t < HIT ? ['Typing done', 'info'] : t < 7.9 ? ['Ready', 'ok'] : ['Walk-in', 'lilac']
      appBar(g, 'Work order 1042', ...st)
      const fade = 1 - seg(t, 7.8, 8.2)
      FIELDS.forEach(([k, val], i) => { const s0 = 1.5 + i * 0.5, n = Math.floor(val.length * seg(t, s0, s0 + 0.5)); const y = 150 + i * 88; round(g, 40, y, 920, 74, 22, '#f5f2fb'); text(g, k, 68, y + 39, 36, { weight: 500, color: '#6a6579' }); g.globalAlpha = fade; text(g, val.slice(0, n), 264, y + 39, 42, { weight: 650 }); g.globalAlpha = 1 })
      const p = out(seg(t, 3.2, 3.8)) * fade
      round(g, 32, H - 182, 458, 150, 40, '#ece6fb'); text(g, 'Government fee', 64, H - 138, 34, { weight: 550, color: '#4d35a0' }); text(g, (370 * p).toFixed(2), 64, H - 82, 68, { face: 'Outfit' })
      round(g, 510, H - 182, 458, 150, 40, '#d6f4df'); text(g, 'Your fee', 542, H - 138, 34, { weight: 550, color: '#15653b' }); text(g, (50 * p).toFixed(2), 542, H - 82, 68, { face: 'Outfit' })
    })
    scene.add(at(screen, square ? 0 : 0.35, square ? 4.55 : 4.0, -1.3, square ? 0 : -0.04))
    screen.rotation.x = -0.09

    return (t) => {
      const v = stage.view
      Object.assign(v, square ? { at: [0, 2.95, 0], far: 22, lift: 0.32 } : { at: [0, 2.5, 0], far: 18, lift: 0.31 })
      v.turn = 0.02 + 0.14 * wave(t, T); v.lift += 0.035 * wave(t, T, 1, 1.2)
      // Card drops onto the scanner, is read, and flies back to its owner.
      const come = ease(seg(t, 0.05, 0.7)), back = ease(seg(t, 2.3, 3.0)), flat = come - back
      id.position.set(ax - (1 - come) * 1.4 - back * 1.4, mix(y0 + 2.3, y0 + 0.3, flat) + (come < 1 ? Math.sin(come * PI) * 0.4 : 0), cz + 0.1 + (1 - flat) * 0.4)
      id.rotation.set(-PI / 2 * flat - 0.2 * (1 - flat), 0, 0.25 * (1 - flat) + 0.06 * flat)
      id.scale.setScalar(Math.max(0.0001, Math.min(out(seg(t, 0.02, 0.35)), 1 - ease(seg(t, 2.75, 3.1)))))
      const s = seg(t, 0.8, 1.9); light.visible = sheen.visible = s > 0 && s < 1
      light.position.set(-1.15 + s * 2.3, 0.37, 0); sheen.position.set(light.position.x - 0.32, 0.365, 0)
      // Paper prints from the back of the desk, takes the stamp, and is filed.
      const print = ease(seg(t, 3.0, 3.75)), away = ease(seg(t, 6.0, 6.9))
      sheet.visible = print > 0 && t < 7.6
      sheet.position.set(mix(px, fx, away), y0 + 0.02 + Math.sin(away * PI) * 1.7 + away * 0.75, mix(cz + 0.15 - (1 - print) * 1.4, folder.position.z + 0.02, away))
      sheet.rotation.set(-PI / 2 * (1 - away) - 0.12 * away, -0.22 * away, -0.08 * (1 - away))
      sheet.scale.setScalar(Math.max(0.0001, out(seg(t, 3.0, 3.35)) * (1 - 0.32 * away) * (1 - ease(seg(t, 7.3, 7.6)))))
      ink(t > HIT && t < 7.7)
      const over = ease(seg(t, 4.0, 4.6)), fall = ease(seg(t, 4.75, HIT)), rise = ease(seg(t, HIT + 0.2, 5.7)), leave = ease(seg(t, 5.5, 6.2))
      const hx = square ? 2.55 : 2.6, tx = px + 0.27, k = over - leave
      press.position.set(mix(hx, tx, k), y0 + 0.12 + Math.sin(Math.max(0, Math.min(1, k)) * PI) * 0.2 + 1.35 * (over - fall + rise - leave) * (k > 0 ? 1 : 0), mix(cz + 0.85, cz + 0.75, k))
      press.rotation.set(0, 0.12 * k, 0)
      const hit = bump(t, HIT, 0.22); sheet.position.y -= hit * 0.01; folder.scale.setScalar((square ? 0.86 : 1) * (1 + 0.05 * bump(t, 6.85, 0.35)))
      at(tags[0], ax + 0.2, y0 + 1.15 + out(seg(t, 1.9, 2.6)) * 0.4, cz + 1.2); tags[0].scale.setScalar(visit(t, 1.95, 3.0)); tags[0].visible = t > 1.95 && t < 3.35
      at(tags[1], fx - (square ? 0.75 : 0.5), y0 + 1.75 + out(seg(t, 6.85, 7.4)) * 0.3, cz + 0.6); tags[1].scale.setScalar(visit(t, 6.9, 8.0)); tags[1].visible = t > 6.9 && t < 8.35
    }
  },
}
