import * as THREE from 'three'
import { groundHeight } from '../world/terrain.js'
import { clamp } from '../lib/noise.js'

const EYE = 1.72
const RADIUS = 0.42
const WALK_SPEED = 4.15
const SPRINT_SPEED = 6.3
const JUMP_SPEED = 5.35
const GRAVITY = 16.5
const BOUNDS = { minX: -78, maxX: 79, minZ: -45, maxZ: 62 }

/**
 * First-person walker. Supports pointer-lock mouse look (with a drag-to-look
 * fallback where pointer lock is unavailable), WASD/arrows, sprint, jump,
 * terrain following, collision sliding and dual-thumb touch controls.
 */
export class Player {
  constructor(camera, canvas, colliders, callbacks = {}) {
    this.camera = camera
    this.canvas = canvas
    this.colliders = colliders
    this.callbacks = callbacks

    this.x = 11.8
    this.z = 40.6
    this.feetY = groundHeight(this.x, this.z)
    this.yaw = -0.07
    this.pitch = 0.015
    this.velX = 0
    this.velZ = 0
    this.vy = 0
    this.grounded = true

    this.active = false
    this.locked = false
    this.everLocked = false
    this.dragging = false
    this.dragPointer = null
    this.lastX = 0
    this.lastY = 0

    this.keys = Object.create(null)
    this.touch = { forward: 0, strafe: 0, lookId: null, lastX: 0, lastY: 0 }
    this.stickId = null
    this.jumpPressed = false

    this.bobPhase = 0
    this.bobAmp = 0
    this.bobTarget = 0
    this.landKick = 0
    this.stepIndex = 0
    this.speed = 0
    this.sprinting = false

    this.sensitivity = 0.00215
    this.baseFov = 68
    this.wantFov = 68
    this.reducedMotion = false
    try {
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      this.isCoarse = window.matchMedia('(pointer: coarse)').matches
    } catch {
      this.isCoarse = false
    }
    this.blockCooldown = 0
    this.blockReason = ''
    this._bind()
  }

  // ------------------------------------------------------------------ events
  _bind() {
    window.addEventListener('keydown', (e) => {
      const tag = e.target && e.target.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      this.keys[e.code] = true
      if (this.active && (e.code === 'Space' || e.code.startsWith('Arrow'))) e.preventDefault()
      if (e.code === 'Space' && !e.repeat) this.jumpPressed = true
    })
    window.addEventListener('keyup', (e) => {
      this.keys[e.code] = false
    })
    window.addEventListener('blur', () => {
      this.keys = Object.create(null)
      this.dragging = false
      this.dragPointer = null
      this.touch.forward = 0
      this.touch.strafe = 0
      this.stickId = null
      this.resetStickVisual()
    })

    document.addEventListener('pointerlockchange', () => {
      const isLocked = document.pointerLockElement === this.canvas
      const was = this.locked
      this.locked = isLocked
      if (isLocked) {
        this.everLocked = true
        this.dragging = false
        this.dragPointer = null
      }
      if (was !== isLocked) this.callbacks.onLockChange?.(isLocked)
    })
    document.addEventListener('pointerlockerror', () => {
      this.callbacks.onLockError?.()
    })

    // Mouse look: pointer lock when available, click-drag fallback otherwise.
    window.addEventListener('mousemove', (e) => {
      if (!this.active) return
      if (this.locked) {
        this._look(e.movementX || 0, e.movementY || 0, this.sensitivity)
      } else if (this.dragging) {
        const dx = e.movementX || e.clientX - this.lastX
        const dy = e.movementY || e.clientY - this.lastY
        this.lastX = e.clientX
        this.lastY = e.clientY
        this._look(dx, dy, this.sensitivity * 1.55)
      }
    })
    this.canvas.addEventListener('mousedown', (e) => {
      if (!this.active || this.locked || e.button !== 0) return
      this.dragging = true
      this.lastX = e.clientX
      this.lastY = e.clientY
      this.canvas.classList.add('is-dragging')
    })
    window.addEventListener('mouseup', () => {
      if (!this.dragging) return
      this.dragging = false
      this.canvas.classList.remove('is-dragging')
    })

    this._bindTouch()
  }

  _bindTouch() {
    const base = document.getElementById('joystick')
    const knob = document.getElementById('joystick-knob')
    if (base && knob) {
      const updateStick = (e) => {
        const rect = base.getBoundingClientRect()
        const cx = rect.left + rect.width / 2
        const cy = rect.top + rect.height / 2
        let dx = e.clientX - cx
        let dy = e.clientY - cy
        const max = rect.width * 0.33
        const len = Math.hypot(dx, dy)
        if (len > max) {
          dx = (dx / len) * max
          dy = (dy / len) * max
        }
        knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`
        this.touch.strafe = dx / max
        this.touch.forward = -dy / max
      }
      base.addEventListener('pointerdown', (e) => {
        if (!this.active) return
        e.preventDefault()
        this.stickId = e.pointerId
        try { base.setPointerCapture(e.pointerId) } catch { /* ignore */ }
        updateStick(e)
      })
      base.addEventListener('pointermove', (e) => {
        if (e.pointerId !== this.stickId) return
        updateStick(e)
      })
      const end = (e) => {
        if (e.pointerId !== this.stickId) return
        this.stickId = null
        this.touch.forward = 0
        this.touch.strafe = 0
        knob.style.transform = 'translate(-50%, -50%)'
      }
      base.addEventListener('pointerup', end)
      base.addEventListener('pointercancel', end)
      base.addEventListener('lostpointercapture', end)
    }

    const jump = document.getElementById('btn-jump')
    if (jump) {
      jump.addEventListener('pointerdown', (e) => {
        e.preventDefault()
        if (this.active) this.jumpPressed = true
      })
    }

    // Drag anywhere on the canvas (except the HUD) to look on touch screens.
    this.canvas.addEventListener('pointerdown', (e) => {
      if (!this.active || e.pointerType !== 'touch') return
      if (this.touch.lookId !== null) return
      this.touch.lookId = e.pointerId
      this.touch.lastX = e.clientX
      this.touch.lastY = e.clientY
      try { this.canvas.setPointerCapture(e.pointerId) } catch { /* ignore */ }
    })
    window.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.touch.lookId || !this.active) return
      const dx = e.clientX - this.touch.lastX
      const dy = e.clientY - this.touch.lastY
      this.touch.lastX = e.clientX
      this.touch.lastY = e.clientY
      this._look(dx, dy, 0.0042)
    })
    const endLook = (e) => {
      if (e.pointerId === this.touch.lookId) this.touch.lookId = null
    }
    window.addEventListener('pointerup', endLook)
    window.addEventListener('pointercancel', endLook)
  }

  resetStickVisual() {
    const knob = document.getElementById('joystick-knob')
    if (knob) knob.style.transform = 'translate(-50%, -50%)'
  }

  requestLock() {
    if (this.isCoarse || !this.canvas.requestPointerLock) return false
    try {
      const res = this.canvas.requestPointerLock()
      if (res && typeof res.catch === 'function') res.catch(() => { this.callbacks.onLockError?.() })
      return true
    } catch {
      this.callbacks.onLockError?.()
      return false
    }
  }

  releaseLock() {
    if (document.pointerLockElement === this.canvas) {
      try { document.exitPointerLock() } catch { /* ignore */ }
    }
  }

  // ------------------------------------------------------------------ state
  enterAt(x, z, yaw = 0, pitch = 0) {
    this.x = x
    this.z = z
    this.yaw = yaw
    this.pitch = pitch
    this.feetY = groundHeight(x, z)
    this.velX = 0
    this.velZ = 0
    this.vy = 0
    this.grounded = true
    this.bobPhase = 0
    this.bobAmp = 0
    this.bobTarget = 0
    this.landKick = 0
    this.stepIndex = 0
    this.jumpPressed = false
    this.keys = Object.create(null)
    this.touch.forward = 0
    this.touch.strafe = 0
    this.dragging = false
    this.active = true
    this.wantFov = this.baseFov
    this.camera.fov = this.baseFov
    this.camera.updateProjectionMatrix()
    this.applyCamera()
  }

  setActive(active) {
    this.active = active
    if (!active) {
      this.keys = Object.create(null)
      this.touch.forward = 0
      this.touch.strafe = 0
      this.stickId = null
      this.dragging = false
      this.resetStickVisual()
      this.canvas.classList.remove('is-dragging')
    }
  }

  _look(dx, dy, sens) {
    // Clamp per-event jumps (e.g. browser pointer-lock spikers).
    dx = clamp(dx, -180, 180)
    dy = clamp(dy, -180, 180)
    this.yaw -= dx * sens
    this.pitch -= dy * sens
    this.pitch = clamp(this.pitch, -1.32, 1.34)
    if (this.yaw > Math.PI) this.yaw -= Math.PI * 2
    if (this.yaw < -Math.PI) this.yaw += Math.PI * 2
  }

  get headingDeg() {
    // 0 = north (-Z), 90 = east (+X).
    let deg = (-this.yaw * 180) / Math.PI
    deg %= 360
    if (deg < 0) deg += 360
    return deg
  }

  // ------------------------------------------------------------------ movement
  _canStand(x, z) {
    if (x < BOUNDS.minX || x > BOUNDS.maxX || z < BOUNDS.minZ || z > BOUNDS.maxZ) {
      this.blockReason = 'bounds'
      return false
    }
    const h = groundHeight(x, z)
    if (h < 1.1) {
      this.blockReason = 'sea'
      return false
    }
    if (this.grounded) {
      if (h - this.feetY > 1.15) {
        this.blockReason = 'steep'
        return false
      }
      if (h - this.feetY < -2.5) {
        this.blockReason = 'cliff'
        return false
      }
    }
    return true
  }

  _resolve(nx, nz) {
    const r = RADIUS
    const boxes = this.colliders.boxes
    const circles = this.colliders.circles
    for (let iter = 0; iter < 3; iter++) {
      let hit = false
      for (let i = 0; i < boxes.length; i++) {
        const b = boxes[i]
        const cx = clamp(nx, b.minX, b.maxX)
        const cz = clamp(nz, b.minZ, b.maxZ)
        const dx = nx - cx
        const dz = nz - cz
        const d2 = dx * dx + dz * dz
        if (d2 >= r * r) continue
        hit = true
        if (d2 > 1e-9) {
          const d = Math.sqrt(d2)
          const push = (r - d) / d
          nx += dx * push
          nz += dz * push
        } else {
          const dl = nx - b.minX
          const dr = b.maxX - nx
          const dt = nz - b.minZ
          const db = b.maxZ - nz
          const m = Math.min(dl, dr, dt, db)
          if (m === dl) nx = b.minX - r
          else if (m === dr) nx = b.maxX + r
          else if (m === dt) nz = b.minZ - r
          else nz = b.maxZ + r
        }
      }
      for (let i = 0; i < circles.length; i++) {
        const c = circles[i]
        const dx = nx - c.x
        const dz = nz - c.z
        const rr = r + c.r
        const d2 = dx * dx + dz * dz
        if (d2 >= rr * rr) continue
        hit = true
        if (d2 > 1e-9) {
          const d = Math.sqrt(d2)
          const push = (rr - d) / d
          nx += dx * push
          nz += dz * push
        } else {
          nx += rr
        }
      }
      if (!hit) break
    }
    return { x: nx, z: nz }
  }

  _tryMove(dx, dz) {
    if (dx === 0 && dz === 0) return
    const nx = this.x + dx
    const nz = this.z + dz
    if (!this._canStand(nx, nz)) {
      if (dx !== 0) this.velX *= 0.15
      if (dz !== 0) this.velZ *= 0.15
      this._reportBlocked()
      return
    }
    const solved = this._resolve(nx, nz)
    if (!this._canStand(solved.x, solved.z)) {
      if (dx !== 0) this.velX *= 0.15
      if (dz !== 0) this.velZ *= 0.15
      return
    }
    this.x = solved.x
    this.z = solved.z
  }

  _reportBlocked() {
    if (this.blockCooldown > 0) {
      this.blockReason = ''
      return
    }
    this.blockCooldown = 4.5
    this.callbacks.onBlocked?.(this.blockReason || 'edge')
    this.blockReason = ''
  }

  // ------------------------------------------------------------------ update
  update(dt) {
    if (!this.active) return
    dt = Math.min(dt, 0.05)
    this.blockCooldown = Math.max(0, this.blockCooldown - dt)

    const k = this.keys
    let fwd = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0) + this.touch.forward
    let strafe = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0) + this.touch.strafe
    const mag = Math.hypot(fwd, strafe)
    if (mag > 1) {
      fwd /= mag
      strafe /= mag
    }
    const wantSprint = !!(k.ShiftLeft || k.ShiftRight)
    const targetSpeed = wantSprint && fwd > 0.15 ? SPRINT_SPEED : WALK_SPEED
    const sinY = Math.sin(this.yaw)
    const cosY = Math.cos(this.yaw)
    // Facing (-sinY, -cosY), right (cosY, -sinY).
    const wishX = (-sinY * fwd + cosY * strafe) * targetSpeed
    const wishZ = (-cosY * fwd - sinY * strafe) * targetSpeed
    const accel = this.grounded ? 12.5 : 4.6
    const a = 1 - Math.exp(-accel * dt)
    this.velX += (wishX - this.velX) * a
    this.velZ += (wishZ - this.velZ) * a
    if (Math.hypot(this.velX, this.velZ) < 0.015) {
      this.velX = 0
      this.velZ = 0
    }

    if (this.jumpPressed) {
      if (this.grounded) {
        this.vy = JUMP_SPEED
        this.grounded = false
        this.bobTarget = 0
      }
      this.jumpPressed = false
    }

    // Sub-step horizontal motion for stable collisions at low frame rates.
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(this.velX), Math.abs(this.velZ)) * dt / 0.3))
    const sdt = dt / steps
    for (let s = 0; s < steps; s++) {
      this._tryMove(this.velX * sdt, 0)
      this._tryMove(0, this.velZ * sdt)
    }

    const gy = groundHeight(this.x, this.z)
    if (this.grounded) {
      const diff = gy - this.feetY
      this.feetY += diff * Math.min(1, dt * 20)
      if (Math.abs(gy - this.feetY) < 0.003) this.feetY = gy
    } else {
      this.vy -= GRAVITY * dt
      this.feetY += this.vy * dt
      if (this.feetY <= gy) {
        const impact = -this.vy
        this.feetY = gy
        this.vy = 0
        this.grounded = true
        this.landKick = Math.min(0.13, impact * 0.013)
      }
    }

    this.speed = Math.hypot(this.velX, this.velZ)
    this.sprinting = wantSprint && this.speed > 4.6
    const speedFrac = clamp(this.speed / SPRINT_SPEED, 0, 1)
    const moving = this.grounded && speedFrac > 0.04
    this.bobTarget = moving ? Math.min(1, speedFrac * 1.6) : 0
    this.bobAmp += (this.bobTarget - this.bobAmp) * Math.min(1, dt * 7.5)

    if (moving && this.speed > 0.3) {
      this.bobPhase += dt * (this.speed * 2.08)
      const idx = Math.floor(this.bobPhase / Math.PI)
      if (idx !== this.stepIndex) {
        this.stepIndex = idx
        this.callbacks.onStep?.(0.5 + speedFrac * 0.5)
      }
    }
    this.landKick *= Math.exp(-dt * 10)

    // Subtle field-of-view widening while sprinting.
    const targetFov = this.baseFov + (this.sprinting && !this.reducedMotion ? 4.2 : 0)
    if (Math.abs(targetFov - this.wantFov) > 0.01) {
      this.wantFov += (targetFov - this.wantFov) * Math.min(1, dt * 5)
      this.camera.fov = this.wantFov
      this.camera.updateProjectionMatrix()
    }

    this.applyCamera()
  }

  applyCamera() {
    const calm = this.reducedMotion ? 0 : 1
    const amp = this.bobAmp * calm
    const bobY = Math.sin(this.bobPhase * 2) * 0.028 * amp - this.landKick
    const bobX = Math.cos(this.bobPhase) * 0.024 * amp
    const rightX = Math.cos(this.yaw)
    const rightZ = -Math.sin(this.yaw)
    this.camera.position.set(
      this.x + rightX * bobX,
      this.feetY + EYE + bobY,
      this.z + rightZ * bobX,
    )
    this.camera.rotation.set(
      this.pitch,
      this.yaw,
      Math.sin(this.bobPhase) * 0.0042 * amp,
      'YXZ',
    )
  }
}
