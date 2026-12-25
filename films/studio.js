// The 3D studio the films are shot in. Every frame is the average of many renders, each with a
// slightly different light, lens position and moment, which gives soft shadows, shaded corners, a
// little depth of field and motion blur. A film is a pure function of time, so it loops cleanly.
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

export const FPS = 30
const { PI, sin, cos, sqrt } = Math

const halton = (i, b) => { let f = 1, r = 0; for (let n = i + 1; n > 0; n = Math.floor(n / b)) { f /= b; r += f * (n % b) } return r }

const quad = (fragmentShader, uniforms, extra) => {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms, fragmentShader, depthTest: false, depthWrite: false, toneMapped: false, ...extra,
    vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }',
  }))
  mesh.frustumCulled = false
  const scene = new THREE.Scene()
  scene.add(mesh)
  return scene
}

// Soft boxes for the reflections.
function softboxes(renderer) {
  const room = new THREE.Scene()
  room.background = new THREE.Color('#b9b2c8')
  const box = (x, y, z, w, h, power) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(power, power, power), side: THREE.DoubleSide }))
    m.position.set(x, y, z)
    m.lookAt(0, 0, 0)
    room.add(m)
  }
  box(-6, 7, 4, 7, 5, 5); box(7, 5, 3, 3, 7, 2.6); box(0, 9, -3, 9, 4, 2.4); box(0, 2, 10, 12, 4, 0.9)
  const pmrem = new THREE.PMREMGenerator(renderer)
  return pmrem.fromScene(room, 0.03).texture
}

export class Studio {
  constructor(width, height, samples) {
    Object.assign(this, { width, height, samples })
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' })
    r.setSize(width, height, false)
    r.shadowMap.enabled = true
    r.shadowMap.type = THREE.PCFShadowMap
    r.autoClear = false
    r.getContext().getExtension('EXT_float_blend')
    this.shot = new THREE.WebGLRenderTarget(width, height, { type: THREE.HalfFloatType, colorSpace: THREE.LinearSRGBColorSpace })
    this.sum = new THREE.WebGLRenderTarget(width, height, { type: THREE.FloatType, depthBuffer: false })
    this.flat = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    this.add = quad('uniform sampler2D a; uniform float k; varying vec2 v; void main(){ gl_FragColor = vec4(min(texture2D(a, v).rgb, vec3(6.)) * k, 1.); }', { a: { value: this.shot.texture }, k: { value: 1 / samples } }, { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation })
    // Khronos' neutral tone curve keeps the brand colours true; then sRGB and a breath of vignette.
    this.finish = quad(`uniform sampler2D a; uniform float swap; varying vec2 v;
      vec3 tone(vec3 c){ float x = min(c.r, min(c.g, c.b)); float o = x < .08 ? x - 6.25 * x * x : .04; c -= o; float p = max(c.r, max(c.g, c.b)); if (p < .76) return c; float d = .24; float n = 1. - d * d / (p + d - .76); c *= n / p; float g = 1. - 1. / (.15 * (p - n) + 1.); return mix(c, vec3(n), g); }
      void main(){ vec3 c = tone(texture2D(a, v).rgb * 1.24); vec2 q = v - .5; c *= 1. - .16 * dot(q, q);
      c = mix(c * 12.92, 1.055 * pow(max(c, vec3(0.)), vec3(1. / 2.4)) - .055, step(.0031308, c));
      c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.; gl_FragColor = vec4(swap > .5 ? c.bgr : c, 1.); }`, { a: { value: this.sum.texture }, swap: { value: 0 } })
    this.env = softboxes(r)
    // A frame leaves as a bitmap file: 54 bytes of header, then the rows from the bottom up, blue first.
    this.bmp = new Uint8Array(54 + width * height * 4)
    this.pixels = this.bmp.subarray(54)
    const head = new DataView(this.bmp.buffer)
    head.setUint16(0, 0x424d)
    for (const [at, v] of [[2, this.bmp.length], [10, 54], [14, 40], [18, width], [22, height], [34, width * height * 4]]) head.setUint32(at, v, true)
    head.setUint16(26, 1, true); head.setUint16(28, 32, true)
  }

  open(film, shape) {
    this.film = film
    const scene = this.scene = new THREE.Scene()
    scene.environment = this.env
    scene.environmentIntensity = 0.46
    const lamp = (color, size) => {
      const l = new THREE.DirectionalLight(color, 1)
      l.castShadow = true
      l.shadow.mapSize.set(size, size)
      Object.assign(l.shadow.camera, { left: -8.5, right: 8.5, top: 8.5, bottom: -8.5, near: 1, far: 44 })
      l.shadow.bias = -0.0005
      l.shadow.normalBias = 0.022
      scene.add(l, l.target)
      return l
    }
    this.key = lamp('#fff1de', 2048)
    this.dome = lamp('#eceaff', 1024)
    this.camera = new THREE.PerspectiveCamera(25, this.width / this.height, 1, 90)
    this.stage = { scene, shape, square: shape === 'square', view: { at: [0, 1.6, 0], turn: 0, lift: 0.36, far: 20, lens: 0.05 }, perFrame: [] }
    this.move = film.build(this.stage)
    this.weld()
  }

  // Joins the pieces that never move against each other into one mesh per material. Plays the film
  // through first to see what moves. Far fewer draw calls, the same picture.
  weld() {
    const { scene } = this.stage
    const seen = new Map(), moving = new Set()
    for (let i = 0; i <= 160; i++) {
      this.move((i / 160) * this.film.seconds * 0.9999)
      scene.traverse((o) => {
        o.updateMatrix()
        const now = [...o.matrix.elements, o.visible ? 1 : 0], was = seen.get(o)
        if (!was) seen.set(o, now)
        else if (!moving.has(o) && was.some((v, k) => Math.abs(v - now[k]) > 1e-6)) moving.add(o)
      })
    }
    const piles = new Map()
    scene.traverse((o) => {
      if (!o.isMesh || o.userData.live || o.children.length || moving.has(o)) return
      const m = o.matrix.clone()
      let home = o.parent
      while (home !== scene && !moving.has(home)) { m.premultiply(home.matrix); home = home.parent }
      const key = [home.uuid, o.material.uuid, o.castShadow, o.receiveShadow].join()
      if (!piles.has(key)) piles.set(key, { home, list: [] })
      piles.get(key).list.push([o, m])
    })
    for (const { home, list } of piles.values()) {
      if (list.length < 2) continue
      const geo = mergeGeometries(list.map(([o, m]) => {
        const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()
        for (const n of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(n)) g.deleteAttribute(n)
        if (m.determinant() < 0) g.scale(1, 1, 1)
        return g.applyMatrix4(m)
      }))
      const one = new THREE.Mesh(geo, list[0][0].material)
      one.castShadow = list[0][0].castShadow
      one.receiveShadow = list[0][0].receiveShadow
      for (const [o] of list) o.removeFromParent()
      home.add(one)
    }
  }

  frame(index) {
    if (this.renderer.getContext().isContextLost()) throw new Error('The graphics chip was reset. Shoot fewer films at the same time.')
    const { renderer: r, film, stage, camera, samples } = this
    const T = film.seconds
    r.setRenderTarget(this.sum); r.setClearColor(0, 1); r.clear()
    for (let i = 0; i < samples; i++) {
      const t = (((index + (i + 0.5) / samples * 0.55) / FPS) % T + T) % T
      this.move(t)
      if (!i) for (const draw of stage.perFrame) draw(t)
      // Key: an area lamp up on the left. Dome: one direction of an even sky, a new one each time.
      const a = halton(i, 2) * 2 * PI, d = sqrt(halton(i, 3)) * 2.1
      this.key.position.set(-6.5 + cos(a) * d, 12.5, 7.5 + sin(a) * d)
      this.key.intensity = PI * 0.8
      const up = 0.24 + 0.76 * ((i + 0.5) / samples), round = halton(i, 2) * 2 * PI + i * 2.4, side = sqrt(1 - up * up)
      this.dome.position.set(cos(round) * side * 16, up * 16, sin(round) * side * 16)
      this.dome.intensity = 2 * PI * 0.4
      const v = stage.view, b = halton(i, 5) * 2 * PI, e = sqrt(halton(i, 7)) * v.lens
      const flat = cos(v.lift) * v.far
      camera.position.set(v.at[0] + sin(v.turn) * flat + cos(b) * e, v.at[1] + sin(v.lift) * v.far + sin(b) * e, v.at[2] + cos(v.turn) * flat)
      camera.up.set(sin(v.roll ?? 0), cos(v.roll ?? 0), 0)
      camera.lookAt(...v.at)
      camera.setViewOffset(this.width, this.height, halton(i, 2) - 0.5, halton(i, 3) - 0.5, this.width, this.height)
      r.setRenderTarget(this.shot); r.setClearColor(stage.scene.background, 1); r.clear()
      r.render(stage.scene, camera)
      r.setRenderTarget(this.sum); r.render(this.add, this.flat)
    }
    r.setRenderTarget(null)
  }

  finishTo(swap) {
    this.finish.children[0].material.uniforms.swap.value = swap ? 1 : 0
    this.renderer.setRenderTarget(null)
    this.renderer.render(this.finish, this.flat)
  }

  bitmap() {
    this.finishTo(true)
    const gl = this.renderer.getContext()
    gl.readPixels(0, 0, this.width, this.height, gl.RGBA, gl.UNSIGNED_BYTE, this.pixels)
    return this.bmp
  }
}
