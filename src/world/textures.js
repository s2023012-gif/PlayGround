import * as THREE from 'three'
import { mulberry32 } from '../lib/noise.js'

let maxAnisotropy = 4
export function setTextureAnisotropy(v) {
  maxAnisotropy = Math.min(8, v || 4)
}

function canvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

function finish(c, { srgb = true, repeat = true, aniso = true } = {}) {
  const t = new THREE.CanvasTexture(c)
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping
  if (aniso) t.anisotropy = maxAnisotropy
  t.needsUpdate = true
  return t
}

function rgb(r, g, b, a = 1) {
  return `rgba(${r | 0},${g | 0},${b | 0},${a})`
}

function jitterColor(rand, [r, g, b], amount) {
  const j = (rand() - 0.5) * amount
  return [r + j, g + j * 0.95, b + j * 0.85]
}

function speckle(ctx, w, h, rand, count, alpha = 0.08) {
  for (let i = 0; i < count; i++) {
    const x = rand() * w
    const y = rand() * h
    const s = 0.5 + rand() * 2.2
    const light = rand() > 0.5
    ctx.fillStyle = light ? `rgba(255,250,235,${alpha * rand()})` : `rgba(10,14,10,${alpha * 1.5 * rand()})`
    ctx.fillRect(x, y, s, s)
  }
}

/** Small seamless-ish noise tile multiplied over terrain vertex colours. */
export function makeGroundDetailTexture() {
  const s = 512
  const c = canvas(s, s)
  const g = c.getContext('2d')
  const rand = mulberry32(8123)
  g.fillStyle = '#deded6'
  g.fillRect(0, 0, s, s)
  // Soft blotches that fade toward their own edges so tiling stays unobtrusive.
  for (let i = 0; i < 120; i++) {
    const x = rand() * s
    const y = rand() * s
    const r = 10 + rand() * 55
    const light = rand() > 0.45
    const grad = g.createRadialGradient(x, y, 0, x, y, r)
    grad.addColorStop(0, light ? 'rgba(245,245,230,0.16)' : 'rgba(40,45,35,0.15)')
    grad.addColorStop(1, 'rgba(180,180,170,0)')
    g.fillStyle = grad
    for (const ox of [-s, 0, s]) for (const oy of [-s, 0, s]) {
      g.save()
      g.translate(ox, oy)
      g.fillRect(x - r, y - r, r * 2, r * 2)
      g.restore()
    }
  }
  speckle(g, s, s, rand, 9000, 0.09)
  return finish(c, { srgb: true, repeat: true })
}

/** Ashlar masonry, with paired bump canvas. */
export function makeStoneTextures(seed = 11, palette = null) {
  const s = 512
  const colors = palette || [
    [134, 128, 114],
    [150, 142, 126],
    [118, 114, 103],
    [142, 133, 117],
    [126, 121, 111],
  ]
  const c = canvas(s, s)
  const b = canvas(s, s)
  const ctx = c.getContext('2d')
  const bctx = b.getContext('2d')
  const rand = mulberry32(seed)
  ctx.fillStyle = '#3b3a35'
  ctx.fillRect(0, 0, s, s)
  bctx.fillStyle = '#1c1c1c'
  bctx.fillRect(0, 0, s, s)
  const rows = 8
  const rowH = s / rows
  for (let row = 0; row < rows; row++) {
    const y = row * rowH
    // Build a tiling sequence of block lengths.
    const xs = [0]
    let total = 0
    while (total < s - 70) {
      const len = 58 + rand() * 80
      if (total + len > s - 42) break
      total += len
      xs.push(total)
    }
    xs.push(s)
    const offset = row % 2 === 0 ? 0 : -(30 + rand() * 30)
    for (let k = 0; k < xs.length - 1; k++) {
      const x0 = xs[k] + offset
      const x1 = xs[k + 1] + offset
      const col = jitterColor(rand, colors[(row * 5 + k + Math.floor(rand() * 3)) % colors.length], 16)
      const bval = 118 + rand() * 46
      for (const ox of [0, s, -s]) {
        const rx = x0 + ox + 2.5
        const rw = x1 - x0 - 5
        const ry = y + 2.5
        const rh = rowH - 5
        if (rx + rw < 0 || rx > s) continue
        // Slightly rounded corners give a hand-dressed stone feel.
        const rad = 4 + rand() * 3
        roundRect(ctx, rx, ry, rw, rh, rad)
        ctx.fillStyle = rgb(col[0], col[1], col[2])
        ctx.fill()
        // Top-left highlight / bottom-right shade.
        const grad = ctx.createLinearGradient(rx, ry, rx + rw * 0.4, ry + rh)
        grad.addColorStop(0, 'rgba(255,250,235,0.16)')
        grad.addColorStop(0.45, 'rgba(255,255,255,0)')
        grad.addColorStop(1, 'rgba(0,0,0,0.22)')
        ctx.fillStyle = grad
        ctx.fill()
        roundRect(bctx, rx, ry, rw, rh, rad)
        bctx.fillStyle = rgb(bval, bval, bval)
        bctx.fill()
        const bgrad = bctx.createLinearGradient(rx, ry, rx, ry + rh)
        bgrad.addColorStop(0, 'rgba(255,255,255,0.28)')
        bgrad.addColorStop(0.25, 'rgba(255,255,255,0)')
        bgrad.addColorStop(1, 'rgba(0,0,0,0.34)')
        bctx.fillStyle = bgrad
        bctx.fill()
      }
    }
  }
  // Pitting, weathering streaks and a little lichen.
  speckle(ctx, s, s, rand, 6500, 0.11)
  for (let i = 0; i < 26; i++) {
    const x = rand() * s
    const y = rand() * s
    const h = 18 + rand() * 60
    const g = ctx.createLinearGradient(x, y, x + 3, y + h)
    g.addColorStop(0, 'rgba(30,34,28,0.0)')
    g.addColorStop(0.3, `rgba(30,36,28,${0.05 + rand() * 0.08})`)
    g.addColorStop(1, 'rgba(30,36,28,0)')
    ctx.fillStyle = g
    ctx.fillRect(x, y, 2 + rand() * 4, h)
    for (const oy of [-s, s]) ctx.fillRect(x, y + oy, 2 + rand() * 4, h)
  }
  for (let i = 0; i < 26; i++) {
    const x = rand() * s
    const y = rand() * s
    const r = 4 + rand() * 15
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r)
    grad.addColorStop(0, `rgba(86,96,60,${0.1 + rand() * 0.1})`)
    grad.addColorStop(1, 'rgba(86,96,60,0)')
    ctx.fillStyle = grad
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  speckle(bctx, s, s, rand, 3000, 0.14)
  return {
    map: finish(c),
    bump: finish(b, { srgb: false }),
  }
}

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + rr, y)
  ctx.lineTo(x + w - rr, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr)
  ctx.lineTo(x + w, y + h - rr)
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h)
  ctx.lineTo(x + rr, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr)
  ctx.lineTo(x, y + rr)
  ctx.quadraticCurveTo(x, y, x + rr, y)
  ctx.closePath()
}

/** Overlapping slate roof tiles. */
export function makeRoofTextures(seed = 31) {
  const s = 512
  const c = canvas(s, s)
  const b = canvas(s, s)
  const ctx = c.getContext('2d')
  const bctx = b.getContext('2d')
  const rand = mulberry32(seed)
  const cols = 8
  const rows = 9
  const cw = s / cols
  const rh = s / rows
  ctx.fillStyle = '#23282c'
  ctx.fillRect(0, 0, s, s)
  bctx.fillStyle = '#202020'
  bctx.fillRect(0, 0, s, s)
  const base = [
    [76, 86, 96],
    [65, 75, 86],
    [88, 96, 102],
    [70, 80, 86],
    [98, 101, 99],
    [58, 68, 80],
  ]
  for (let r = 0; r < rows; r++) {
    const y = r * rh
    const off = (r % 2) * (cw * 0.5)
    for (let k = -1; k <= cols; k++) {
      const x = k * cw + off
      for (const ox of [0, s, -s]) {
        const rx = ((x + ox) % (s + cw)) + 0
        const col = jitterColor(rand, base[Math.floor(rand() * base.length)], 14)
        const px = x + ox
        if (px > s + 2 || px + cw < -2) continue
        // Slightly flared shingle silhouette.
        ctx.beginPath()
        ctx.moveTo(px + 1.2, y - 0.5)
        ctx.lineTo(px + cw - 1.2, y - 0.5)
        ctx.lineTo(px + cw - 0.3, y + rh - 4.5)
        ctx.quadraticCurveTo(px + cw * 0.5, y + rh + 0.5, px + 0.3, y + rh - 4.5)
        ctx.closePath()
        const g = ctx.createLinearGradient(px, y, px, y + rh)
        g.addColorStop(0, rgb(col[0] * 0.72, col[1] * 0.72, col[2] * 0.74))
        g.addColorStop(0.25, rgb(col[0], col[1], col[2]))
        g.addColorStop(0.88, rgb(col[0] * 0.86, col[1] * 0.88, col[2] * 0.9))
        g.addColorStop(1, 'rgba(18,22,25,0.95)')
        ctx.fillStyle = g
        ctx.fill()
        ctx.strokeStyle = 'rgba(15,18,22,0.45)'
        ctx.lineWidth = 1.2
        ctx.stroke()
        // A few lighter lichen-flecked tiles.
        if (rand() > 0.84) {
          ctx.fillStyle = `rgba(132,138,112,${0.1 + rand() * 0.12})`
          ctx.beginPath()
          ctx.ellipse(px + cw * (0.3 + rand() * 0.4), y + rh * (0.3 + rand() * 0.4), cw * 0.2, rh * 0.16, 0, 0, 6.3)
          ctx.fill()
        }
        const bv = 90 + rand() * 90
        const bg = bctx.createLinearGradient(px, y, px, y + rh)
        bg.addColorStop(0, rgb(bv * 0.6, bv * 0.6, bv * 0.6))
        bg.addColorStop(0.3, rgb(bv, bv, bv))
        bg.addColorStop(1, rgb(bv * 0.4, bv * 0.4, bv * 0.4))
        bctx.fillStyle = bg
        bctx.fillRect(px + 1, y, cw - 2, rh - 2)
      }
    }
  }
  speckle(ctx, s, s, rand, 2500, 0.09)
  return { map: finish(c), bump: finish(b, { srgb: false }) }
}

/** Large irregular flagstones for the castle courtyard. */
export function makeCobbleTextures(seed = 77) {
  const s = 512
  const c = canvas(s, s)
  const b = canvas(s, s)
  const ctx = c.getContext('2d')
  const bctx = b.getContext('2d')
  const rand = mulberry32(seed)
  ctx.fillStyle = '#34322c'
  ctx.fillRect(0, 0, s, s)
  bctx.fillStyle = '#1a1a1a'
  bctx.fillRect(0, 0, s, s)
  const palette = [
    [122, 117, 104],
    [139, 130, 113],
    [108, 104, 95],
    [131, 123, 109],
    [100, 102, 96],
    [144, 136, 120],
  ]
  const rows = 6
  const rh = s / rows
  for (let r = 0; r < rows; r++) {
    const y = r * rh
    let x = r % 2 === 0 ? -18 : -54
    while (x < s) {
      const w = 52 + rand() * 62
      const col = jitterColor(rand, palette[Math.floor(rand() * palette.length)], 15)
      for (const ox of [0, s, -s]) {
        const px = x + ox + 2.5
        const py = y + 2.5
        const pw = w - 5
        const ph = rh - 5
        roundRect(ctx, px, py, pw, ph, 4 + rand() * 4)
        const g = ctx.createLinearGradient(px, py, px + pw, py + ph)
        g.addColorStop(0, rgb(col[0] + 12, col[1] + 11, col[2] + 9))
        g.addColorStop(0.5, rgb(col[0], col[1], col[2]))
        g.addColorStop(1, rgb(col[0] * 0.82, col[1] * 0.82, col[2] * 0.82))
        ctx.fillStyle = g
        ctx.fill()
        ctx.strokeStyle = 'rgba(24,22,18,0.5)'
        ctx.lineWidth = 1.1
        ctx.stroke()
        if (rand() > 0.78) {
          ctx.strokeStyle = 'rgba(30,28,24,0.35)'
          ctx.lineWidth = 1
          ctx.beginPath()
          const sx = px + rand() * pw * 0.6 + pw * 0.2
          ctx.moveTo(sx, py + rand() * 8)
          ctx.lineTo(sx + (rand() - 0.5) * 20, py + ph * 0.5)
          ctx.lineTo(sx + (rand() - 0.5) * 26, py + ph - rand() * 8)
          ctx.stroke()
        }
        roundRect(bctx, px, py, pw, ph, 5)
        const bv = 110 + rand() * 65
        bctx.fillStyle = rgb(bv, bv, bv)
        bctx.fill()
      }
      x += w
    }
  }
  // Moss and dirt creeping through joints.
  for (let i = 0; i < 70; i++) {
    const x = rand() * s
    const y = rand() * s
    const r = 5 + rand() * 22
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, `rgba(66,82,42,${0.1 + rand() * 0.14})`)
    g.addColorStop(1, 'rgba(66,82,42,0)')
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  speckle(ctx, s, s, rand, 4200, 0.1)
  return { map: finish(c), bump: finish(b, { srgb: false }) }
}

/** Whitewashed lime render for the lighthouse. */
export function makePlasterTextures(seed = 52) {
  const w = 256
  const h = 512
  const c = canvas(w, h)
  const b = canvas(w, h)
  const ctx = c.getContext('2d')
  const bctx = b.getContext('2d')
  const rand = mulberry32(seed)
  ctx.fillStyle = '#d7d2c2'
  ctx.fillRect(0, 0, w, h)
  bctx.fillStyle = '#b0b0b0'
  bctx.fillRect(0, 0, w, h)
  for (let i = 0; i < 80; i++) {
    const x = rand() * w
    const y = rand() * h
    const r = 10 + rand() * 45
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    const dark = rand() > 0.52
    g.addColorStop(0, dark ? `rgba(112,108,94,${0.08 + rand() * 0.1})` : `rgba(246,242,228,${0.08 + rand() * 0.1})`)
    g.addColorStop(1, 'rgba(210,205,190,0)')
    ctx.fillStyle = g
    for (const ox of [-w, 0, w]) for (const oy of [-h, 0, h]) {
      ctx.save()
      ctx.translate(ox, oy)
      ctx.fillRect(x - r, y - r, r * 2, r * 2)
      ctx.restore()
    }
  }
  // Vertical weathering and hairline cracks.
  for (let i = 0; i < 26; i++) {
    const x = rand() * w
    const y = rand() * h
    const len = 20 + rand() * 90
    const g = ctx.createLinearGradient(x, y, x, y + len)
    g.addColorStop(0, 'rgba(72,70,60,0)')
    g.addColorStop(0.3, `rgba(72,70,60,${0.08 + rand() * 0.1})`)
    g.addColorStop(1, 'rgba(72,70,60,0)')
    ctx.fillStyle = g
    ctx.fillRect(x, y, 1.5 + rand() * 3, len)
  }
  for (let i = 0; i < 14; i++) {
    let x = rand() * w
    let y = rand() * h
    ctx.strokeStyle = `rgba(62,60,52,${0.16 + rand() * 0.15})`
    ctx.lineWidth = 0.8 + rand() * 0.8
    ctx.beginPath()
    ctx.moveTo(x, y)
    for (let k = 0; k < 5; k++) {
      x += (rand() - 0.5) * 18
      y += 6 + rand() * 16
      ctx.lineTo(x, y)
    }
    ctx.stroke()
  }
  speckle(ctx, w, h, rand, 2500, 0.1)
  // Bump is mostly subtle plaster unevenness.
  for (let i = 0; i < 900; i++) {
    const x = rand() * w
    const y = rand() * h
    bctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'
    bctx.fillRect(x, y, 2 + rand() * 6, 2 + rand() * 5)
  }
  return { map: finish(c), bump: finish(b, { srgb: false }) }
}

/** Dark oak boards for gates, crates and beams. */
export function makeWoodTexture(seed = 91) {
  const s = 256
  const c = canvas(s, s)
  const ctx = c.getContext('2d')
  const rand = mulberry32(seed)
  ctx.fillStyle = '#3e2a1c'
  ctx.fillRect(0, 0, s, s)
  const planks = 5
  for (let p = 0; p < planks; p++) {
    const x = (p * s) / planks
    const col = [80 + rand() * 26, 54 + rand() * 18, 34 + rand() * 12]
    ctx.fillStyle = rgb(col[0], col[1], col[2])
    ctx.fillRect(x + 2, 0, s / planks - 4, s)
    for (let g = 0; g < 45; g++) {
      const gx = x + 4 + rand() * (s / planks - 8)
      const gy = rand() * s
      ctx.strokeStyle = `rgba(28,18,12,${0.08 + rand() * 0.2})`
      ctx.lineWidth = 0.6 + rand() * 1.5
      ctx.beginPath()
      ctx.moveTo(gx, gy)
      ctx.bezierCurveTo(gx + (rand() - 0.5) * 6, gy + 18, gx + (rand() - 0.5) * 6, gy + 30, gx + (rand() - 0.5) * 4, gy + 48)
      ctx.stroke()
    }
    ctx.fillStyle = 'rgba(16,10,6,0.55)'
    ctx.fillRect(x, 0, 2, s)
  }
  for (let i = 0; i < 5; i++) {
    const y = 30 + rand() * 200
    const x = rand() * 200
    ctx.strokeStyle = 'rgba(30,20,12,0.55)'
    ctx.lineWidth = 1.3
    ctx.beginPath()
    ctx.ellipse(x, y, 6 + rand() * 6, 2 + rand() * 2, rand() * 0.5, 0, 6.3)
    ctx.stroke()
  }
  return finish(c)
}

/** Waving heraldic banner: a gold lighthouse and waves on deep crimson. */
export function makeHeraldryTexture() {
  const w = 256
  const h = 512
  const c = canvas(w, h)
  const ctx = c.getContext('2d')
  ctx.clearRect(0, 0, w, h)
  // Banner body with a swallow-tail, slightly ragged hem.
  const body = new Path2D()
  body.moveTo(10, 8)
  body.lineTo(w - 10, 8)
  body.lineTo(w - 10, h - 18)
  body.lineTo(w * 0.5, h - 104)
  body.lineTo(10, h - 18)
  body.closePath()
  const grad = ctx.createLinearGradient(0, 0, 0, h)
  grad.addColorStop(0, '#7c1420')
  grad.addColorStop(0.5, '#961b26')
  grad.addColorStop(1, '#6e111c')
  ctx.fillStyle = grad
  ctx.fill(body)
  ctx.save()
  ctx.clip(body)
  // Woven shading strips.
  for (let x = 0; x < w; x += 16) {
    ctx.fillStyle = x % 32 === 0 ? 'rgba(255,190,140,0.045)' : 'rgba(0,0,0,0.055)'
    ctx.fillRect(x, 0, 8, h)
  }
  // Border.
  ctx.strokeStyle = '#d8b25b'
  ctx.lineWidth = 9
  ctx.strokeRect(23, 22, w - 46, h - 50)
  ctx.strokeStyle = 'rgba(255,235,170,0.45)'
  ctx.lineWidth = 2
  ctx.strokeRect(32, 31, w - 64, h - 68)
  // Gold lighthouse.
  ctx.fillStyle = '#e4c06a'
  ctx.beginPath()
  ctx.moveTo(103, 330)
  ctx.lineTo(153, 330)
  ctx.lineTo(143, 170)
  ctx.lineTo(113, 170)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#7c1420'
  ctx.beginPath()
  ctx.moveTo(107, 278)
  ctx.lineTo(149, 278)
  ctx.lineTo(146, 244)
  ctx.lineTo(110, 244)
  ctx.closePath()
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(110, 208)
  ctx.lineTo(146, 208)
  ctx.lineTo(144, 182)
  ctx.lineTo(112, 182)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#e4c06a'
  ctx.fillRect(104, 154, 48, 16)
  ctx.fillRect(116, 122, 24, 34)
  ctx.beginPath()
  ctx.moveTo(104, 122)
  ctx.lineTo(152, 122)
  ctx.lineTo(128, 86)
  ctx.closePath()
  ctx.fill()
  // Flame.
  ctx.fillStyle = '#ffe9a8'
  ctx.beginPath()
  ctx.moveTo(128, 64)
  ctx.quadraticCurveTo(147, 98, 132, 110)
  ctx.quadraticCurveTo(124, 102, 121, 114)
  ctx.quadraticCurveTo(109, 96, 128, 64)
  ctx.fill()
  // Waves.
  ctx.strokeStyle = '#e4c06a'
  ctx.lineWidth = 6
  ctx.lineCap = 'round'
  for (let row = 0; row < 3; row++) {
    const y = 366 + row * 28
    ctx.beginPath()
    for (let x = 48; x <= w - 48; x += 4) {
      const yy = y + Math.sin((x + row * 24) * 0.095) * 8
      if (x === 48) ctx.moveTo(x, yy)
      else ctx.lineTo(x, yy)
    }
    ctx.stroke()
  }
  // Subtle wear and smoke staining.
  const rand = mulberry32(55)
  for (let i = 0; i < 35; i++) {
    const x = rand() * w
    const y = rand() * h
    const r = 6 + rand() * 30
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, `rgba(25,10,8,${0.08 + rand() * 0.08})`)
    g.addColorStop(1, 'rgba(25,10,8,0)')
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  ctx.restore()
  const t = finish(c, { repeat: false })
  return t
}

/**
 * Leaded stone-framed church windows. Returns a daylight albedo (dark glass,
 * stone surround) and an emissive mask (warm lit panes) for night-time glow.
 */
export function makeWindowTextures(variant = 'tall', seed = 5) {
  const w = 256
  const h = 512
  const albedo = canvas(w, h)
  const glow = canvas(w, h)
  const a = albedo.getContext('2d')
  const g = glow.getContext('2d')
  const rand = mulberry32(seed + variant.length * 13)
  a.clearRect(0, 0, w, h)
  g.clearRect(0, 0, w, h)

  function archPath(ctx, inset = 0) {
    const x0 = 46 + inset
    const x1 = w - 46 - inset
    const bottom = h - 22 - inset
    const spring = variant === 'small' ? 300 + inset : 205 + inset
    const apex = variant === 'small' ? 165 + inset : 34 + inset
    const cx = w / 2
    ctx.beginPath()
    ctx.moveTo(x0, bottom)
    ctx.lineTo(x0, spring)
    ctx.quadraticCurveTo(x0 + 6, (spring + apex) * 0.5 + 12, cx, apex)
    ctx.quadraticCurveTo(x1 - 6, (spring + apex) * 0.5 + 12, x1, spring)
    ctx.lineTo(x1, bottom)
    ctx.closePath()
  }

  // Outer stone moulding (albedo only).
  archPath(a, -18)
  const frameGrad = a.createLinearGradient(0, 0, w, 0)
  frameGrad.addColorStop(0, '#9a9384')
  frameGrad.addColorStop(0.45, '#c5bca8')
  frameGrad.addColorStop(1, '#857e70')
  a.fillStyle = frameGrad
  a.fill()
  archPath(a, 0)
  a.fillStyle = '#1e242c'
  a.fill()
  // Inner recessed shadow.
  a.strokeStyle = 'rgba(20,18,15,0.65)'
  a.lineWidth = 6
  a.stroke()
  // Sill.
  a.fillStyle = '#b5ac99'
  roundRect(a, 12, h - 34, w - 24, 28, 5)
  a.fill()
  a.fillStyle = 'rgba(30,26,22,0.35)'
  a.fillRect(18, h - 12, w - 36, 8)

  function paneGradient(ctx, warm) {
    const gr = ctx.createLinearGradient(0, 40, 0, h - 30)
    if (warm) {
      gr.addColorStop(0, '#fff1b8')
      gr.addColorStop(0.35, '#ffc35c')
      gr.addColorStop(0.75, '#ff983a')
      gr.addColorStop(1, '#d96622')
    } else {
      gr.addColorStop(0, '#34465c')
      gr.addColorStop(0.45, '#1f2b3a')
      gr.addColorStop(1, '#131b26')
    }
    return gr
  }

  for (const [ctx, warm] of [[a, false], [g, true]]) {
    ctx.save()
    archPath(ctx, 5)
    ctx.clip()
    ctx.fillStyle = paneGradient(ctx, warm)
    ctx.fillRect(0, 0, w, h)
    // Panes: diamond leading across the glass.
    const spanX = 62
    const spanY = 74
    for (let row = -1; row < 9; row++) {
      for (let col = -1; col < 4; col++) {
        const cx = 60 + col * spanX + (row % 2 ? spanX / 2 : 0)
        const cy = 70 + row * (spanY / 2)
        const shade = (rand() - 0.5) * (warm ? 26 : 10)
        ctx.fillStyle = warm
          ? `rgba(${255 + shade},${200 + shade},${120 + shade},${0.12 + rand() * 0.14})`
          : `rgba(${150 + shade},${180 + shade},${210 + shade},${0.07 + rand() * 0.08})`
        ctx.beginPath()
        ctx.moveTo(cx, cy - 24)
        ctx.lineTo(cx + 22, cy)
        ctx.lineTo(cx, cy + 24)
        ctx.lineTo(cx - 22, cy)
        ctx.closePath()
        ctx.fill()
      }
    }
    // Lead cames.
    ctx.strokeStyle = warm ? 'rgba(40,22,12,0.82)' : 'rgba(8,10,14,0.85)'
    ctx.lineWidth = 4
    ctx.beginPath()
    for (let k = -8; k <= 8; k++) {
      ctx.moveTo(30 + k * 70, 0)
      ctx.lineTo(30 + k * 70 + 380, h)
      ctx.moveTo(30 + k * 70, 0)
      ctx.lineTo(30 + k * 70 - 380, h)
    }
    ctx.stroke()
    // Vertical mullion and transoms.
    ctx.strokeStyle = warm ? 'rgba(22,12,8,0.95)' : 'rgba(12,13,16,0.98)'
    ctx.lineWidth = 10
    ctx.beginPath()
    ctx.moveTo(w / 2, 20)
    ctx.lineTo(w / 2, h)
    ctx.moveTo(40, 210)
    ctx.lineTo(w - 40, 210)
    ctx.moveTo(40, 350)
    ctx.lineTo(w - 40, 350)
    ctx.stroke()
    ctx.strokeStyle = warm ? 'rgba(255,220,140,0.28)' : 'rgba(210,225,240,0.18)'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(w / 2 - 7, 20)
    ctx.lineTo(w / 2 - 7, h)
    ctx.stroke()
    ctx.restore()
    // Light stone reveal on the inside edge of the frame.
    archPath(ctx, 0)
    ctx.strokeStyle = 'rgba(228,220,202,0.38)'
    ctx.lineWidth = 3
    ctx.stroke()
  }

  return {
    map: finish(albedo, { repeat: false }),
    glow: finish(glow, { repeat: false }),
  }
}

/** Soft radial sprite used for lantern halos and warm glowing sprites. */
export function makeGlowTexture() {
  const s = 128
  const c = canvas(s, s)
  const ctx = c.getContext('2d')
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.16, 'rgba(255,244,214,0.9)')
  g.addColorStop(0.38, 'rgba(255,208,128,0.38)')
  g.addColorStop(0.7, 'rgba(255,170,80,0.1)')
  g.addColorStop(1, 'rgba(255,150,60,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, s, s)
  return finish(c, { repeat: false, aniso: false })
}

/** Transparent flagstone trail painted tileable along its length (v). */
export function makePathTexture(seed = 41) {
  const w = 256
  const h = 1024
  const c = canvas(w, h)
  const ctx = c.getContext('2d')
  const rand = mulberry32(seed)
  ctx.clearRect(0, 0, w, h)
  const rows = 10
  const rh = h / rows
  for (let r = 0; r < rows; r++) {
    const y = r * rh
    const twoCols = rand() > 0.36
    const cols = twoCols ? 2 : 1
    for (let k = 0; k < cols; k++) {
      const left = 28 + rand() * 10
      const right = w - 28 - rand() * 10
      const gap = 7
      const x0 = cols === 1 ? left : k === 0 ? left : (left + right) / 2 + gap / 2
      const x1 = cols === 1 ? right : k === 0 ? (left + right) / 2 - gap / 2 : right
      const y0 = y + gap / 2
      const y1 = y + rh - gap / 2
      const col = [122 + rand() * 34, 117 + rand() * 30, 103 + rand() * 26]
      const pts = []
      const n = 12
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2
        const rx = (x1 - x0) / 2 - 2
        const ry = (y1 - y0) / 2 - 2
        const rr = 0.86 + rand() * 0.11
        pts.push([(x0 + x1) / 2 + Math.cos(a) * rx * rr, (y0 + y1) / 2 + Math.sin(a) * ry * rr])
      }
      ctx.beginPath()
      for (let i = 0; i < n; i++) {
        const p = pts[i]
        const q = pts[(i + 1) % n]
        const mx = (p[0] + q[0]) / 2
        const my = (p[1] + q[1]) / 2
        if (i === 0) ctx.moveTo(mx, my)
        else ctx.quadraticCurveTo(p[0], p[1], mx, my)
      }
      ctx.quadraticCurveTo(pts[0][0], pts[0][1], (pts[0][0] + pts[11][0]) / 2, (pts[0][1] + pts[11][1]) / 2)
      ctx.closePath()
      const g = ctx.createLinearGradient(x0, y0, x1, y1)
      g.addColorStop(0, rgb(col[0] + 9, col[1] + 8, col[2] + 6))
      g.addColorStop(0.55, rgb(col[0], col[1], col[2]))
      g.addColorStop(1, rgb(col[0] * 0.78, col[1] * 0.78, col[2] * 0.78))
      ctx.fillStyle = g
      ctx.fill()
      ctx.strokeStyle = 'rgba(48,44,36,0.5)'
      ctx.lineWidth = 2.5
      ctx.stroke()
      // Speckles clipped onto the slab.
      ctx.save()
      ctx.clip()
      for (let i = 0; i < 55; i++) {
        const sx = x0 + rand() * (x1 - x0)
        const sy = y0 + rand() * (y1 - y0)
        ctx.fillStyle = rand() > 0.5 ? 'rgba(235,230,214,0.1)' : 'rgba(30,28,22,0.12)'
        ctx.fillRect(sx, sy, 1 + rand() * 3, 1 + rand() * 3)
      }
      ctx.restore()
    }
  }
  // Few mossy edges.
  for (let i = 0; i < 18; i++) {
    const x = 20 + rand() * 16
    const y = rand() * h
    const r = 6 + rand() * 12
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, 'rgba(96,120,58,0.28)')
    g.addColorStop(1, 'rgba(96,120,58,0)')
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.wrapS = THREE.ClampToEdgeWrapping
  t.wrapT = THREE.RepeatWrapping
  t.anisotropy = maxAnisotropy
  t.needsUpdate = true
  return t
}

/** A tuft of grass blades (neutral light colour, tinted per instance). */
export function makeGrassTexture() {
  const w = 256
  const h = 256
  const c = canvas(w, h)
  const ctx = c.getContext('2d')
  const rand = mulberry32(303)
  ctx.clearRect(0, 0, w, h)
  ctx.lineCap = 'round'
  for (let i = 0; i < 34; i++) {
    const baseX = w * (0.22 + rand() * 0.56)
    const baseY = h - 4
    const tipX = baseX + (rand() - 0.5) * 150
    const tipY = h * (0.08 + rand() * 0.48)
    const ctrlX = baseX + (tipX - baseX) * 0.25 + (rand() - 0.5) * 34
    const ctrlY = baseY - (baseY - tipY) * 0.62
    const bright = 190 + rand() * 55
    ctx.strokeStyle = `rgba(${bright},${bright + 6},${bright - 14},${0.82 + rand() * 0.18})`
    ctx.lineWidth = 2 + rand() * 4.5
    ctx.beginPath()
    ctx.moveTo(baseX, baseY)
    ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY)
    ctx.stroke()
  }
  // A few seed heads / dry stalks.
  for (let i = 0; i < 6; i++) {
    const x = w * (0.2 + rand() * 0.6)
    const y = h * (0.12 + rand() * 0.4)
    ctx.fillStyle = 'rgba(240,226,180,0.85)'
    ctx.beginPath()
    ctx.ellipse(x, y, 4, 11, (rand() - 0.5) * 0.9, 0, 6.3)
    ctx.fill()
  }
  return finish(c, { repeat: false, aniso: false })
}

/** Tiny white/gold wildflower sprite. */
export function makeFlowerTexture() {
  const s = 128
  const c = canvas(s, s)
  const ctx = c.getContext('2d')
  ctx.clearRect(0, 0, s, s)
  ctx.strokeStyle = 'rgba(225,235,210,0.9)'
  for (let i = 0; i < 5; i++) {
    const x = 28 + i * 18 + (i % 2) * 5
    const top = 34 + (i % 3) * 18
    ctx.lineWidth = 2.2
    ctx.beginPath()
    ctx.moveTo(x, s - 4)
    ctx.quadraticCurveTo(x + (i - 2) * 3, s * 0.55, x, top)
    ctx.stroke()
    ctx.fillStyle = i % 2 ? 'rgba(255,246,214,0.95)' : 'rgba(255,220,130,0.95)'
    ctx.beginPath()
    ctx.arc(x, top, 5 + (i % 3), 0, 6.3)
    ctx.fill()
    ctx.fillStyle = 'rgba(240,190,70,0.95)'
    ctx.beginPath()
    ctx.arc(x, top, 2.2, 0, 6.3)
    ctx.fill()
  }
  return finish(c, { repeat: false, aniso: false })
}

export function makeMistTexture() {
  const s = 256
  const c = canvas(s, s)
  const ctx = c.getContext('2d')
  const rand = mulberry32(410)
  ctx.clearRect(0, 0, s, s)
  for (let i = 0; i < 38; i++) {
    const x = s * (0.25 + rand() * 0.5)
    const y = s * (0.3 + rand() * 0.4)
    const r = 28 + rand() * 70
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, `rgba(255,255,255,${0.04 + rand() * 0.07})`)
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = g
    ctx.fillRect(x - r, y - r, r * 2, r * 2)
  }
  return finish(c, { repeat: false, aniso: false })
}
