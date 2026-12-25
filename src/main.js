import '@fontsource/cinzel/500.css'
import '@fontsource/cinzel/600.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import './styles.css'
import * as THREE from 'three'

import { createMaterials } from './world/materials.js'
import { createTerrain, createPaths } from './world/terrainMesh.js'
import { createEnvironment } from './world/environment.js'
import { createFortress } from './world/fortress.js'
import { createLighthouse } from './world/lighthouse.js'
import { createNature } from './world/nature.js'
import { createProps } from './world/props.js'
import { createBraziers, BRAZIER_DEFS } from './world/braziers.js'
import { FORTRESS_Y, LIGHTHOUSE } from './world/terrain.js'
import {
  TIME_PRESETS, WEATHER_PRESETS, evaluateAtmosphere, createWeatherState, blendWeather,
} from './world/atmosphere.js'
import { Player } from './game/player.js'
import { AmbientAudio } from './game/audio.js'
import {
  BRAZIER_LORE, LANDMARKS, phaseForHour, formatHour, wrapHour, wrapDelta,
  windLabel, seaStateLabel, icon, TIME_ICONS, WEATHER_ICONS,
} from './game/content.js'
import { clamp } from './lib/noise.js'

// ---------------------------------------------------------------------------
// DOM shortcuts & constants
// ---------------------------------------------------------------------------
const $ = (id) => document.getElementById(id)

const els = {
  canvas: $('scene'),
  body: document.body,
  loading: $('loading'),
  loadingStatus: $('loading-status'),
  loadingBar: $('loading-bar'),
  intro: $('intro'),
  introMeta: $('start-meta'),
  btnStart: $('btn-start'),
  fatal: $('fatal'),
  fatalText: $('fatal-text'),
  hud: $('hud'),
  reticle: $('reticle'),
  brandSub: $('brand-sub'),
  clockIcon: $('clock-icon'),
  clockTime: $('clock-time'),
  clockLabel: $('clock-label'),
  btnSky: $('btn-sky'),
  btnSkyClose: $('btn-sky-close'),
  btnSound: $('btn-sound'),
  btnHelp: $('btn-help'),
  skyPanel: $('sky-panel'),
  skyReadout: $('sky-readout'),
  btnCycle: $('btn-cycle'),
  timeChips: $('time-chips'),
  weatherChips: $('weather-chips'),
  journal: $('journal'),
  journalToggle: $('journal-toggle'),
  journalChev: $('journal-chev'),
  journalTitle: $('journal-title'),
  wardList: $('ward-list'),
  landList: $('land-list'),
  wardCount: $('ward-count'),
  landCount: $('land-count'),
  toasts: $('toasts'),
  prompt: $('prompt'),
  promptText: $('prompt-text'),
  compassTrack: $('compass-track'),
  pause: $('pause'),
  pauseStats: $('pause-stats'),
  pauseText: $('pause-text'),
  btnResume: $('btn-resume'),
  btnGuidePause: $('btn-guide-pause'),
  guide: $('guide'),
  guideCloses: Array.from(document.querySelectorAll('.js-guide-close')),
  joystick: $('joystick'),
  btnJump: $('btn-jump'),
}

const START = { x: 11.8, z: 40.6, yaw: 0.34, pitch: 0.02 }
const compactQuery = window.matchMedia('(max-width: 820px), (pointer: coarse)')
const isCompact = () => compactQuery.matches
const DAY_CYCLE_RATE = 0.07 // in-game hours per real second
const DAY_START_HOUR = 17.18
const DAY_START_WEATHER = 'clear'
const INTRO_FOV = 56
const COMPASS_SPAN = 82 // degrees from centre to the edge of the compass window
const LAMP_BASE = new THREE.Color(0xffe7b0)

// ---------------------------------------------------------------------------
// State & mutable world handles
// ---------------------------------------------------------------------------
const state = {
  phase: 'loading', // loading | intro | playing | paused | guide
  guideReturn: null,
  elapsed: 0,
  hour: DAY_START_HOUR,
  hourAnim: null,
  timePresetId: null,
  autoCycle: false,
  weather: createWeatherState(WEATHER_PRESETS.find((w) => w.id === DAY_START_WEATHER)),
  weatherTarget: createWeatherState(WEATHER_PRESETS.find((w) => w.id === DAY_START_WEATHER)),
  weatherPresetId: DAY_START_WEATHER,
  soundOn: true,
  litIds: new Set(),
  discovered: new Set(),
  allLit: false,
  completion: 0,
  nearBrazier: undefined,
  prevFlash: 0,
  lastThunder: -10,
  pauseGuard: 0,
  lockAttempts: 0,
  lockFallbackNoted: false,
}

let renderer
let scene
let camera
let mats
let env
let fortress
let lighthouse
let nature
let props
let braziers
let player
let audio
let colliders
let clockBeacon
let clockBeaconMat
let clockBeaconLight

const lastUI = { time: '', label: '', iconName: '', readout: '', journalTitle: '' }

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------
const tick = () => new Promise((resolve) => setTimeout(resolve, 16))
const blurActive = () => {
  const el = document.activeElement
  if (el && el !== document.body && typeof el.blur === 'function') el.blur()
}
const wrapDeg = (a) => ((a + 540) % 360) - 180
const bearingTo = (x, z) => {
  // 0 = north (-Z), 90 = east (+X)
  return (Math.atan2(x - player.x, -(z - player.z)) * 180) / Math.PI
}

function setLoading(text, pct) {
  els.loadingStatus.textContent = text
  els.loadingBar.style.width = `${pct}%`
}

function fatal(message) {
  els.fatalText.textContent = message
  els.fatal.classList.remove('is-hidden')
  els.loading.classList.add('is-hidden')
  els.intro.classList.add('is-hidden')
  els.hud.classList.add('is-hidden')
}

// ---------------------------------------------------------------------------
// Toasts
// ---------------------------------------------------------------------------
function showToast({ eyebrow = '', title = '', body = '', type = '', iconName = 'flame', duration = 5400 }) {
  if (!title) return
  const el = document.createElement('div')
  el.className = `toast${type ? ` toast--${type}` : ''}`
  el.setAttribute('role', 'status')
  el.innerHTML =
    `<span class="toast__icon">${icon(iconName, 18, 1.9)}</span>` +
    `<div class="toast__content">` +
    (eyebrow ? `<p class="toast__eyebrow">${eyebrow}</p>` : '') +
    `<h3 class="toast__title">${title}</h3>` +
    (body ? `<p class="toast__body">${body}</p>` : '') +
    `</div>`
  els.toasts.appendChild(el)
  const live = Array.from(els.toasts.children).filter((c) => !c.classList.contains('is-leaving'))
  while (live.length > 3) live.shift().remove()
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-visible')))
  window.setTimeout(() => {
    el.classList.remove('is-visible')
    el.classList.add('is-leaving')
    window.setTimeout(() => el.remove(), 520)
  }, duration)
}

// ---------------------------------------------------------------------------
// Journal
// ---------------------------------------------------------------------------
function updateJournalTitle() {
  const lit = state.litIds.size
  const left = BRAZIER_DEFS.length - lit
  let title
  if (left <= 0) title = 'Every wardfire burns'
  else if (lit === 0) title = 'Five wardfires have gone dark'
  else if (left === 1) title = 'One wardfire still sleeps'
  else title = `${left} wardfires still sleep`
  if (title !== lastUI.journalTitle) {
    lastUI.journalTitle = title
    els.journalTitle.textContent = title
  }
}

function renderWards() {
  const lit = state.litIds.size
  els.wardCount.textContent = `${lit} / ${BRAZIER_DEFS.length}`
  els.wardList.innerHTML = braziers.list
    .map((b) => {
      const on = b.lit
      return (
        `<li class="ward${on ? ' is-lit' : ''}">` +
        `<span class="ward__icon">${icon(on ? 'flame' : 'flameSmall', 14, 1.8)}</span>` +
        `<span class="ward__text"><span class="ward__name">${b.label}</span>` +
        `<span class="ward__hint">${on ? 'Burning bright' : b.hint}</span></span></li>`
      )
    })
    .join('')
  updateJournalTitle()
}

function renderLands() {
  const found = state.discovered.size
  els.landCount.textContent = `${found} / ${LANDMARKS.length}`
  els.landList.innerHTML = LANDMARKS.map((lm) => {
    const on = state.discovered.has(lm.id)
    return (
      `<li class="land${on ? ' is-found' : ''}"${on ? ` title="${lm.lore}"` : ''}>` +
      `<span class="land__dot" aria-hidden="true"></span><span>${on ? lm.title : '— — —'}</span></li>`
    )
  }).join('')
}

function setJournalCollapsed(collapsed) {
  els.journal.classList.toggle('is-collapsed', collapsed)
  els.journalToggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true')
}

// ---------------------------------------------------------------------------
// Time & weather controls
// ---------------------------------------------------------------------------
function activeTimePresetId() {
  if (!state.autoCycle && state.timePresetId) return state.timePresetId
  let best = null
  let bestD = 0.38
  for (const p of TIME_PRESETS) {
    const d = Math.abs(wrapDelta(state.hour - p.hour))
    if (d < bestD) {
      bestD = d
      best = p.id
    }
  }
  return best
}

function syncChips() {
  const timeId = activeTimePresetId()
  for (const btn of els.timeChips.children) {
    const on = btn.dataset.time === timeId
    if (btn.classList.contains('is-active') !== on) {
      btn.classList.toggle('is-active', on)
      btn.setAttribute('aria-pressed', on ? 'true' : 'false')
    }
  }
  for (const btn of els.weatherChips.children) {
    const on = btn.dataset.weather === state.weatherPresetId
    if (btn.classList.contains('is-active') !== on) {
      btn.classList.toggle('is-active', on)
      btn.setAttribute('aria-pressed', on ? 'true' : 'false')
    }
  }
}

function syncClockUI() {
  const phase = phaseForHour(state.hour)
  const timeStr = formatHour(state.hour)
  if (timeStr !== lastUI.time) {
    lastUI.time = timeStr
    els.clockTime.textContent = timeStr
  }
  const wp = WEATHER_PRESETS.find((w) => w.id === state.weatherPresetId) || WEATHER_PRESETS[0]
  const label = `${phase.label} · ${wp.label}`
  if (label !== lastUI.label) {
    lastUI.label = label
    els.clockLabel.textContent = label
  }
  const iconName = TIME_ICONS[phase.id]
  if (iconName !== lastUI.iconName) {
    lastUI.iconName = iconName
    els.clockIcon.innerHTML = icon(iconName, 20, 1.8)
  }
  const readout = `${windLabel(state.weather.wind)} · ${seaStateLabel(state.weather.waveAmp)}`
  if (readout !== lastUI.readout) {
    lastUI.readout = readout
    els.skyReadout.textContent = readout
  }
  syncChips()
}

function setAutoCycle(on) {
  state.autoCycle = !!on
  els.btnCycle.setAttribute('aria-pressed', state.autoCycle ? 'true' : 'false')
  if (state.autoCycle) {
    state.hourAnim = null
    state.timePresetId = null
  }
  syncChips()
}

function setTimePreset(preset) {
  if (!preset) return
  setAutoCycle(false)
  state.timePresetId = preset.id
  const delta = wrapDelta(preset.hour - state.hour)
  if (Math.abs(delta) < 0.015) {
    state.hour = preset.hour
    state.hourAnim = null
  } else {
    state.hourAnim = {
      from: state.hour,
      delta,
      t: 0,
      dur: clamp(0.5 + Math.abs(delta) * 0.11, 0.55, 2.1),
    }
  }
  syncClockUI()
}

function setWeatherPreset(preset) {
  if (!preset) return
  state.weatherPresetId = preset.id
  state.weatherTarget = createWeatherState(preset)
  syncClockUI()
}

function advanceSky(dt) {
  if (state.autoCycle) {
    state.hour = wrapHour(state.hour + dt * DAY_CYCLE_RATE)
  } else if (state.hourAnim) {
    const a = state.hourAnim
    a.t += dt
    const u = clamp(a.t / a.dur, 0, 1)
    const e = u * u * (3 - 2 * u)
    state.hour = wrapHour(a.from + a.delta * e)
    if (u >= 1) {
      state.hour = wrapHour(a.from + a.delta)
      state.hourAnim = null
    }
  }
  const alpha = 1 - Math.exp(-dt * 1.15)
  blendWeather(state.weather, state.weatherTarget, alpha)
}

// ---------------------------------------------------------------------------
// Audio
// ---------------------------------------------------------------------------
function setSound(on) {
  state.soundOn = !!on
  if (audio) {
    audio.setEnabled(state.soundOn)
    if (state.soundOn && audio.ctx && audio.ctx.state === 'suspended') audio.ctx.resume().catch(() => {})
  }
  els.btnSound.innerHTML = icon(state.soundOn ? 'soundOn' : 'soundOff', 18, 1.75)
  els.btnSound.setAttribute('aria-pressed', state.soundOn ? 'true' : 'false')
  els.btnSound.setAttribute('aria-label', state.soundOn ? 'Mute sound' : 'Unmute sound')
  els.btnSound.title = `${state.soundOn ? 'Sound on' : 'Sound off'} (M)`
  els.btnSound.classList.toggle('is-off', !state.soundOn)
}

function toggleSound() {
  setSound(!state.soundOn)
}

// ---------------------------------------------------------------------------
// Pointer lock & game phases
// ---------------------------------------------------------------------------
function noteLockFallback() {
  if (state.lockFallbackNoted) return
  state.lockFallbackNoted = true
  showToast({
    type: 'survey',
    eyebrow: 'Mouse capture unavailable',
    title: 'Click and drag to look around',
    body: 'Your browser did not grant pointer lock. Drag on the view to turn, use WASD to walk, and press H for the field guide.',
    iconName: 'mouse',
    duration: 6000,
  })
}

function tryRequestLock() {
  if (!player || player.isCoarse) return
  state.lockAttempts = 0
  const ok = player.requestLock()
  if (!ok) noteLockFallback()
}

function onLockChange(locked) {
  els.body.classList.toggle('is-locked', locked)
  if (locked) {
    state.lockAttempts = 0
    return
  }
  // Losing the mouse capture mid-exploration (Esc, alt-tab, etc.) pauses the game.
  if (state.phase === 'playing') pauseGame('lock')
}

function onLockError() {
  els.body.classList.remove('is-locked')
  if (state.phase !== 'playing' || !player || player.isCoarse) return
  if (state.lockAttempts < 1) {
    // Browsers refuse a new lock for ~1s after Esc; retry once before falling back.
    state.lockAttempts += 1
    window.setTimeout(() => {
      if (state.phase === 'playing' && !player.locked) {
        const ok = player.requestLock()
        if (!ok) noteLockFallback()
      }
    }, 1300)
    return
  }
  noteLockFallback()
}

function openGuide(from) {
  if (state.phase === 'guide') return
  state.guideReturn = from
  state.phase = 'guide'
  if (from === 'playing') {
    player.setActive(false)
    player.releaseLock()
    els.body.classList.add('is-blocked')
  }
  els.guide.classList.remove('is-hidden')
  blurActive()
}

function closeGuide(resumeAfter = false) {
  if (state.phase !== 'guide') return
  els.guide.classList.add('is-hidden')
  els.body.classList.remove('is-blocked')
  const ret = state.guideReturn
  state.guideReturn = null
  if (ret === 'paused') {
    state.phase = 'paused'
    if (resumeAfter) resumeGame()
    return
  }
  state.phase = 'playing'
  els.body.classList.add('is-playing')
  player.setActive(true)
  blurActive()
  tryRequestLock()
}

function toggleGuide() {
  if (state.phase === 'playing') openGuide('playing')
  else if (state.phase === 'paused') openGuide('paused')
  else if (state.phase === 'guide') closeGuide()
}

function toggleSkyPanel(force) {
  const open = typeof force === 'boolean' ? force : !els.skyPanel.classList.contains('is-open')
  els.skyPanel.classList.toggle('is-open', open)
  els.btnSky.setAttribute('aria-expanded', open ? 'true' : 'false')
}

function pauseGame() {
  if (state.phase !== 'playing') return
  state.phase = 'paused'
  state.pauseGuard = performance.now() + 350
  state.lockAttempts = 0
  player.setActive(false)
  player.releaseLock()
  els.body.classList.remove('is-playing', 'is-locked')
  els.body.classList.add('is-paused')
  toggleSkyPanel(false)
  const phase = phaseForHour(state.hour)
  const wp = WEATHER_PRESETS.find((w) => w.id === state.weatherPresetId) || WEATHER_PRESETS[0]
  els.pauseStats.textContent =
    `Wardfires ${state.litIds.size} / ${BRAZIER_DEFS.length}  ·  Landmarks ${state.discovered.size} / ${LANDMARKS.length}  ·  ` +
    `${formatHour(state.hour)} ${phase.label}  ·  ${wp.label}`
  els.pause.classList.remove('is-hidden')
  blurActive()
}

function resumeGame() {
  if (state.phase !== 'paused') return
  state.phase = 'playing'
  els.pause.classList.add('is-hidden')
  els.body.classList.remove('is-paused')
  els.body.classList.add('is-playing')
  player.setActive(true)
  blurActive()
  tryRequestLock()
}

function startGame() {
  if (state.phase !== 'intro') return
  state.phase = 'playing'
  audio.start()
  audio.setEnabled(state.soundOn)
  els.intro.classList.add('is-hidden')
  els.hud.classList.remove('is-hidden')
  els.reticle.classList.remove('is-hidden')
  els.body.classList.remove('is-intro')
  els.body.classList.add('is-playing')
  blurActive()
  player.enterAt(START.x, START.z, START.yaw, START.pitch)
  syncClockUI()
  tryRequestLock()
}

// ---------------------------------------------------------------------------
// World interaction
// ---------------------------------------------------------------------------
function kindleBrazier(b) {
  if (b.lit) return
  b.lit = true
  state.litIds.add(b.id)
  if (audio) audio.kindle()
  renderWards()
  const lore = BRAZIER_LORE[b.id]
  showToast({
    eyebrow: `Wardfire kindled · ${lore ? lore.region : b.hint}`,
    title: b.label,
    body: lore ? lore.lore : 'The flame catches and the dark steps back.',
    iconName: 'flame',
    duration: 5600,
  })
  if (state.litIds.size >= braziers.list.length && !state.allLit) {
    state.allLit = true
    window.setTimeout(() => {
      if (audio) audio.completion()
    }, 900)
    els.brandSub.textContent = 'The Headland Wakes'
    showToast({
      type: 'complete',
      eyebrow: 'The headland wakes',
      title: 'All five wardfires burn',
      body: 'The Grand Watch’s dial blazes and Tidewatch Light sweeps the sea at full strength. Stay a while — the cliffs are yours to wander.',
      iconName: 'flame',
      duration: 7800,
    })
    updateJournalTitle()
  }
}

function interact() {
  if (state.phase !== 'playing') return
  const b = state.nearBrazier
  if (!b || b.lit) return
  kindleBrazier(b)
}

function discoverLandmark(lm) {
  if (state.discovered.has(lm.id)) return
  state.discovered.add(lm.id)
  if (audio) audio.discovery()
  renderLands()
  showToast({
    type: 'discovery',
    eyebrow: 'Landmark discovered',
    title: lm.title,
    body: lm.lore,
    iconName: 'landmark',
    duration: 6200,
  })
}

function updateProximity() {
  let near = null
  if (state.phase === 'playing') {
    let best = 3.75
    for (const b of braziers.list) {
      if (b.lit) continue
      const d = Math.hypot(player.x - b.x, player.z - b.z)
      if (d < best) {
        best = d
        near = b
      }
    }
  }
  if (near === state.nearBrazier) return
  state.nearBrazier = near
  if (near) {
    els.promptText.textContent = `Kindle ${near.label}`
    els.prompt.setAttribute('aria-label', `Kindle ${near.label}`)
    els.prompt.classList.add('is-visible')
    els.prompt.tabIndex = 0
    els.reticle.classList.add('is-active')
  } else {
    els.prompt.classList.remove('is-visible')
    els.prompt.tabIndex = -1
    els.reticle.classList.remove('is-active')
  }
}

function updateLandmarks() {
  if (state.discovered.size >= LANDMARKS.length) return
  for (const lm of LANDMARKS) {
    if (state.discovered.has(lm.id)) continue
    const d = Math.hypot(player.x - lm.x, player.z - lm.z)
    if (d <= lm.r) discoverLandmark(lm)
  }
}

const BLOCK_MESSAGES = {
  sea: { title: 'The cliff’s edge', body: 'The sea is far below. Tidewatch’s path runs along the headland.' },
  cliff: { title: 'A sheer drop', body: 'The rock falls away here. Best to walk the other way.' },
  steep: { title: 'Too steep to climb', body: 'The headland’s rocks are not meant for scrambling.' },
  bounds: { title: 'The path ends', body: 'The western march fades into mist beyond this point.' },
}

function onBlocked(reason) {
  if (state.phase !== 'playing') return
  const msg = BLOCK_MESSAGES[reason] || BLOCK_MESSAGES.bounds
  showToast({
    type: 'survey',
    eyebrow: 'The path ends',
    title: msg.title,
    body: msg.body,
    iconName: 'pin',
    duration: 3600,
  })
}

// ---------------------------------------------------------------------------
// Compass
// ---------------------------------------------------------------------------
const compassItems = []

function buildCompass() {
  els.compassTrack.innerHTML = ''
  compassItems.length = 0

  const add = (el) => {
    els.compassTrack.appendChild(el)
    const item = { el, deg: 0, kind: 'fixed', key: '' }
    compassItems.push(item)
    return item
  }

  // Fixed heading markers every 15 degrees.
  const named = { 0: 'N', 45: 'NE', 90: 'E', 135: 'SE', 180: 'S', 225: 'SW', 270: 'W', 315: 'NW' }
  for (let deg = 0; deg < 360; deg += 15) {
    const el = document.createElement('span')
    if (named[deg]) {
      el.className = `compass__item ${deg % 90 === 0 ? 'compass__item--major' : 'compass__item--mid'}`
      el.textContent = named[deg]
    } else {
      el.className = 'compass__item compass__item--minor'
    }
    const item = add(el)
    item.deg = deg
    item.kind = 'heading'
  }

  // Dynamic markers: the lighthouse and every unlit wardfire.
  {
    const el = document.createElement('span')
    el.className = 'compass__item compass__marker compass__marker--lighthouse'
    el.innerHTML = icon('lighthouse', 17, 1.8)
    const item = add(el)
    item.kind = 'poi'
    item.key = 'lighthouse'
    item.target = { x: LIGHTHOUSE.x, z: LIGHTHOUSE.z }
  }
  for (const b of braziers.list) {
    const el = document.createElement('span')
    el.className = 'compass__item compass__marker'
    el.innerHTML = icon('flameSmall', 15, 1.9)
    const item = add(el)
    item.kind = 'poi'
    item.key = b.id
    item.target = { x: b.x, z: b.z }
    item.brazier = b
  }
}

function updateCompass() {
  if (!compassItems.length) return
  const w = els.compassTrack.clientWidth
  if (!w) return
  const half = w / 2
  const heading = player ? player.headingDeg : 0
  for (const item of compassItems) {
    if (item.kind === 'poi') {
      if (item.key === 'lighthouse') {
        item.deg = bearingTo(item.target.x, item.target.z)
      } else {
        if (item.brazier && item.brazier.lit) {
          if (item.el.style.display !== 'none') item.el.style.display = 'none'
          continue
        }
        item.deg = bearingTo(item.target.x, item.target.z)
      }
    }
    let rel = wrapDeg(item.deg - heading)
    const visible = Math.abs(rel) <= COMPASS_SPAN + 6
    if (!visible) {
      if (item.el.style.display !== 'none') item.el.style.display = 'none'
      continue
    }
    if (item.el.style.display === 'none') item.el.style.display = ''
    const x = half + (rel / COMPASS_SPAN) * half
    const fade = clamp(1 - (Math.abs(rel) - (COMPASS_SPAN - 18)) / 24, 0, 1)
    item.el.style.transform = `translate3d(${x.toFixed(1)}px, -50%, 0) translateX(-50%)`
    item.el.style.opacity = fade.toFixed(2)
  }
}

// ---------------------------------------------------------------------------
// World extras, lighting & per-frame simulation
// ---------------------------------------------------------------------------
function buildWorldExtras() {
  // The Grand Watch's lamp, kindled when every wardfire burns.
  clockBeaconMat = new THREE.SpriteMaterial({
    map: mats.textures.glowTex, color: 0xffc56e, transparent: true, opacity: 0,
    depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
  })
  clockBeacon = new THREE.Sprite(clockBeaconMat)
  const tower = fortress.clockTower.group
  clockBeacon.position.set(tower.position.x, fortress.clockTower.topWorldY + 1.2, tower.position.z)
  clockBeacon.scale.setScalar(13)
  clockBeacon.renderOrder = 7
  clockBeacon.visible = false
  scene.add(clockBeacon)

  clockBeaconLight = new THREE.PointLight(0xffc873, 0, 46, 1.8)
  // In front of the illuminated clock dial, washing the courtyard in warm light.
  clockBeaconLight.position.set(14.45 - 0.333 * 7, FORTRESS_Y + 16.2, -18.7 + 0.943 * 7)
  scene.add(clockBeaconLight)

  // Lights and shadows for the ocean and cliffs are shared by all modules.
  env.sunLight.shadow.camera.updateProjectionMatrix()
}

function updateBraziers(dt, night) {
  const t = state.elapsed
  for (const b of braziers.list) {
    if (b.lit && b.litLevel < 1) b.litLevel = Math.min(1, b.litLevel + dt * 0.9)
    else if (!b.lit && b.litLevel > 0) b.litLevel = Math.max(0, b.litLevel - dt * 2.4)
    const lv = b.litLevel
    const flick = 0.93 + 0.05 * Math.sin(t * 9.3 + b.index * 2.1) + 0.03 * Math.sin(t * 21.7 + b.index)

    b.flameUniforms.uTime.value = t + b.idleTime
    b.flameUniforms.uGrow.value = lv
    b.flameGroup.visible = lv > 0.008

    b.glowMat.opacity = lv * (0.32 + 0.5 * night) * flick
    b.glow.scale.setScalar((6.4 + 1.8 * night) * (0.94 + 0.06 * Math.sin(t * 6.1 + b.index)))

    b.pillarMat.uniforms.uTime.value = t
    b.pillarMat.uniforms.uOpacity.value = (1 - lv) * (0.55 + 0.28 * night) * (0.92 + 0.08 * Math.sin(t * 1.8 + b.index))
    b.pillar.visible = lv < 0.995

    b.coalMat.emissiveIntensity = lv * (2.2 + 0.7 * Math.sin(t * 5.3 + b.index))
    b.light.intensity = lv * (8 + 26 * night) * flick

    b.emberMat.color.setHex(lv > 0.5 ? 0xffa552 : 0xffd27a)
    b.emberMat.opacity = 0.55 + 0.35 * night
    const pos = b.emberPositions
    for (let i = 0; i < b.emberData.length; i++) {
      const e = b.emberData[i]
      const p = (e.phase + t * e.speed * (0.5 + 0.75 * lv)) % 1
      const rise = 1.62 + p * (1.05 + 1.35 * lv)
      const a = e.angle + t * e.spin
      const rad = e.radius * (1 - p * 0.55) * (0.62 + 0.25 * lv)
      pos[i * 3] = Math.cos(a) * rad + Math.sin(t * 1.7 + e.wobble + i) * 0.09 * p
      pos[i * 3 + 1] = rise
      pos[i * 3 + 2] = Math.sin(a) * rad + Math.cos(t * 1.3 + e.wobble) * 0.09 * p
    }
    b.emberGeo.attributes.position.needsUpdate = true
  }
}

function updateLighthouse(night) {
  const t = state.elapsed
  const comp = state.completion
  lighthouse.beamGroup.rotation.y = t * 0.27
  const beamLevel = night * (0.44 + 0.6 * comp)
  for (const bm of lighthouse.beamMats) {
    bm.uniforms.uTime.value = t
    bm.uniforms.uIntensity.value = beamLevel
  }
  const showBeams = beamLevel > 0.012
  for (const beam of lighthouse.beams) beam.visible = showBeams
  lighthouse.lanternLight.intensity = night * (38 + 92 * comp) * (0.96 + 0.04 * Math.sin(t * 2.1))
  lighthouse.spot.intensity = night * (85 + 175 * comp)
  lighthouse.lampMat.color.copy(LAMP_BASE).multiplyScalar(0.62 + 0.55 * night + comp * 0.22)
}

function updateMaterials(params, night, ambient) {
  for (const m of mats.windowMats) m.emissiveIntensity = params.windowGlow
  mats.lanternGlass.emissiveIntensity = params.lanternGlow * 1.9
  mats.lighthouseGlass.emissiveIntensity = params.lanternGlow * (1.9 + 1.2 * state.completion)
  mats.clock.emissiveIntensity = params.lanternGlow * (0.85 + 1.15 * state.completion) + state.completion * 0.7

  mats.banner.uniforms.uTime.value = state.elapsed
  mats.banner.uniforms.uWind.value = clamp(state.weather.wind, 0, 1.25)
  mats.banner.uniforms.uLight.value = 0.2 + 0.86 * ambient

  for (const gm of props.glowSprites) gm.opacity = 0.22 + 0.6 * night
  for (const l of props.lanternLights) l.intensity = 4 + 17 * night
}

function updateClockBeacon(night) {
  const comp = state.completion
  clockBeacon.visible = comp > 0.004
  if (clockBeacon.visible) {
    clockBeaconMat.opacity = comp * (0.36 + 0.5 * night) * (0.9 + 0.1 * Math.sin(state.elapsed * 1.7))
    const sc = 10 + comp * 5 + Math.sin(state.elapsed * 1.3) * 0.7
    clockBeacon.scale.set(sc, sc, 1)
  }
  clockBeaconLight.intensity = comp * (8 + 44 * night) * (0.94 + 0.06 * Math.sin(state.elapsed * 5.1))
}

const INTRO_VIEW = {
  pos: new THREE.Vector3(20.6, 34.4, 51.5),
  look: new THREE.Vector3(4.2, 31.2, -3.5),
  sway: new THREE.Vector3(0.9, 0.22, 0.6),
}

function updateIntroCamera() {
  const t = state.elapsed
  const s1 = Math.sin(t * 0.06)
  const s2 = Math.sin(t * 0.043 + 1.2)
  camera.position.set(
    INTRO_VIEW.pos.x + s1 * INTRO_VIEW.sway.x,
    INTRO_VIEW.pos.y + Math.sin(t * 0.09) * INTRO_VIEW.sway.y,
    INTRO_VIEW.pos.z + s2 * INTRO_VIEW.sway.z,
  )
  camera.lookAt(
    INTRO_VIEW.look.x + s1 * 0.5,
    INTRO_VIEW.look.y + Math.sin(t * 0.07) * 0.15,
    INTRO_VIEW.look.z,
  )
}

function update(dt) {
  state.elapsed += dt
  advanceSky(dt)
  if (state.allLit && state.completion < 1) {
    state.completion = Math.min(1, state.completion + dt / 2.6)
  }

  if (state.phase === 'intro' || state.phase === 'loading') {
    updateIntroCamera()
  } else if (state.phase === 'playing') {
    player.update(dt)
  }

  const params = evaluateAtmosphere(state.hour, state.weather)
  const flashNow = env.applyAtmosphere(params, camera, dt, state.elapsed)
  if (flashNow > 0.32 && state.prevFlash <= 0.32 && state.elapsed - state.lastThunder > 3) {
    state.lastThunder = state.elapsed
    if (audio) audio.thunder()
  }
  state.prevFlash = flashNow

  const night = clamp((params.lanternGlow - 0.22) / 1.0, 0, 1)
  const ambient = clamp((params.hemiIntensity - 0.28) / 0.72, 0, 1)

  nature.update(state.elapsed, params)
  updateMaterials(params, night, ambient)
  updateBraziers(dt, night)
  updateLighthouse(night)
  updateClockBeacon(night)

  if (state.phase === 'playing') {
    updateProximity()
    updateLandmarks()
  } else if (state.nearBrazier) {
    updateProximity()
  }

  syncClockUI()
  updateCompass()
  if (audio) audio.update(state.weather, dt)
}

function render() {
  renderer.render(scene, camera)
}

let lastFrame = 0
function frame(now) {
  requestAnimationFrame(frame)
  const dt = Math.min(0.05, Math.max(0.001, (now - lastFrame) / 1000 || 0.016))
  lastFrame = now
  update(dt)
  render()
}

function onResize() {
  if (!renderer || !camera) return
  const w = window.innerWidth
  const h = window.innerHeight
  camera.aspect = w / h
  camera.updateProjectionMatrix()
  const maxDpr = player && player.isCoarse ? 1.5 : 2
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr))
  renderer.setSize(w, h)
}

// ---------------------------------------------------------------------------
// UI wiring
// ---------------------------------------------------------------------------
function buildChips() {
  els.timeChips.innerHTML = TIME_PRESETS.map(
    (p, i) =>
      `<button class="chip" type="button" data-time="${p.id}" aria-pressed="false" ` +
      `title="${p.label} · ${formatHour(p.hour)} (${i + 1})" aria-label="Set time to ${p.label}">` +
      `${icon(TIME_ICONS[p.id], 14, 1.8)}<span>${p.label}</span></button>`,
  ).join('')
  els.weatherChips.innerHTML = WEATHER_PRESETS.map(
    (p, i) =>
      `<button class="chip" type="button" data-weather="${p.id}" aria-pressed="false" ` +
      `title="${p.label} weather (${i + 5})" aria-label="Set weather to ${p.label}">` +
      `${icon(WEATHER_ICONS[p.id], 14, 1.8)}<span>${p.label}</span></button>`,
  ).join('')

  els.timeChips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-time]')
    if (!btn) return
    setTimePreset(TIME_PRESETS.find((p) => p.id === btn.dataset.time))
    if (isCompact()) toggleSkyPanel(false)
  })
  els.weatherChips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-weather]')
    if (!btn) return
    setWeatherPreset(WEATHER_PRESETS.find((p) => p.id === btn.dataset.weather))
    if (isCompact()) toggleSkyPanel(false)
  })
}

function bindUI() {
  buildChips()

  els.btnStart.innerHTML = 'Start'
  els.btnStart.addEventListener('click', startGame)

  els.btnSky.innerHTML = icon('sky', 19, 1.75)
  els.btnSky.addEventListener('click', () => {
    toggleSkyPanel()
    blurActive()
  })
  els.btnSkyClose.innerHTML = icon('close', 16, 1.9)
  els.btnSkyClose.addEventListener('click', () => {
    toggleSkyPanel(false)
    blurActive()
  })
  els.btnHelp.innerHTML = icon('help', 19, 1.75)
  els.btnHelp.addEventListener('click', () => {
    if (state.phase === 'playing' || state.phase === 'paused') openGuide(state.phase)
  })

  els.btnSound.addEventListener('click', () => {
    toggleSound()
    blurActive()
  })
  els.btnCycle.addEventListener('click', () => {
    setAutoCycle(!state.autoCycle)
    blurActive()
  })

  els.journalChev.innerHTML = icon('chevron', 16, 1.9)
  els.journalToggle.addEventListener('click', () => {
    setJournalCollapsed(!els.journal.classList.contains('is-collapsed'))
  })

  els.btnResume.addEventListener('click', resumeGame)
  els.btnGuidePause.addEventListener('click', () => {
    if (state.phase === 'paused') openGuide('paused')
  })
  for (const btn of els.guideCloses) {
    btn.addEventListener('click', () => {
      const primary = btn.classList.contains('btn--primary')
      closeGuide(primary)
    })
  }

  els.prompt.addEventListener('click', () => {
    interact()
    blurActive()
  })
  els.prompt.tabIndex = -1

  // Sound button
  setSound(state.soundOn)

  // Collapse the journal on small screens so the view stays clear.
  if (isCompact()) setJournalCollapsed(true)

  // Keyboard shortcuts beyond player movement.
  window.addEventListener('keydown', (e) => {
    if (e.repeat) return
    const tag = e.target && e.target.tagName
    if (tag === 'INPUT' || tag === 'TEXTAREA') return
    if (e.code === 'KeyM') {
      toggleSound()
      return
    }
    if (state.phase === 'intro') return
    if (e.code === 'Escape') {
      if (state.phase === 'playing') {
        e.preventDefault()
        pauseGame()
      } else if (state.phase === 'paused') {
        if (performance.now() > state.pauseGuard) resumeGame()
      } else if (state.phase === 'guide') {
        e.preventDefault()
        closeGuide()
      }
      return
    }
    if (e.code === 'KeyH') {
      e.preventDefault()
      toggleGuide()
      return
    }
    if (state.phase === 'paused') {
      if (e.code === 'Enter' || e.code === 'NumpadEnter') {
        e.preventDefault()
        resumeGame()
      }
      return
    }
    if (state.phase !== 'playing') return
    if (e.code === 'KeyE') {
      interact()
    } else if (e.code === 'KeyT') {
      setAutoCycle(!state.autoCycle)
    } else if (/^Digit[1-9]$/.test(e.code)) {
      const n = Number(e.code.slice(5))
      if (n <= TIME_PRESETS.length) setTimePreset(TIME_PRESETS[n - 1])
      else if (n - TIME_PRESETS.length - 1 < WEATHER_PRESETS.length) {
        setWeatherPreset(WEATHER_PRESETS[n - TIME_PRESETS.length - 1])
      }
    }
  })

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && state.phase === 'playing') pauseGame()
  })
}

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------
async function boot() {
  document.body.classList.add('is-intro')
  if (window.matchMedia('(pointer: coarse)').matches) document.body.classList.add('is-touch')
  const syncCompact = () => document.body.classList.toggle('is-compact', compactQuery.matches)
  syncCompact()
  if (typeof compactQuery.addEventListener === 'function') compactQuery.addEventListener('change', syncCompact)
  try {
    setLoading('Charting the headland…', 6)
    await tick()

    try {
      renderer = new THREE.WebGLRenderer({
        canvas: els.canvas,
        antialias: true,
        powerPreference: 'high-performance',
        alpha: false,
        stencil: false,
      })
    } catch (err) {
      console.error(err)
      fatal('WebGL could not be started in this browser. Try enabling hardware acceleration or a recent version of Chrome, Edge, Firefox or Safari.')
      return
    }
    renderer.setClearColor(0x08111f, 1)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.1

    scene = new THREE.Scene()
    camera = new THREE.PerspectiveCamera(INTRO_FOV, window.innerWidth / window.innerHeight, 0.12, 5000)
    camera.rotation.order = 'YXZ'

    setLoading('Raising the cliffs and the endless sea…', 20)
    await tick()
    createTerrain(scene)
    createPaths(scene)
    env = createEnvironment(scene, renderer)

    setLoading('Quarrying stone for the old fortress…', 42)
    await tick()
    mats = createMaterials(renderer)
    colliders = { boxes: [], circles: [] }
    fortress = createFortress(scene, mats, colliders)

    setLoading('Raising the keep, the hall and the Grand Watch…', 58)
    await tick()
    lighthouse = createLighthouse(scene, mats, colliders)

    setLoading('Seeding the meadow and waking the gulls…', 72)
    await tick()
    nature = createNature(scene, mats, colliders)

    setLoading('Setting lanterns, benches and wardfires…', 84)
    await tick()
    props = createProps(scene, mats, colliders)
    braziers = createBraziers(scene, mats, colliders)

    setLoading('Waking the wind and the tide…', 92)
    await tick()
    audio = new AmbientAudio()
    audio.setEnabled(state.soundOn)
    player = new Player(camera, els.canvas, colliders, {
      onStep: (intensity) => {
        if (audio) audio.footstep(intensity)
      },
      onBlocked,
      onLockChange,
      onLockError,
    })
    buildWorldExtras()
    buildCompass()
    bindUI()

    onResize()
    window.addEventListener('resize', onResize)

    // Warm up every shader and texture behind the loading veil so the title
    // screen fades in on a fully drawn vista.
    state.phase = 'loading'
    update(0.016)
    render()
    setLoading('The lamp is lit.', 100)
    await tick()

    state.phase = 'intro'
    els.btnStart.disabled = false
    els.btnStart.removeAttribute('aria-disabled')
    els.introMeta.textContent = '17:18 · Clear skies over the headland'
    setLoading('Ready', 100)
    els.intro.classList.remove('is-hidden')
    els.loading.classList.add('is-hidden')

    // Expose a small handle for debugging and automated verification.
    window.__tidewatch = {
      state, player, camera, scene, renderer, env, fortress, lighthouse, nature, props, braziers,
      setTimePreset, setWeatherPreset, setAutoCycle, kindleBrazier, discoverLandmark, startGame, interact,
      pauseGame, resumeGame, openGuide, closeGuide, setSound,
    }

    lastFrame = performance.now()
    requestAnimationFrame(frame)
  } catch (err) {
    console.error(err)
    fatal(`The mist is too thick: ${err && err.message ? err.message : 'unknown error'}`)
  }
}

boot()
