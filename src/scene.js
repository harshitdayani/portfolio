import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'

const clamp = (x) => Math.max(0, Math.min(1, x))

// Name and board position of every chip wired to the processor
const CHIPS = [
  ['Angular', -6.1, -3.1], ['React', -6.3, 0.2], ['Node.js', -5.4, 3.3], ['Python', -0.9, 5.5], ['Claude API', 2.9, 5.3],
  ['MCP', 5.9, 2.4], ['RAG', 6.3, -0.6], ['Azure', 5.6, -3.8], ['Docker', 1.9, -5.7], ['PostgreSQL', -2.2, -5.6],
]

export async function createScene(canvas, { small = false } = {}) {
  await document.fonts.load('600 80px "Geist Variable"')
  const renderer = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.15

  const scene = new T.Scene()
  scene.background = new T.Color('#0d0806')
  scene.fog = new T.Fog('#0d0806', 15, 31)
  const pmrem = new T.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.28
  pmrem.dispose()

  const material = (color, roughness, metalness, extra) => new T.MeshPhysicalMaterial({ color, roughness, metalness, ...extra })
  const add = (geometry, mat, x, y, z, cast = true) => {
    const mesh = new T.Mesh(geometry, mat)
    mesh.position.set(x, y, z)
    mesh.castShadow = cast
    mesh.receiveShadow = true
    scene.add(mesh)
    return mesh
  }
  // Repeated parts are collected, then drawn in one call per material
  const batches = new Map()
  const unitBox = new T.BoxGeometry(1, 1, 1)
  const batch = (mat, x, y, z, sx, sy, sz, turn = 0, geometry = unitBox) => {
    if (!batches.has(mat)) batches.set(mat, { geometry, items: [] })
    batches.get(mat).items.push([x, y, z, sx, sy, sz, turn])
  }

  const texture = (lines, w, h, color, d = 220) => {
    const c = document.createElement('canvas')
    c.width = w * d
    c.height = h * d
    const x = c.getContext('2d')
    x.fillStyle = color
    x.textAlign = 'center'
    x.textBaseline = 'middle'
    for (const [text, size, y] of lines) {
      x.font = `600 ${size * d}px "Geist Variable"`
      x.letterSpacing = `${-size * d * 0.027}px`
      x.fillText(text, c.width / 2, c.height * y)
    }
    const t = new T.CanvasTexture(c)
    t.anisotropy = 8
    t.colorSpace = T.SRGBColorSpace
    return t
  }
  const decal = (map, w, h, x, y, z) => {
    const mesh = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshStandardMaterial({ map, emissiveMap: map, emissive: '#fff', emissiveIntensity: 0, transparent: true, roughness: 1, envMapIntensity: 0 }),
    )
    mesh.rotation.x = -Math.PI / 2
    mesh.position.set(x, y, z)
    scene.add(mesh)
    return mesh.material
  }

  add(new T.BoxGeometry(60, 0.2, 60), material('#1c100b', 0.62, 0.25), 0, -0.1, 0, false)

  // Processor
  add(new RoundedBoxGeometry(5.6, 0.3, 5.6, 4, 0.12), material('#2a1a12', 0.45, 0.6), 0, 0.15, 0)
  const core = add(new RoundedBoxGeometry(4.7, 0.5, 4.7, 6, 0.16), material('#eb6131', 0.3, 0.55, { clearcoat: 0.7, clearcoatRoughness: 0.25 }), 0, 0.52, 0).material
  const coreColor = core.color.clone()
  core.emissive.set('#ff5a1c')
  const versions = [1, 2, 3, 4, 5, 6, 7].map((v) => texture([[`${v}.0`, 1.75, 0.46]], 4.4, 4.4, '#1a0d07'))
  const face = decal(versions[6], 4.4, 4.4, 0, 0.775, 0)
  decal(texture([['Harshit Dayani', 0.36, 0.5]], 4.4, 0.6, '#1a0d07'), 4.4, 0.6, 0, 0.776, 1.41)
  const gold = material('#e0a467', 0.28, 1)
  for (let i = 0; i < 19; i++)
    for (const side of [-1, 1]) {
      const p = -2.52 + i * 0.28
      batch(gold, p, 0.06, side * 2.95, 0.11, 0.07, 0.42)
      batch(gold, side * 2.95, 0.06, p, 0.42, 0.07, 0.11)
    }

  // Chips and the traces that wire them in
  const dim = material('#7a3a1e', 0.45, 0.7)
  const trace = (x1, z1, x2, z2, mat, w = 0.05) =>
    batch(mat, (x1 + x2) / 2, 0.03, (z1 + z2) / 2, Math.hypot(x2 - x1, z2 - z1) + w * 0.8, 0.03, w, -Math.atan2(z2 - z1, x2 - x1))
  const chipBody = material('#17110e', 0.62, 0.15, { clearcoat: 0.15, clearcoatRoughness: 0.6 })
  const chipShape = new RoundedBoxGeometry(2.1, 0.42, 1.25, 4, 0.07)
  const chips = CHIPS.map(([name, x, z]) => {
    const glow = () => new T.MeshStandardMaterial({ color: '#ff6a2b', emissive: '#ff5a1c' })
    const outer = glow()
    const inner = glow()
    add(chipShape, chipBody, x, 0.23, z)
    const label = decal(texture([[name, 0.34, 0.52]], 2.1, 1.25, '#fef0e6', 440), 2.1, 1.25, x, 0.447, z)
    for (let i = 0; i < 7; i++) for (const side of [-1, 1]) batch(gold, x - 0.8 + i * 0.267, 0.05, z + side * 0.705, 0.1, 0.06, 0.22)
    // Work in (along, across) so one routine wires chips on any side
    const sideways = Math.abs(x) > Math.abs(z)
    const along = sideways ? x : z
    const across = sideways ? z : x
    const line = (a1, c1, a2, c2, mat) => (sideways ? trace(a1, c1, a2, c2, mat) : trace(c1, a1, c2, a2, mat))
    const sign = Math.sign(along)
    const start = sign * (Math.abs(along) - (sideways ? 1.05 : 0.775))
    const end = sign * 3.15
    for (let i = -2; i <= 2; i++) {
      const from = across + i * 0.144
      const to = clamp((across * 0.62 + 2.3) / 4.6) * 4.6 - 2.3 + i * 0.16
      const bend = sign * Math.min(Math.abs(start), 3.15 + Math.abs(from - to))
      line(start, from, bend, from, i % 2 ? dim : outer)
      line(bend, from, end, to, i % 2 ? dim : inner)
    }
    return { outer, inner, label }
  })

  // Small parts scattered over the rest of the board
  let seed = 7
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const free = (x, z, gap) => {
    const ring = Math.max(Math.abs(x), Math.abs(z))
    return ring > 3.7 + gap
      && CHIPS.every(([, cx, cz]) => Math.abs(cx - x) > 1.5 + gap || Math.abs(cz - z) > 1.1 + gap)
      && !(ring < 6.4 && CHIPS.some(([, cx, cz]) => Math.abs(Math.atan2(z, x) - Math.atan2(cz, cx)) < 0.22))
      && !(z > 4 && x < -3) && z < 6.4 // kept clear for the headline
  }
  const partDark = material('#3a2a20', 0.5, 0.3)
  const partTan = material('#8c6a4c', 0.5, 0.3)
  const can = material('#8d8178', 0.6, 0.8)
  const canShape = new T.CylinderGeometry(0.5, 0.5, 1, 24)
  const partChip = material('#15100d', 0.5, 0.2)
  for (let i = 0; i < 760; i++) {
    const x = Math.round((random() * 30 - 15) * 2.5) / 2.5
    const z = Math.round((random() * 30 - 15) * 2.5) / 2.5
    const kind = random()
    if (!free(x, z, 0.25)) continue
    if (kind < 0.72) batch(kind < 0.35 ? partDark : partTan, x, 0.05, z, 0.24, 0.1, 0.13, random() < 0.5 ? Math.PI / 2 : 0)
    else if (kind < 0.8 && z < 3) batch(can, x, 0.23, z, 0.4, 0.46, 0.4, 0, canShape)
    else if (kind < 0.88) batch(partChip, x, 0.11, z, 0.7, 0.22, 0.5)
  }
  for (let i = 0; i < 70; i++) {
    const x = random() * 28 - 14
    const z = random() * 28 - 14
    const length = 1 + random() * 3
    const flat = random() < 0.5
    if (Math.max(Math.abs(x), Math.abs(z)) < 8.2 || (x < 0 && z > 1) || z > 4) continue
    for (let j = 0; j < 4; j++) flat ? trace(x, z + j * 0.14, x + length, z + j * 0.14, dim, 0.035) : trace(x + j * 0.14, z, x + j * 0.14, z + length, dim, 0.035)
  }
  const dummy = new T.Object3D()
  for (const [mat, { geometry, items }] of batches) {
    const mesh = new T.InstancedMesh(geometry, mat, items.length)
    items.forEach(([x, y, z, sx, sy, sz, turn], i) => {
      dummy.position.set(x, y, z)
      dummy.scale.set(sx, sy, sz)
      dummy.rotation.y = turn
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    })
    mesh.castShadow = mat !== dim && !mat.emissive.r
    mesh.receiveShadow = true
    scene.add(mesh)
  }

  const key = new T.SpotLight('#ffe3cc', 900, 60, 0.5, 0.7)
  key.position.set(-3, 17, -10)
  key.castShadow = true
  key.shadow.mapSize.setScalar(small ? 1024 : 2048)
  key.shadow.bias = -0.0004
  key.shadow.radius = 4
  const rim = new T.SpotLight('#ff8a4a', 420, 50, 0.6, 0.9)
  rim.position.set(-13, 6, -9)
  scene.add(key, key.target, rim, rim.target)
  // Nothing on the board moves, so the shadows are drawn once
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.needsUpdate = true

  const camera = new T.PerspectiveCamera(30, 1.6, 0.1, 120)
  const composer = new EffectComposer(renderer, new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, samples: 4 }))
  composer.addPass(new RenderPass(scene, camera))
  composer.addPass(new UnrealBloomPass(new T.Vector2(1, 1), 0.38, 0.55, 0.85))
  composer.addPass(new OutputPass())

  const rest = new T.Vector3()
  const lookRest = new T.Vector3(-0.9, 0, 0.6)
  let width = 1
  let height = 1
  let budget = 2.4e6 // pixels per frame while the opening plays; sharpen() lifts it afterwards

  const resize = (w, h) => {
    const density = Math.min(devicePixelRatio, 2, Math.sqrt(budget / (w * h)))
    width = w
    height = h
    const aspect = w / h
    // Narrow screens stand further back so the whole board still fits
    const back = Math.max(1.05, (1.6 / aspect) ** 0.6)
    rest.set(-7.4, 12, 17.6).multiplyScalar(back)
    lookRest.set(aspect < 1 ? 0 : -0.9, 0, aspect < 1 ? 2.6 : 2.5)
    scene.fog.near = 15 * back
    scene.fog.far = 31 * back
    camera.aspect = aspect
    renderer.setPixelRatio(density)
    renderer.setSize(w, h, false)
    composer.setPixelRatio(density)
    composer.setSize(w, h)
  }

  const corner = new T.Vector3()
  const toScreen = (x, y, z) => {
    corner.set(x, y, z).project(camera)
    return [(corner.x + 1) * width / 2, (1 - corner.y) * height / 2]
  }

  return {
    resize,
    names: CHIPS.map(([name]) => name),
    // Canvas transform that lays a 96px word on chip i, or stands it up above the chip as lift goes to 1
    locate(i, lift) {
      const [, x, z] = CHIPS[i]
      const y = 0.447 + lift * 0.95
      const tilt = lift * 1.15
      const [ox, oy] = toScreen(x, y, z)
      const [ax, ay] = toScreen(x + 0.5, y, z)
      const [bx, by] = toScreen(x, y - 0.5 * Math.sin(tilt), z + 0.5 * Math.cos(tilt))
      const s = (2 * 0.34 * (1 + lift * 0.45)) / 96
      return [(ax - ox) * s, (ay - oy) * s, (bx - ox) * s, (by - oy) * s, ox, oy]
    },
    slower() {
      if (budget < 2e6) return
      budget *= 0.55
      resize(width, height)
    },
    // The finished board is nearly still, so it can use every pixel of the screen
    sharpen() {
      budget = 8.3e6 // a full 4K screen
      resize(width, height)
    },
    // Every value runs 0 to 1. power: processor wakes; on, label, pulse: per chip
    draw({ power, on: chipOn, label: labelOn, pulse, px, py }) {
      chips.forEach(({ outer, inner, label }, i) => {
        const on = chipOn(i)
        const shown = labelOn(i)
        const heat = pulse(i)
        for (const [mat, v] of [[outer, clamp(on * 2)], [inner, clamp(on * 2 - 1)]]) {
          mat.emissiveIntensity = 2.6 * v + 3 * heat * v
          mat.color.set('#ff6a2b').multiplyScalar(0.06 + 0.94 * v)
        }
        label.emissiveIntensity = 0.02 + 0.53 * on + 1.6 * heat
        label.opacity = (0.22 + 0.78 * on) * shown
      })
      face.map = face.emissiveMap = versions[Math.round(6 * clamp(power * 1.15))]
      const flash = clamp((power - 0.85) / 0.07) * clamp((1 - power) / 0.08)
      core.color.copy(coreColor).multiplyScalar(0.12 + 0.88 * clamp(power * 1.15))
      core.emissiveIntensity = 0.55 * flash

      camera.position.copy(rest).multiplyScalar(1 + 0.16 * (1 - power) ** 3)
      camera.position.x += px * 0.9
      camera.position.y -= py * 0.5
      camera.lookAt(lookRest)
      camera.updateProjectionMatrix()
      composer.render()
    },
  }
}
