// Mobile shop: the box is scanned, the phone opens into its parts and closes, the warranty lands on it.
import { C, PI, TAU, TONE, TOP, THREE, appBar, at, box, bump, chip, clay, cyl, ease, glow, gold, group, mesh, mix, out, plate, pop, ring, round, seg, set, tablet, text, tick, visit, wave } from '../kit.js'
import { phone, phoneBox, shield } from '../parts.js'

const T = 8
const IMEI = '490154203237518' // Luhn's textbook example, so its check digit is right

export default {
  seconds: T,
  build(stage) {
    const { scene, square } = stage
    set(stage, TONE.pink, { w: square ? 8.2 : 11, d: 5.6, r: 1.6 })
    const px = square ? -1.35 : -2.35, pz = 1.05

    // A turning stand with the phone over it
    scene.add(at(group(cyl(1.35, 0.3, 0.1, C.violet), ring(1.33, 0.035, gold(), 0, 0.16, 0).rotateX(PI / 2), cyl(1.1, 0.05, 0.02, C.cream, 0, 0.29, 0)), px, TOP, pz))
    const handset = phone((c, W, H) => {
      const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#ffb5ea'); g.addColorStop(0.5, '#9f86f0'); g.addColorStop(1, '#6fb0ff')
      round(c, 0, 0, W, H, 62, g)
      round(c, W * 0.36, 26, W * 0.28, 26, 13, '#17151f')
      text(c, '9:41', W / 2, H * 0.25, 108, { align: 'center', weight: 600, color: '#fff', face: 'Outfit' })
      text(c, 'Friday 25 December', W / 2, H * 0.34, 29, { align: 'center', color: '#fff' })
      const tones = [C.coral, C.yellow, C.mint, C.sky, C.paper, C.pink, C.orange, C.lilac]
      tones.forEach((k, i) => round(c, 38 + (i % 4) * 82, H * 0.64 + Math.floor(i / 4) * 96, 64, 64, 20, k))
    })
    const hold = group(handset); scene.add(hold)
    const parcel = at(phoneBox(), square ? 1.95 : 1.05, TOP, square ? 1.35 : 1.35, -0.18); scene.add(parcel)
    const laser = mesh(new THREE.BoxGeometry(1.62, 0.035, 0.03), glow('#ff3a4a', 1.5)); laser.castShadow = false; parcel.add(laser)
    const haze = mesh(new THREE.PlaneGeometry(1.6, 0.26), new THREE.MeshBasicMaterial({ color: '#ff4a5a', transparent: true, opacity: 0.3, depthWrite: false })); haze.castShadow = haze.receiveShadow = false; parcel.add(haze)
    const badge = shield(); scene.add(badge)
    if (!square) { // accessories
      const buds = group(box(0.8, 0.5, 0.42, 0.2, C.sky), box(0.82, 0.05, 0.43, 0.02, gold(), 0, 0.08, 0)); scene.add(at(buds, 3.7, TOP + 0.26, 1.9, -0.4))
      scene.add(at(group(cyl(0.42, 0.1, 0.04, C.ink), cyl(0.32, 0.12, 0.03, C.mint)), 2.75, TOP, 2.15))
    }
    const parts = [chip('Battery', { size: 0.26 }), chip('Board', { size: 0.26 }), chip('Screen', { size: 0.26 })]
    if (!square) scene.add(...parts)

    const said = (t) => (t < 0.5 ? ['Ready to scan', 'lilac'] : t < 1.7 ? ['Reading IMEI', 'info'] : t < 5.3 ? ['Number is right', 'ok'] : ['Warranty on', 'ok'])
    const screen = tablet(stage, square ? 5.6 : 5.3, square ? 3.4 : 3.3, (g, t, H) => {
      appBar(g, 'Phone sale', ...said(t))
      const fade = 1 - seg(t, 7.6, 7.9)
      text(g, 'IMEI', 48, 184, 38, { weight: 600, color: '#6a6579' })
      ;[...IMEI].forEach((d, i) => { const p = out(seg(t, 0.55 + i * 0.07, 0.8 + i * 0.07)) * fade; round(g, 46 + i * 61, 216, 53, 78, 16, p > 0.5 ? '#ece6fb' : '#f3f1f8'); g.globalAlpha = p; text(g, d, 72.5 + i * 61, 257, 44, { align: 'center', weight: 700 }); g.globalAlpha = 1 })
      const ok = pop(t, 1.75, 0.5) * fade
      if (ok > 0.01) { round(g, 46, 324, 908, 88, 30, `rgba(214,244,223,${Math.min(1, ok)})`); g.globalAlpha = Math.min(1, ok); g.beginPath(); g.arc(98, 368, 26 * ok, 0, 7); g.fillStyle = '#2f9e63'; g.fill(); tick(g, 98, 368, 26 * ok, '#fff'); text(g, 'In stock, never sold before', 148, 369, 40, { color: '#15653b' }); g.globalAlpha = 1 }
      const w = pop(t, 5.3, 0.5) * fade
      round(g, 32, H - 176, 936, 146, 44, w > 0.5 ? '#1d7a4a' : C.ink)
      text(g, w > 0.5 ? 'Warranty until' : 'Violet, 256 GB', 78, H - 101, 46, { color: '#fff' })
      text(g, w > 0.5 ? '25 Dec 2027' : '2,499.00', 922, H - 99, 76, { color: '#fff', align: 'right', face: 'Outfit', track: -0.02 })
    })
    scene.add(at(screen, square ? 0 : 1.5, square ? 5.0 : 3.72, -1.45, square ? 0 : -0.12))
    screen.rotation.x = -0.09

    return (t) => {
      const v = stage.view
      Object.assign(v, square ? { at: [0, 3.1, 0], far: 22.2, lift: 0.24 } : { at: [0, 2.42, 0], far: 17.8, lift: 0.22 })
      v.turn = 0.02 + 0.13 * wave(t, T); v.lift += 0.03 * wave(t, T, 1, 1.2)
      // Open between 2 and 5 seconds, then a full turn.
      const open = ease(seg(t, 2.0, 2.9)) * (1 - ease(seg(t, 4.3, 5.0))), gap = square ? 0.62 : 0.78
      handset.userData.layers.forEach((l, i) => { l.position.z = [0, 0.12, 0.12, 0.26][i] + open * (i - 1.5) * gap })
      hold.scale.setScalar(square ? 0.82 : 1)
      hold.position.set(px, TOP + (square ? 1.95 : 2.25) + 0.07 * wave(t, T, 2), pz)
      const spin = ease(seg(t, 6.3, 7.9)) * TAU
      hold.rotation.set(-0.06 - open * 0.04, 0.32 + open * 0.62 + 0.1 * wave(t, T, 1, 2) + spin, 0.04)
      const s = seg(t, 0.45, 1.7), go = s > 0 && s < 1
      laser.visible = haze.visible = go
      laser.position.set(0, 0.24 + 0.78 * (0.5 - 0.5 * Math.cos(s * TAU * 1.5)), 0.64); haze.position.set(0, laser.position.y, 0.63)
      parcel.position.y = TOP + bump(t, 1.7, 0.4) * 0.22
      parcel.rotation.y = -0.18 + bump(t, 1.7, 0.5) * 0.1
      const land = pop(t, 5.15, 0.6) * (1 - ease(seg(t, 7.35, 7.75)))
      badge.scale.setScalar(Math.max(0.0001, land * (square ? 0.85 : 1.05))); badge.visible = t > 5.15 && t < 7.75
      badge.position.set(px + (square ? 0.95 : 1.15), TOP + (square ? 0.95 : 1.05) + (1 - Math.min(1, land)) * 0.6, pz + 1.0); badge.rotation.y = 0.12 + (1 - Math.min(1, land)) * 2
      if (!square) parts.forEach((c, i) => { const l = [2, 1, 3][i]; c.scale.setScalar(visit(t, 2.75 + i * 0.14, 4.15 - i * 0.06, 0.5)); c.visible = t > 2.75 && t < 4.6; const z = handset.userData.layers[l].position.z, a = hold.rotation.y; c.position.set(px + Math.sin(a) * z + [-0.1, -0.35, 0.35][i], TOP + [0.62, 4.15, 0.5][i], pz + Math.cos(a) * z + 0.25) })
    }
  },
}
void [box, clay, mix, plate]
