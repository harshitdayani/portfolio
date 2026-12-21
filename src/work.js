import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
// The work section: one stop per tool, joined by a wire. Models are built from simple shapes.
const clamp = (x) => Math.max(0, Math.min(1, x)), mix = (a, b, q) => a + (b - a) * q
const R = (t, a, b) => clamp((t - a) / (b - a)), out = (x) => 1 - (1 - clamp(x)) ** 3
const pop = (x) => { x = clamp(x); return x <= 0 ? 0.0001 : 1 + 1.9 * (x - 1) ** 3 + 0.9 * (x - 1) ** 2 }
const GAP = 19
const INK = '#1b1511', ORANGE = '#eb6131', CREAM = '#fff6ee', AMBER = '#ffc44d', SAND = '#e6cfbf', DEEP = '#b03d16'
export async function createWork(canvas, stops) {
  await document.fonts.load('600 80px "Geist Variable"')
  let W = 1, H = 1, phone = false
  const r = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap
  const scene = new T.Scene(); scene.environment = new T.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.5
  const mats = {}, M = (c, rough = 0.6, metal = 0, e) => mats[c + rough + metal + (e || '')] ??= new T.MeshStandardMaterial({ color: c, roughness: rough, metalness: metal, ...(e ? { emissive: c, emissiveIntensity: e } : {}) })
  const put = (p, g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, typeof m === 'string' ? M(m) : m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o }
  const box = (p, m, x, y, z, w, h, d, rad = 0.06) => put(p, new RoundedBoxGeometry(w, h, d, 4, Math.min(rad, w / 2.01, h / 2.01, d / 2.01)), m, x, y, z)
  const ball = (p, m, x, y, z, s) => put(p, new T.SphereGeometry(s, 32, 20), m, x, y, z)
  const tube = (p, pts, m, rad, smooth = true) => { const c = smooth ? new T.CatmullRomCurve3(pts.map((a) => new T.Vector3(...a))) : (() => { const k = new T.CurvePath(); for (let i = 1; i < pts.length; i++) k.add(new T.LineCurve3(new T.Vector3(...pts[i - 1]), new T.Vector3(...pts[i]))); return k })(); const g = new T.TubeGeometry(c, 160, rad, 10); const o = put(p, g, m); o.userData = { n: g.index.count, c }; return o }
  const grow = (o, q) => o.geometry.setDrawRange(0, Math.floor(o.userData.n * clamp(q) / 60) * 60)
  const label = (p, text, size, color, x, y, z, w, h, flat = true) => {
    const c = document.createElement('canvas'); c.width = w * 200; c.height = h * 200; const k = c.getContext('2d'); k.fillStyle = color; k.textAlign = 'center'; k.textBaseline = 'middle'; k.font = `600 ${size * 200}px "Geist Variable"`; { const wide = Math.max(...text.split('\n').map((t) => k.measureText(t).width)) / (c.width * 0.86); if (wide > 1) { size /= wide; k.font = `600 ${size * 200}px "Geist Variable"` } } k.letterSpacing = `${-size * 5}px`
    text.split('\n').forEach((t, i, a) => k.fillText(t, c.width / 2, c.height / 2 + (i - (a.length - 1) / 2) * size * 235)); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8
    const o = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, transparent: true })); if (flat) o.rotation.x = -Math.PI / 2; o.position.set(x, y, z); p.add(o); return o
  }
  const floor = new T.Mesh(new T.PlaneGeometry(400, 80), new T.ShadowMaterial({ color: '#5a2c14', opacity: 0.24 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor)
  const gold = M('#d99a55', 0.3, 0.9)
  const TOP = 0.62, PW = 6.8, PD = 4.5

  // Each model returns a function of (build 0..1, life 0..1)
  const MODELS = {
    cab(g) {
      for (const [x, z, w, d] of [[0, 0.55, 6.5, 0.8], [-1.55, 0, 0.8, 4.2], [1.75, 0, 0.8, 4.2]]) box(g, '#f3dfcf', x, TOP + 0.02, z, w, 0.05, d, 0.02)
      const homes = [[-2.7, -1.2, 1, 1], [-2.7, 1.6, 0.8, 0.6], [0.1, -1.3, 1.5, 0.75], [0.1, 1.6, 1.2, 0.5], [2.75, -1.2, 0.75, 1.2], [2.75, 1.6, 0.7, 0.7]].map(([x, z, w, h]) => { const b = new T.Group(); b.position.set(x, TOP, z); g.add(b); box(b, CREAM, 0, h / 2, 0, w, h, 0.95, 0.07); box(b, ORANGE, 0, h + 0.05, 0, w * 1.05, 0.12, 1.02, 0.05); return b })
      const route = tube(g, [[-1.55, TOP + 0.1, 1.8], [-1.55, TOP + 0.1, 0.55], [1.75, TOP + 0.1, 0.55], [1.75, TOP + 0.1, -1.25]], M(ORANGE, 0.5, 0, 0.35), 0.07, false)
      const pin = new T.Group(); g.add(pin); ball(pin, ORANGE, 0, 0.95, 0, 0.36); ball(pin, CREAM, 0, 0.98, 0.25, 0.15); const cone = put(pin, new T.ConeGeometry(0.29, 0.72, 32), ORANGE, 0, 0.42, 0); cone.rotation.x = Math.PI
      const car = new T.Group(); g.add(car); box(car, INK, 0, 0.27, 0, 1.15, 0.3, 0.6, 0.12); box(car, CREAM, -0.05, 0.52, 0, 0.62, 0.3, 0.52, 0.1); box(car, AMBER, -0.05, 0.73, 0, 0.26, 0.12, 0.18, 0.04); for (const x of [-0.34, 0.34]) for (const z of [-0.3, 0.3]) { const w = put(car, new T.CylinderGeometry(0.15, 0.15, 0.12, 24), SAND, x, 0.15, z); w.rotation.x = Math.PI / 2 }
      return (b, l) => { homes.forEach((h, i) => h.scale.setScalar(pop(b * 2 - i * 0.14))); const s = pop(b * 2 - 0.9); car.scale.setScalar(s * 1.12); pin.scale.setScalar(pop(b * 2 - 1)); pin.position.set(1.75, TOP + 0.05 + Math.abs(Math.sin(l * 9)) * 0.14, -1.45); grow(route, b > 0.6 ? 1 : 0); const q = clamp(l * 1.05) * 0.93, at = route.userData.c.getPointAt(q), n = route.userData.c.getPointAt(Math.min(1, q + 0.03)); car.position.set(at.x, TOP + 0.04, at.z); car.rotation.y = -Math.atan2(n.z - at.z, n.x - at.x) }
    },
    class(g) {
      const s = new T.Group(); s.position.set(0, TOP, -1.2); g.add(s); box(s, INK, 0, 1.62, 0, 4.5, 2.7, 0.22, 0.14); box(s, INK, 0, 0.12, 0, 1.6, 0.16, 0.8); box(s, CREAM, 0, 1.68, 0.1, 4.16, 2.3, 0.06, 0.06)
      const disc = put(s, new T.CylinderGeometry(0.56, 0.56, 0.12, 48), M(ORANGE, 0.5, 0, 0.15), 0, 1.84, 0.18); disc.rotation.x = Math.PI / 2
      const sh = new T.Shape(); sh.moveTo(-0.17, -0.26); sh.lineTo(0.3, 0); sh.lineTo(-0.17, 0.26); put(s, new T.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false }), CREAM, 0, 1.84, 0.25)
      box(s, SAND, 0, 0.86, 0.15, 3.5, 0.09, 0.04); const bar = box(s, ORANGE, 0, 0.86, 0.18, 3.5, 0.1, 0.05); const knob = ball(s, ORANGE, 0, 0.86, 0.2, 0.12)
      const kids = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const k = new T.Group(); k.position.set(-2.1 + i * 1.4 + (j ? 0.35 : -0.35) * 0.6, TOP, 0.65 + j * 0.95); g.add(k); const c = [CREAM, AMBER, INK][(i * 2 + j) % 3]; put(k, new T.CapsuleGeometry(0.21, 0.22, 8, 20), c, 0, 0.3, 0); ball(k, ['#c98a5e', '#8c5a3c', '#e3b48c'][(i + j) % 3], 0, 0.76, 0, 0.19); kids.push(k) }
      return (b, l) => { s.scale.set(1, pop(b * 1.6), 1); kids.forEach((k, i) => { k.scale.setScalar(pop(b * 2.4 - 0.8 - i * 0.1)); k.position.y = TOP + Math.max(0, Math.sin(l * 16 + i * 1.7)) * 0.06 }); const q = mix(0.06, 0.8, l); bar.scale.x = q; bar.position.x = -1.75 + 1.75 * q; knob.position.x = -1.75 + 3.5 * q; disc.scale.setScalar(1 + 0.05 * Math.sin(l * 20)) }
    },
    panel(g) {
      const s = new T.Group(); s.position.set(0, TOP, -0.75); g.add(s); box(s, CREAM, 0, 1.65, 0, 5.5, 2.75, 0.16, 0.12); for (const x of [-2, 2]) box(s, INK, x, 0.14, 0, 0.5, 0.28, 0.9)
      for (let i = 0; i < 4; i++) box(s, SAND, 0, 0.72 + i * 0.62, 0.09, 4.9, 0.025, 0.02, 0.01)
      const wave = (f) => Array.from({ length: 26 }, (_, i) => [-2.4 + i * 0.192, f(i / 25), 0.17]); const A = (u) => 1.55 + 0.62 * Math.sin(u * 8.4 - 1) + u * 0.35, B = (u) => 1.75 - 0.5 * Math.sin(u * 5.6) - u * 0.3
      const a = tube(s, wave(A), M(ORANGE, 0.5, 0, 0.2), 0.065), b2 = tube(s, wave(B), INK, 0.05)
      const line = box(s, DEEP, 0, 1.65, 0.16, 0.035, 2.5, 0.03, 0.01), d1 = ball(s, ORANGE, 0, 0, 0.22, 0.15), d2 = ball(s, INK, 0, 0, 0.22, 0.13)
      const dials = [-1.8, 0, 1.8].map((x) => { const k = new T.Group(); k.position.set(x, TOP, 1.35); g.add(k); put(k, new T.CylinderGeometry(0.5, 0.56, 0.3, 40), INK, 0, 0.15, 0); put(k, new T.CylinderGeometry(0.41, 0.41, 0.03, 40), CREAM, 0, 0.31, 0); const n = new T.Group(); n.position.y = 0.36; k.add(n); box(n, ORANGE, 0.14, 0, 0, 0.34, 0.05, 0.07, 0.02); return { k, n } })
      return (b, l) => { s.scale.set(1, pop(b * 1.6), 1); grow(a, b * 2 - 0.9); grow(b2, b * 2 - 0.9); const on = pop(b * 4 - 3), u = 0.5 + 0.36 * Math.sin(l * 6 - 1.2); for (const o of [line, d1, d2]) { o.scale.setScalar(on); o.position.x = -2.4 + 4.8 * u } d1.position.y = A(u); d2.position.y = B(u); dials.forEach(({ k, n }, i) => { k.scale.setScalar(pop(b * 2.4 - 0.8 - i * 0.2)); n.rotation.y = 2.4 + i + Math.sin(l * 7 + i * 2) * 0.9 }) }
    },
    data(g) {
      const vals = [5, 4, 5, 1, 3, 1]
      const cols = vals.map((n, i) => { const k = new T.Group(); k.position.set(-2.35 + (i % 3) * 2.35, TOP, i < 3 ? -1.15 : 0.95); g.add(k); const live = n > 1, d = []; for (let j = 0; j < (live ? n : 2); j++) { const q = new T.Group(); q.position.y = 0.17 + j * 0.34; k.add(q); put(q, new T.CylinderGeometry(0.68, 0.68, 0.27, 56), live ? ORANGE : '#b9aca2', 0, 0, 0); put(q, new T.CylinderGeometry(0.6, 0.6, 0.02, 56), live ? '#ff8a52' : '#cdc2b9', 0, 0.14, 0); d.push(q) } return { k, d, live, tag: label(g, live ? 'Used' : 'Not used', 0.25, live ? '#fff6ee' : '#ffc44d', k.position.x, TOP + 0.03, k.position.z + 0.93, 1.8, 0.36) } })
      return (b, l) => cols.forEach(({ k, d, live, tag }, i) => { d.forEach((q, j) => q.scale.setScalar(pop(b * 2.4 - i * 0.12 - j * 0.16))); tag.material.opacity = R(l, 0.1 + i * 0.07, 0.2 + i * 0.07); if (live) d.forEach((q, j) => { q.position.y = 0.17 + j * (0.34 + 0.035 * Math.max(0, Math.sin(l * 10 - j * 0.6 - i))) }) })
    },
    release(g) {
      const cells = []; const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      for (let i = 0; i < 12; i++) { const k = new T.Group(); k.position.set(-2.4 + (i % 4) * 1.6, TOP, -1.35 + Math.floor(i / 4) * 1.35); g.add(k); box(k, CREAM, 0, 0.06, 0, 1.45, 0.12, 1.2, 0.06); label(k, names[i], 0.24, INK, -0.36, 0.13, 0.4, 0.7, 0.36); const n = [1, 2, 1, 3, 2, 1, 2, 3, 1, 2, 1, 2][i], p = []; for (let j = 0; j < n; j++) { const warn = i === 6 && j === 1, c = box(k, warn ? AMBER : j % 2 ? INK : ORANGE, 0.32, 0.29 + j * 0.34, -0.12, 0.56, 0.3, 0.56, 0.06); p.push(c) } cells.push({ k, p }) }
      const flag = new T.Group(); flag.position.set(-0.8 + 0, 0, 0); g.add(flag)
      return (b, l) => cells.forEach(({ k, p }, i) => { k.scale.setScalar(pop(b * 2.2 - i * 0.07)); p.forEach((c, j) => { const q = out(R(l, i * 0.045 + j * 0.03, i * 0.045 + j * 0.03 + 0.12)); c.visible = q > 0; c.position.y = 0.29 + j * 0.34 + (1 - q) * 1.8 }) })
    },
    chat(g) {
      const docs = [0, 1, 2, 3].map((i) => { const k = new T.Group(); k.position.set(-2.2, TOP + 0.08 + i * 0.15, 0.75); k.rotation.y = 0.16 - i * 0.1; g.add(k); box(k, i % 2 ? SAND : CREAM, 0, 0, 0, 1.5, 0.11, 1.95, 0.04); if (i === 3) for (let j = 0; j < 4; j++) box(k, j === 1 ? ORANGE : '#cdbdb0', j === 3 ? -0.2 : 0, 0.07, -0.6 + j * 0.36, j === 3 ? 0.7 : 1.1, 0.03, 0.1, 0.01); return k })
      const bubble = (color, w, h, x, y, z, side, text, ink, size) => { const k = new T.Group(); k.position.set(x, y, z); g.add(k); box(k, color, 0, 0, 0, w, h, 0.34, 0.3); const t = put(k, new T.ConeGeometry(0.24, 0.5, 4), color, side * w * 0.3, -h / 2 - 0.12, 0); t.rotation.x = Math.PI; label(k, text, size, ink, 0, 0.01, 0.18, w, h, false); return k }
      const q = bubble(INK, 3.3, 0.95, -0.95, TOP + 2.5, -1.3, -1, 'What is our refund rule?', CREAM, 0.34), a = bubble(CREAM, 3.5, 1.25, 1.15, TOP + 1.3, -0.4, 1, '30 days.\nIt is on page 4.', INK, 0.34)
      const core = new T.Group(); core.position.set(1.5, TOP, 1.45); g.add(core); box(core, INK, 0, 0.16, 0, 1.7, 0.32, 1.1, 0.09); const ai = label(core, 'AI', 0.56, '#ffc44d', 0, 0.335, 0, 1.6, 1); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) box(core, gold, -0.6 + i * 0.24, 0.05, s * 0.64, 0.1, 0.07, 0.2, 0.02)
      const wire = tube(g, [[-1.4, TOP + 0.08, 1.45], [0.6, TOP + 0.08, 1.45]], M(AMBER, 0.5, 0, 0.6), 0.05, false)
      return (b, l) => { docs.forEach((k, i) => k.scale.setScalar(pop(b * 2.2 - i * 0.2))); core.scale.setScalar(pop(b * 2.2 - 0.9)); q.scale.setScalar(pop(b * 3 - 1.8)); grow(wire, R(l, 0.05, 0.25)); a.scale.setScalar(pop(R(l, 0.28, 0.45))); ai.material.opacity = 0.9 + 0.1 * Math.sin(l * 18); q.position.y = TOP + 2.5 + Math.sin(l * 7) * 0.05; a.position.y = TOP + 1.3 + Math.sin(l * 7 + 1) * 0.05 }
    },
  }
  const list = stops.map((s, i) => {
    const g = new T.Group(); scene.add(g)
    box(g, INK, 0, 0.2, 0, PW + 0.7, 0.36, PD + 0.7, 0.14); box(g, s.color, 0, 0.45, 0, PW, 0.36, PD, 0.16)
    for (let k = 0; k < 22; k++) for (const z of [-1, 1]) box(g, gold, -PW / 2 + 0.2 + k * (PW - 0.4) / 21, 0.07, z * (PD / 2 + 0.52), 0.13, 0.09, 0.42, 0.02)
    const chips = s.uses.map(([name]) => {
      const c = new T.Group(); g.add(c); box(c, INK, 0, 0.24, 0, 2.12, 0.42, 0.95, 0.08)
      for (let j = 0; j < 6; j++) for (const z of [-1, 1]) box(c, gold, -0.8 + j * 0.322, 0.06, z * 0.55, 0.1, 0.07, 0.2, 0.02)
      label(c, name, 0.33, CREAM, 0, 0.46, 0, 2.12, 0.9)
      const wires = [-1, 0, 1].map(() => box(g, M(ORANGE, 0.5, 0, 0.35), 0, 0.04, PD / 2 + 0.98, 0.06, 0.05, 0.85, 0.02))
      return { c, wires, x: 0, s: 1 }
    })
    return { g, chips, run: MODELS[s.id](g) }
  })
  // One wire through every stop: along the front, up into each model, out again
  const segs = []
  for (let i = 0; i < stops.length * 7 + 1; i++) for (let k = -1; k <= 1; k++) for (const lit of [0, 1]) {
    const o = put(scene, new T.BoxGeometry(1, 0.05, 0.075), lit ? M(ORANGE, 0.5, 0, 0.35) : '#e3c9b7', 0, lit ? 0.035 : 0.025, 0)
    o.castShadow = false; segs.push({ o, i, k, lit })
  }
  let ox = 3.15
  const layout = () => {
    ox = phone ? 0 : 3.15
    const gz = phone ? 0.4 : -0.55
    list.forEach(({ g, chips }, i) => {
      g.position.set(i * GAP + ox, 0, gz)
      const n = chips.length, step = phone ? 1.94 : 2.45
      chips.forEach((ch, k) => { ch.x = (k - (n - 1) / 2) * step; ch.s = phone ? 0.83 : 1; ch.c.scale.setScalar(ch.s); ch.wires.forEach((w, j) => { w.position.x = ch.x + (j - 1) * 0.16 }) })
    })
    const zf = phone ? 7 : 4.35, pts = [[-14, zf]], e = PW / 2 + 0.5, lift = phone ? 0 : 0.6
    stops.forEach((_, i) => { const c = i * GAP + ox, z = gz - 0.6 + lift; pts.push([c - e - 0.9 - (zf - z) * 0.45, zf], [c - e - 0.9, z], [c - e + 0.2, z], null, [c + e - 0.2, z], [c + e + 0.9, z], [c + e + 0.9 + (zf - z) * 0.45, zf]) })
    pts.push([(stops.length - 1) * GAP + 22, zf])
    for (const s of segs) {
      const a = pts[s.i], b = pts[s.i + 1]
      s.on = !!(a && b); s.o.visible = s.on; if (!s.on) continue
      Object.assign(s, { x1: a[0], x2: b[0], z1: a[1] + s.k * 0.2, z2: b[1] + s.k * 0.2, L: Math.hypot(b[0] - a[0], b[1] - a[1]) })
      s.o.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0])
    }
  }
  const sun = new T.DirectionalLight('#fff0e0', 1.75); sun.castShadow = true; sun.shadow.mapSize.setScalar(2048); Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 12, bottom: -12 }); sun.shadow.radius = 5; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03; scene.add(sun, sun.target)
  const cam = new T.PerspectiveCamera(24, 1, 0.1, 200), v = new T.Vector3()
  const toScreen = (x, y, z) => { v.set(x, y, z).project(cam); return [(v.x + 1) * W / 2, (1 - v.y) * H / 2] }
  return {
    resize(w, h) {
      W = w; H = h
      const was = phone
      phone = w < h
      r.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(8.3e6 / (w * h)))); r.setSize(w, h, false)
      cam.aspect = w / h; cam.updateProjectionMatrix()
      if (was !== phone || !list[0].g.position.x) layout()
    },
    // at: position along the line, in stops. prog: each stop's build, 0 to 1.
    // Returns where each chip's caption goes, and how far apart two stops are on screen.
    draw({ at, prog }) {
      const x = at * GAP
      if (phone) { // Short phones stand further back and look lower, so the text above has room
        const far = Math.max(1, Math.min(1.22, 800 / H)), z = -1.9 - clamp((H / W - 1.4) / 0.8) * 2.2 - (far - 1) * 7
        cam.position.set(x, 29 * far, z + 38.4 * far); cam.lookAt(x, 0, z) } else { cam.position.set(x, 15.5, 22.5); cam.lookAt(x, 0.35, 0.35) }
      cam.updateMatrixWorld(); sun.position.set(x - 8, 15, 5); sun.target.position.set(x, 0, 0)
      const wire = x + ox + PW / 2 + 1.4
      for (const s of segs) {
        if (!s.on) continue
        const to = s.lit ? clamp((wire - s.x1) / (s.x2 - s.x1)) : 1
        s.o.visible = to > 0; s.o.scale.x = Math.max(0.001, s.L * to + 0.05); s.o.position.x = mix(s.x1, s.x2, to / 2); s.o.position.z = mix(s.z1, s.z2, to / 2)
      }
      const shots = list.map(({ g, chips, run }, i) => {
        g.visible = Math.abs(i - at) < 1.35
        if (!g.visible) return []
        const p = prog[i]; run(R(p, 0.02, 0.3), R(p, 0.42, 1))
        return chips.map(({ c, x: cx, s, wires }, k) => {
          const q = out(R(p, 0.2 + k * 0.055, 0.34 + k * 0.055)), l = R(p, 0.33 + k * 0.055, 0.4 + k * 0.055)
          c.position.set(cx, (1 - q) * 3.2, PD / 2 + 1.95 + (1 - q) * 1.5); c.visible = q > 0
          wires.forEach((w) => { w.visible = l > 0; w.scale.z = l || 0.001; w.position.z = PD / 2 + 1.4 - 0.425 * l })
          return [...toScreen(g.position.x + cx, 0, g.position.z + PD / 2 + 1.95 + 0.5 * s + 0.27), l]
        })
      })
      r.render(scene, cam)
      return { shots, span: toScreen(GAP, 0, 0)[0] - toScreen(0, 0, 0)[0] }
    },
  }
}
