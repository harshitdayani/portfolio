// The opening: chip names lift off the board, stream together and fuse into the headline.
// Drawn on a 2D canvas above the 3D board. All times are in seconds.
export const END = 3.8
export const FUSE = 2
export const LOCK = 3
export const SETTLE = 3.2

const AI = ['Claude API', 'MCP', 'RAG']
const EM = 96 // font size the word pictures are made at
const clamp = (x) => Math.max(0, Math.min(1, x))
const ramp = (t, from, to) => clamp((t - from) / (to - from))
const smooth = (x) => x * x * (3 - 2 * x)
const mix = (a, b, q) => a + (b - a) * q
const bezier = (a, b, c, d, q) => {
  const r = 1 - q
  return r * r * r * a + 3 * r * r * q * b + 3 * r * q * q * c + q * q * q * d
}
const along = (p, q) => [bezier(p[0], p[2], p[4], p[6], q), bezier(p[1], p[3], p[5], p[7], q)]

// What the 3D board shows at time t, for chip i of n
export const board = (t) => ({
  power: ramp(t, 0.1, 2.95),
  on: (i) => smooth(ramp(t, i * 0.035, i * 0.035 + 0.3)),
  // Bright as it wakes, then handed over to the flying word, then back
  label: (i) => (t < 2 ? 1 - smooth(ramp(t, 0.28 + i * 0.02, 0.45 + i * 0.02)) : smooth(ramp(t, 2.3 + i * 0.05, 2.8 + i * 0.05))),
  pulse: (i) => Math.sin(Math.PI * ramp(t, i * 0.035, 0.85 + i * 0.035)),
})

const picture = (w, h, paint) => {
  const c = Object.assign(document.createElement('canvas'), { width: Math.ceil(w), height: Math.ceil(h) })
  paint(c.getContext('2d'), c.width, c.height)
  return c
}
const glowDot = (color, core) => picture(64, 64, (x) => {
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32)
  g.addColorStop(0, core)
  g.addColorStop(0.18, color)
  g.addColorStop(1, 'transparent')
  x.fillStyle = g
  x.fillRect(0, 0, 64, 64)
})
const ruler = document.createElement('canvas').getContext('2d')
const wordPicture = (text, fill, glow) => {
  const font = `600 ${EM}px "Geist Variable"`
  ruler.font = font
  return picture(ruler.measureText(text).width + 120, EM + 120, (x, w, h) => {
    x.font = font
    x.textAlign = 'center'
    x.textBaseline = 'middle'
    x.fillStyle = fill
    x.shadowColor = glow
    for (const blur of [46, 18]) {
      x.shadowBlur = blur
      x.fillText(text, w / 2, h / 2)
    }
  })
}

export function createIntro(canvas, scene, { full, ai }) {
  const x = canvas.getContext('2d')
  const gold = glowDot('#ff9a3c', '#ffd79a')
  const cyan = glowDot('#5fdcff', '#e6fbff')
  const words = scene.names.map((name, i) => {
    const cool = AI.includes(name)
    return { name, i, cool, warm: wordPicture(name, '#ffeccb', '#ff8420'), cold: cool && wordPicture(name, '#effcff', '#37c8ff') }
  })
  const stack = words.filter((w) => !w.cool)
  const minds = words.filter((w) => w.cool)
  const mark = wordPicture('AI', '#f4fdff', '#37c8ff')
  let sparks = []
  let w = 0
  let h = 0
  let goal
  let aiGoal
  let hub
  let burst = false
  let landed = false

  const centre = (el) => {
    const a = el.getBoundingClientRect()
    const b = canvas.getBoundingClientRect()
    return [a.left - b.left + a.width / 2, a.top - b.top + a.height / 2, a.width]
  }
  const resize = () => {
    const scale = Math.min(devicePixelRatio, 2)
    w = canvas.clientWidth
    h = canvas.clientHeight
    canvas.width = w * scale
    canvas.height = h * scale
    goal = centre(full)
    aiGoal = centre(ai)
    hub = w < h ? [w * 0.74, h * 0.2, w * 0.13] : [w * 0.85, h * 0.27, Math.min(w, h) * 0.12]
    for (const word of words) word.path = null
  }
  resize()

  const base = () => {
    const s = canvas.width / w
    x.setTransform(s, 0, 0, s, 0, 0)
  }
  const dot = (img, px, py, size, alpha) => {
    x.globalAlpha = alpha
    x.drawImage(img, px - size / 2, py - size / 2, size, size)
  }
  const emit = (px, py, vx, vy, life, size, img) => sparks.length < 520 && sparks.push({ px, py, vx, vy, life, age: 0, size, img })
  const spray = (px, py, count, speed, img) => {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const v = speed * (0.15 + Math.random() ** 2)
      emit(px, py, Math.cos(a) * v, Math.sin(a) * v * 0.8, 0.35 + Math.random() * 0.9, 3 + Math.random() * 6, img)
    }
  }
  // m: the six numbers of a canvas transform, in word-picture pixels
  const place = (img, m, alpha) => {
    if (alpha <= 0) return
    x.save()
    x.transform(...m)
    x.globalAlpha = alpha
    x.drawImage(img, -img.width / 2, -img.height / 2)
    x.restore()
  }
  // A bundle of light strands behind a moving point
  const trail = (point, q, length, colors, width, alpha, lead = 0.035) => {
    const steps = 26
    colors.forEach((color, n) => {
      x.strokeStyle = color
      let last
      for (let k = 0; k <= steps; k++) {
        const at = q - lead - length * (1 - k / steps)
        if (at < 0) continue
        const [px, py] = point(at)
        const sway = Math.sin(at * 13 + n * 2.1) * (n - (colors.length - 1) / 2) * width * 2.2
        const here = [px + sway * 0.5, py + sway]
        if (last) {
          x.globalAlpha = alpha * (k / steps) ** 1.6
          x.lineWidth = width * (0.25 + 0.75 * (k / steps))
          x.beginPath()
          x.moveTo(...last)
          x.lineTo(...here)
          x.stroke()
        }
        last = here
      }
    })
  }

  const draw = (t, dt) => {
    x.setTransform(1, 0, 0, 1, 0, 0)
    x.globalAlpha = 1
    x.clearRect(0, 0, canvas.width, canvas.height)
    base()
    x.lineCap = 'round'
    x.globalCompositeOperation = 'lighter'
    const size = Math.max(17, Math.min(32, w * 0.021)) / EM

    for (const word of words) {
      const { i, cool } = word
      const rise = smooth(ramp(t, 0.25 + i * 0.02, 0.8 + i * 0.015))
      const shown = smooth(ramp(t, 0.28 + i * 0.02, 0.42 + i * 0.02))
      const stand = scene.locate(i, rise)
      // Step 1: light and embers over the chip
      const heat = board(t).pulse(i) * ramp(1.15, t, t + 0.25)
      if (heat > 0) {
        const chip = scene.locate(i, 0)
        const wide = Math.hypot(chip[0], chip[1]) * EM * 6
        dot(gold, chip[4], chip[5], wide * 1.5, heat * 0.5)
        dot(gold, chip[4], chip[5] - wide * 0.12, wide * 0.5, heat * 0.55)
        if (Math.random() < dt * 34 * heat) emit(chip[4] + (Math.random() - 0.5) * wide * 0.7, chip[5], (Math.random() - 0.5) * 14, -40 - Math.random() * 70, 0.5 + Math.random() * 0.6, 2.5 + Math.random() * 4, gold)
      }
      if (t < 0.8 + (cool ? 0 : 0.03 * stack.indexOf(word))) {
        place(word.warm, stand, shown)
        continue
      }
      // The flight starts where the word is hanging
      word.path ??= cool ? null : (() => {
        const n = stack.indexOf(word) / (stack.length - 1) - 0.5
        const [sx, sy] = [stand[4], stand[5]]
        const [gx, gy, gw] = goal
        return [sx, sy, sx - w * 0.1, sy - h * 0.08, gx + w * (0.2 + n * 0.12), gy - h * (0.26 - n * 0.16), gx + gw * n * 0.5, gy]
      })()

      if (!cool) {
        // Step 2: the gold stream
        const order = stack.indexOf(word)
        const q = ramp(t, 0.8 + order * 0.04, 1.72 + order * 0.045) ** 1.5
        if (q >= 1) continue
        const point = (at) => along(word.path, at)
        const [px, py] = point(q)
        const thick = Math.max(1.6, w * 0.0022)
        trail(point, q, 0.5, ['#ff7a1f'], thick * 7, 0.13 * ramp(q, 0.05, 0.25), 0.05)
        trail(point, q, 0.72, ['#ff9a3c', '#ffb35c', '#ffe9c0', '#ff7a1f', '#ffc97e'], thick, 0.8 * ramp(q, 0.05, 0.2), 0.05)
        dot(gold, px, py, 170, 0.2)
        const turn = smooth(ramp(q, 0, 0.35))
        const [bx, by] = point(Math.min(1, q + 0.02))
        const lean = Math.max(-0.42, Math.min(0.42, Math.atan2(py - by, px - bx))) * 0.8 * turn
        const s = size * mix(1, 0.8, q)
        place(word.warm, [mix(stand[0], Math.cos(lean) * s, turn), mix(stand[1], Math.sin(lean) * s, turn), mix(stand[2], -Math.sin(lean) * s, turn), mix(stand[3], Math.cos(lean) * s, turn), px, py], 1 - ramp(q, 0.88, 1))
        for (let k = 0; k < 2; k++) if (Math.random() < dt * 45) emit(px, py, (Math.random() - 0.5) * 50, (Math.random() - 0.5) * 50, 0.3 + Math.random() * 0.6, 2.5 + Math.random() * 4, gold)
      } else {
        // Step 2 and 3: the cool words circle the hub, then close in on it
        const n = minds.indexOf(word)
        const orbit = (time) => {
          const a = (n / minds.length) * Math.PI * 2 - 0.9 + (time - 0.8) * 2.4 + ramp(time, 1.9, 2.5) ** 2 * 4
          const r = hub[2] * (1 - smooth(ramp(time, 1.95, 2.45)))
          const join = smooth(ramp(time, 0.8, 1.55))
          return [mix(stand[4], hub[0] + Math.cos(a) * r * 1.25, join), mix(stand[5], hub[1] + Math.sin(a) * r * 0.8, join)]
        }
        const gone = ramp(t, 2.2, 2.45)
        if (gone >= 1) continue
        const [px, py] = orbit(t)
        trail((at) => orbit(0.8 + at), t - 0.8, 0.45, ['#5fdcff', '#d9f7ff', n ? '#37b6e6' : '#ffb35c'], 2.4, 0.75 * ramp(t, 0.95, 1.4) * (1 - gone), 0.09)
        const turn = smooth(ramp(t, 0.8, 1.2))
        const s = size * (1 - 0.55 * smooth(ramp(t, 1.95, 2.45)))
        const m = [mix(stand[0], s, turn), mix(stand[1], 0, turn), mix(stand[2], 0, turn), mix(stand[3], s, turn), px, py]
        place(word.warm, m, 1 - turn)
        place(word.cold, m, turn * (1 - gone))
        if (Math.random() < dt * 30) emit(px, py, (Math.random() - 0.5) * 60, (Math.random() - 0.5) * 60, 0.3 + Math.random() * 0.6, 2.5 + Math.random() * 4, Math.random() < 0.8 ? cyan : gold)
      }
    }

    // The ring around the hub
    const ring = smooth(ramp(t, 1.1, 1.7)) * (1 - ramp(t, 2.45, 2.65))
    if (ring > 0) {
      const r = hub[2] * mix(1.15, 0.62, smooth(ramp(t, 1.95, 2.45)))
      for (let k = 0; k < 7; k++) {
        x.globalAlpha = ring * (0.5 - k * 0.04)
        x.strokeStyle = k === 3 ? '#ffb35c' : k % 2 ? '#d9f7ff' : '#4fd0f5'
        x.lineWidth = 2.4 - k * 0.25
        const a = t * (4.2 + k * 0.5) + k * 1.3
        x.beginPath()
        x.ellipse(hub[0], hub[1], r * (1.3 + k * 0.035), r * (0.86 + k * 0.05), -0.25 + k * 0.07, a, a + 1.5 + (k % 3) * 0.5)
        x.stroke()
      }
      dot(cyan, hub[0], hub[1], r * 3.4, ring * 0.3)
    }

    // Step 3: the AI mark forms, then flies to its place in the headline
    if (t > 2.15 && t < LOCK + 0.12) {
      const form = smooth(ramp(t, 2.15, 2.45))
      const q = smooth(ramp(t, 2.5, LOCK) ** 1.3)
      const path = [hub[0], hub[1], hub[0] - w * 0.06, hub[1] + h * 0.42, aiGoal[0] + w * 0.24, aiGoal[1] - h * 0.02, aiGoal[0], aiGoal[1]]
      const [px, py] = along(path, q)
      const final = parseFloat(getComputedStyle(ai).fontSize) / EM
      const s = mix(final * 1.5 * (0.35 + 0.65 * form), final, q)
      if (q > 0) trail((at) => along(path, at), q, 0.4, ['#5fdcff', '#ffffff', '#ffb35c', '#37b6e6'], 4, 0.8 * (1 - ramp(t, LOCK, LOCK + 0.1)))
      dot(cyan, px, py, 190 * form, 0.4 * (1 - ramp(t, LOCK, LOCK + 0.12)))
      place(mark, [s, 0, 0, s, px, py], form * (1 - ramp(t, LOCK, LOCK + 0.12)))
      if (q > 0 && q < 1) for (let k = 0; k < 2; k++) emit(px, py, (Math.random() - 0.5) * 90, (Math.random() - 0.5) * 90, 0.3 + Math.random() * 0.5, 3 + Math.random() * 4, cyan)
    }
    if (!burst && t >= FUSE - 0.03) {
      burst = true
      for (let k = -2; k <= 2; k++) spray(goal[0] + k * goal[2] * 0.2, goal[1], w < 720 ? 26 : 44, w < 720 ? 420 : 760, gold)
    }
    if (!landed && t >= LOCK) {
      landed = true
      spray(aiGoal[0], aiGoal[1], 34, 380, cyan)
    }
    const flash = ramp(t, FUSE - 0.08, FUSE) * (1 - ramp(t, FUSE, FUSE + 0.5)) ** 2
    if (flash > 0) {
      dot(gold, goal[0], goal[1], goal[2] * 2.6, flash * 0.9)
      dot(gold, goal[0], goal[1], goal[2] * 1.1, flash)
    }

    // Sparks: short streaks that slow down, fall a little and fade
    sparks = sparks.filter((s) => (s.age += dt) < s.life)
    const drag = Math.exp(-2.6 * dt)
    for (const s of sparks) {
      s.px += s.vx * dt
      s.py += s.vy * dt
      s.vx *= drag
      s.vy = s.vy * drag + 46 * dt
      const fade = 1 - s.age / s.life
      const speed = Math.hypot(s.vx, s.vy)
      if (speed > 90) {
        x.globalAlpha = fade * 0.7
        x.strokeStyle = s.img === gold ? '#ffc37a' : '#a9ecff'
        x.lineWidth = s.size * 0.22
        x.beginPath()
        x.moveTo(s.px, s.py)
        x.lineTo(s.px - s.vx * 0.035, s.py - s.vy * 0.035)
        x.stroke()
      }
      dot(s.img, s.px, s.py, s.size * 1.6, fade)
    }
    return t >= END && !sparks.length
  }
  return { draw, resize }
}
