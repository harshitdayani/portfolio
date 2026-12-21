import { STOPS } from './stops.js'
import { END, FUSE, LOCK, SETTLE, board, createIntro } from './intro.js'

const $ = (s, root = document) => root.querySelector(s)
const $$ = (s, root = document) => [...root.querySelectorAll(s)]
const clamp = (x) => Math.max(0, Math.min(1, x))
const root = document.documentElement
const reduced = root.classList.contains('still')
const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? 0 : ms))

// Run once when an element scrolls into view
const onSeen = (el, run, threshold = 0.35) => {
  const io = new IntersectionObserver((entries) => {
    if (!entries.some((e) => e.isIntersecting)) return
    io.disconnect()
    run()
  }, { threshold })
  io.observe(el)
}

// Headlines: screen readers get the plain text, the letters are only for show
for (const h of $$('.rise')) {
  const text = h.textContent
  let i = 0
  const letters = text.split(' ').map((w) => `<span class="word">${[...w].map((c) => `<span class="ch"><i style="--i:${i++}">${c}</i></span>`).join('')}</span>`).join(' ')
  h.innerHTML = `<span class="sr">${text}</span><span aria-hidden="true">${letters}</span>`
  onSeen(h, () => requestAnimationFrame(() => h.classList.add('in')))
}

/* Launch and header */
const launch = $('.launch')
const bar = $('#bar')
const marker = $('.marker')
const sections = $$('#bar nav a[href^="#"]').map((link) => ({ link, el: $(link.hash) }))
const state = { px: 0, py: 0 }
let scene
let intro
let clock = 0
let queued = false
let frames = 0
let slow = 0
let last = 0
let stale = true // the board needs drawing again
let sharpenTimer

const request = () => {
  if (queued) return
  queued = true
  requestAnimationFrame(frame)
}
function frame(now) {
  queued = false
  const y = scrollY
  bar.dataset.mode = y > 80 ? 'pill' : 'hero'
  const here = sections.findLast(({ el }) => el.getBoundingClientRect().top < innerHeight * 0.4)
  marker.classList.toggle('on', !!here)
  for (const s of sections) s.link.classList.toggle('on', s === here)
  if (here) marker.style.transform = `translateX(${here.link.offsetLeft - marker.offsetLeft}px)`
  if (root.classList.contains('still')) return

  if (!scene) return
  if (y > innerHeight * 0.25) settle()
  if (y >= launch.offsetHeight) return
  const dt = Math.min(0.05, (now - (last || now)) / 1000)
  last = now
  if (clock < END || intro) clock += dt
  // Scrolling alone changes nothing on the board, so it costs no drawing
  if (intro || stale) {
    Object.assign(state, board(clock))
    scene.draw(state)
    stale = false
  }
  if (!intro) return
  root.classList.toggle('fused', clock >= FUSE)
  root.classList.toggle('locked', clock >= LOCK)
  root.classList.toggle('settled', clock >= SETTLE)
  root.classList.toggle('shine', clock >= END)
  if (intro.draw(clock, dt) && clock > END + 1.1) {
    // 'settled' stays: the arrow is still doing its nudge
    intro = null
    root.classList.remove('intro', 'fused', 'locked', 'shine')
    sharpenSoon()
  }
  // If the opening runs slowly, draw fewer pixels. Battery savers hold pages at 30 frames a second (0.033), which is not slow.
  if (dt > 0.045) slow++
  if (++frames % 20 === 0) {
    if (slow > 10) scene.slower()
    slow = 0
  }
  request()
}
// Full sharpness once the opening is over and the page is not being scrolled
function sharpenSoon() {
  clearTimeout(sharpenTimer)
  sharpenTimer = setTimeout(() => {
    sharpenTimer = 0
    scene?.sharpen()
    stale = true
    request()
  }, 200)
}
// Jump to the finished headline: the visitor scrolled, or 3D is missing or slow to arrive
function settle() {
  if (!root.classList.contains('intro')) return
  root.classList.remove('intro', 'fused', 'locked', 'settled', 'shine')
  clock = END
  intro = null
  const fx = $('.fx')
  fx.width = fx.width
  stale = true
  sharpenSoon()
}
addEventListener('scroll', () => {
  if (sharpenTimer) sharpenSoon()
  request()
}, { passive: true })
const size = () => {
  scene?.resize(launch.clientWidth, launch.clientHeight)
  intro?.resize()
  stale = true
  request()
}
new ResizeObserver(size).observe(launch)
request()

if (!reduced) {
  import('./scene.js')
    .then(({ createScene }) => createScene($('.board'), { small: innerWidth < 720 }))
    .then((s) => {
      scene = s
      size()
      if (root.classList.contains('intro')) intro = createIntro($('.fx'), scene, { full: $('.w-full'), ai: $('.w-ai') })
      else sharpenSoon()
      if (matchMedia('(hover: hover)').matches)
        launch.addEventListener('pointermove', (e) => {
          state.px = e.clientX / innerWidth - 0.5
          state.py = e.clientY / innerHeight - 0.5
          stale = true
          request()
        })
    })
    .catch((error) => {
      console.warn('3D is not available, showing the still picture.', error)
      settle()
      root.classList.add('still')
      request()
    })
  // On a slow connection the headline should not wait for the 3D
  setTimeout(() => scene || settle(), 3000)
  $('.board').addEventListener('webglcontextlost', () => {
    settle()
    scene = null
    root.classList.add('still')
    request()
  })
}
/* Work: a trip along one wire, one stop per tool. It moves on by itself unless the visitor is using it. */
const work = $('.work')
const N = STOPS.length
$('.stops', work).innerHTML = STOPS.map((s, i) => `<article class="stop" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${N}"><div class="story"><p class="when">${s.when}</p><h3>${s.q}</h3><p>${s.a}</p></div><ul class="uses" aria-label="Made with">${s.uses.map(([name, job]) => `<li><b>${name}<span class="sr">:</span> </b>${job}</li>`).join('')}</ul></article>`).join('')
$('.timeline', work).innerHTML = STOPS.map((s) => `<button><i><b></b></i><span>${s.yr}, ${s.tool}</span></button>`).join('')
const stops = $$('.stop', work)
const stories = $$('.story', work)
const marks = $$('.timeline button', work)
const fills = $$('.timeline i b', work)
const hold = $('#hold')
const DWELL = 8 // seconds at each stop
const BUILD = 5.2 // seconds for a model to assemble and play
let work3d
let cur = 0
let from = 0
let at = 0
let travel = 1
let trip = 1.4
let local = reduced ? BUILD : 0
let held = reduced
let hover = false
let seen = false
let workQueued = false
let workLast = 0
const smooth = (x) => x * x * (3 - 2 * x)
const mix = (a, b, q) => a + (b - a) * q
const moving = () => !held && !hover && !work.contains(document.activeElement)
const workRequest = () => {
  if (workQueued || !seen) return
  workQueued = true
  requestAnimationFrame(workFrame)
}
function goTo(i, said) {
  i = (i + N) % N
  if (i === cur) return
  from = at
  trip = 1.4 * (1 + 0.15 * (Math.abs(i - at) - 1))
  travel = reduced || !work3d ? 1 : 0
  cur = i
  local = reduced ? BUILD : 0
  if (said) $('#work-said').textContent = `${i + 1} of ${N}: ${STOPS[i].tool}`
  workRequest()
}
function workFrame(now) {
  workQueued = false
  const dt = Math.min(0.05, (now - (workLast || now)) / 1000)
  workLast = now
  if (travel < 1) travel = Math.min(1, travel + dt / trip)
  else if (!held) local += dt
  if (local >= DWELL && moving()) goTo(cur + 1)
  at = mix(from, cur, smooth(travel))
  marks.forEach((m, k) => m.setAttribute('aria-current', k === cur))
  fills.forEach((f, k) => (f.style.transform = `scaleX(${k < cur ? 1 : k > cur ? 0 : reduced ? 1 : clamp(local / DWELL)})`))
  stops.forEach((s, k) => s.classList.toggle('on', k === cur))
  if (!work3d) return
  const prog = STOPS.map((_, k) => (k === cur ? (travel < 1 ? 0 : clamp(local / BUILD)) : k === from && travel < 1 ? 1 : 0))
  const { shots, span } = work3d.draw({ at, prog })
  stops.forEach((s, k) => {
    const d = k - at
    const near = Math.abs(d) < 0.9
    s.style.visibility = near ? 'visible' : 'hidden'
    if (!near) return
    stories[k].style.transform = `translateX(${d * span}px)`
    const row = shots[k]
    // Each caption is as wide as the gap between chips allows
    const room = row.length > 1 ? Math.abs(row[1][0] - row[0][0]) - 4 : 170
    $$('li', s).forEach((li, j) => {
      const [x, y, shown] = row[j]
      li.style.width = `${Math.min(170, room)}px`
      li.style.left = `${x}px`
      li.style.top = `${y}px`
      li.style.opacity = shown
    })
  })
  // Keep going while something moves; a paused, finished stop needs no frames
  if (travel < 1 || !held || local < BUILD) workRequest()
  else workLast = 0
}
$('#prev').addEventListener('click', () => goTo(cur - 1, true))
$('#next').addEventListener('click', () => goTo(cur + 1, true))
marks.forEach((m, k) => m.addEventListener('click', () => goTo(k, true)))
hold.addEventListener('click', () => {
  held = !held
  // Pausing stops all motion, so the stop jumps to its finished picture
  if (held) local = Math.max(local, BUILD)
  hold.setAttribute('aria-pressed', held)
  hold.setAttribute('aria-label', held ? 'Play the tour' : 'Pause the tour')
  workLast = 0
  workRequest()
})
hold.setAttribute('aria-pressed', held)
if (held) hold.setAttribute('aria-label', 'Play the tour')
work.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && (hover = true))
work.addEventListener('pointerleave', () => (hover = false))
// Swipe sideways on a touch screen
let swipe = null
work.addEventListener('pointerdown', (e) => e.pointerType !== 'mouse' && (swipe = [e.clientX, e.clientY]))
work.addEventListener('pointerup', (e) => {
  if (!swipe) return
  const dx = e.clientX - swipe[0]
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - swipe[1])) goTo(cur + (dx < 0 ? 1 : -1), true)
  swipe = null
})
new IntersectionObserver(([e]) => {
  seen = e.isIntersecting
  workLast = 0
  workRequest()
}).observe(work)
new ResizeObserver(() => {
  work3d?.resize(work.clientWidth, work.clientHeight)
  workRequest()
}).observe(work)
// The models load as the visitor gets close
const near = new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) return
  near.disconnect()
  import('./work.js')
    .then(({ createWork }) => createWork($('.work-3d'), STOPS))
    .then((w) => {
      work3d = w
      w.resize(work.clientWidth, work.clientHeight)
      workRequest()
    })
    .catch((error) => {
      console.warn('3D is not available, showing the work as text.', error)
      work.classList.add('flat')
      workRequest()
    })
}, { rootMargin: '900px 0px' })
near.observe(work)
$('.work-3d').addEventListener('webglcontextlost', () => {
  work3d = null
  work.classList.add('flat')
  stops.forEach((s) => (s.style.visibility = ''))
})

/* Experience */
const jobs = $('.jobs')
const rows = $$('.job')
let active = rows[0]
const highlight = (row) => {
  active = row
  for (const r of rows) r.classList.toggle('on', r === row)
  jobs.style.setProperty('--y', `${row.offsetTop}px`)
  jobs.style.setProperty('--h', `${row.offsetHeight}px`)
}
if (matchMedia('(hover: hover)').matches) for (const r of rows) r.addEventListener('pointerenter', () => highlight(r))
else // Touch screens: the row in the middle of the screen lights up
  addEventListener('scroll', () => {
    const middle = innerHeight / 2
    const row = rows.find((r) => r.getBoundingClientRect().bottom > middle) ?? rows.at(-1)
    if (row !== active) highlight(row)
  }, { passive: true })
new ResizeObserver(() => highlight(active)).observe(jobs)
onSeen(jobs, () => jobs.classList.add('in'), 0.2)
onSeen($('.years'), async () => {
  const n = $('.years strong')
  if (!reduced) for (let i = 0; i < 7; i++) {
    n.textContent = i
    await wait(150)
  }
  n.textContent = '7+'
}, 0.6)

/* Contact links */
const links = $('.links')
for (const a of $$('a', links)) for (const type of ['pointerenter', 'focus']) a.addEventListener(type, () => {
  for (const b of $$('a', links)) b.classList.toggle('on', a === b)
  links.style.setProperty('--x', `${a.offsetLeft}px`)
  links.style.setProperty('--w', `${a.offsetWidth}px`)
  links.classList.add('hot')
})
const cool = () => {
  links.classList.remove('hot')
  for (const a of $$('a', links)) a.classList.remove('on')
}
links.addEventListener('pointerleave', cool)
links.addEventListener('focusout', cool)
