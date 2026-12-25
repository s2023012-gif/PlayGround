import { clamp, fbm, lerp, ridged, smoothstep, distanceToPolyline } from '../lib/noise.js'

export const SEA_LEVEL = 0
export const FORTRESS_Y = 28
export const LIGHTHOUSE = { x: 47, z: 5.5, padY: 28.35 }

// Flagstone trails. They start at the gate and split toward the overlook and the lighthouse.
export const PATHS = [
  [
    [0, 11.6],
    [0.3, 17.5],
    [2.4, 24.2],
    [6.3, 31.2],
    [10.1, 36.4],
    [12.6, 40.4],
  ],
  [
    [2.4, 24.2],
    [11.5, 23.2],
    [20.5, 18.4],
    [28.5, 14.2],
    [36.2, 11.4],
    [42.2, 8.6],
    [45.2, 7.0],
  ],
]

const PEAKS = [
  [-190, -255, 92, 95, 88],
  [-98, -198, 100, 76, 72],
  [-18, -302, 148, 108, 102],
  [92, -330, 176, 122, 120],
  [206, -292, 142, 92, 98],
  [306, -352, 122, 98, 104],
  [-302, -342, 108, 88, 96],
  [26, -206, 76, 54, 58],
  [132, -232, 90, 58, 64],
  [242, -208, 62, 56, 56],
  [-226, -196, 70, 60, 62],
]

export function ellipseD(x, z, cx, cz, rx, rz) {
  return Math.hypot((x - cx) / rx, (z - cz) / rz)
}

export function coastDistance(x, z) {
  const cnoise = (fbm(x * 0.024 + 11.3, z * 0.024 - 7.1, 3) - 0.5) * 0.085
  return ellipseD(x, z, 0, 12, 66, 71) + cnoise
}

function mountainHeight(x, z) {
  let m = 0
  for (let i = 0; i < PEAKS.length; i++) {
    const [px, pz, amp, sx, sz] = PEAKS[i]
    const dx = (x - px) / sx
    const dz = (z - pz) / sz
    const ridge = ridged(x * 0.016 + i * 9.1, z * 0.016 - i * 4.7, 4)
    const r = Math.sqrt(dx * dx + dz * dz) + (0.5 - ridge) * 0.3
    const shape = Math.max(0, 1 - r)
    if (shape <= 0) continue
    const crag = 0.86 + ridged(x * 0.035 - i * 2.3, z * 0.035 + i * 5.9, 3) * 0.36
    const h = Math.pow(shape, 1.55) * amp * crag
    if (h > m) m = h
  }
  return m
}

/**
 * Height of the landscape at any world position. Everything in the game samples
 * this function, so walking, props, trees, water depth and the ocean foam all agree.
 */
export function terrainHeight(x, z) {
  const d1 = coastDistance(x, z)
  const cnoise2 = (fbm(x * 0.02 - 4.2, z * 0.02 + 8.6, 3) - 0.5) * 0.11
  const d2 = ellipseD(x, z, -10, -265, 420, 270) + cnoise2

  // Rolling clifftop meadow of the promontory.
  const rolling = (fbm(x * 0.034 + 3.1, z * 0.034 - 5.4, 4) - 0.5) * 2.7
  const small = (fbm(x * 0.11 - 2.3, z * 0.11 + 9.7, 2) - 0.5) * 0.5
  const lift = smoothstep(8, 52, z) * 1.9
  let promH = 26.8 + rolling + small + lift

  // Raised apron for the lighthouse.
  const lhDist = Math.hypot(x - LIGHTHOUSE.x, z - LIGHTHOUSE.z)
  const lhPad = 1 - smoothstep(4.6, 8.5, lhDist)
  promH = lerp(promH, LIGHTHOUSE.padY, lhPad)

  // Flatten the fortress esplanade.
  const rdx = Math.max(Math.abs(x) - 20.5, 0)
  const rdz = Math.max(Math.abs(z + 3.5) - 23.5, 0)
  const flat = 1 - smoothstep(0, 8.5, Math.hypot(rdx, rdz))
  promH = lerp(promH, FORTRESS_Y, flat)

  // Steep, craggy cliff faces dropped into the sea.
  const promMask = 1 - smoothstep(0.8, 0.985, d1)
  const cliffBand = Math.exp(-Math.pow((d1 - 0.895) / 0.055, 2))
  const cliffNoise = (fbm(x * 0.13 + 5.2, z * 0.13 - 3.4, 4) - 0.5) * 5.4 + (ridged(x * 0.08, z * 0.08, 3) - 0.5) * 3.2
  const promPart = promH * promMask + cliffBand * cliffNoise - (1 - promMask) * 12

  // Northern mountain landmass, with a high saddle joining the promontory.
  const northWeight = smoothstep(-8, -78, z)
  const neckLift = smoothstep(-22, -78, z) * 13.5
  const base = 7 + neckLift + (fbm(x * 0.03 + 1.7, z * 0.03 + 2.2, 3) - 0.5) * 7
  const mountains = mountainHeight(x, z) * smoothstep(-72, -150, z)
  const northMask = 1 - smoothstep(0.86, 1.015, d2)
  const northRaw = base * northWeight + mountains
  const northPart = northRaw * northMask - (1 - northMask) * 14

  let h = Math.max(promPart, northPart)

  // Break up the immediate shoreline with low rock shelves.
  const shore = smoothstep(0.985, 1.04, d1) * (1 - smoothstep(1.05, 1.22, d1))
  h += shore * (fbm(x * 0.18, z * 0.18, 3) - 0.45) * 3.2

  return h
}

export function terrainNormal(x, z, out = { x: 0, y: 1, z: 0 }) {
  const e = 0.55
  const hx = terrainHeight(x + e, z) - terrainHeight(x - e, z)
  const hz = terrainHeight(x, z + e) - terrainHeight(x, z - e)
  const nx = -hx
  const ny = 2 * e
  const nz = -hz
  const len = Math.hypot(nx, ny, nz) || 1
  out.x = nx / len
  out.y = ny / len
  out.z = nz / len
  return out
}

export function pathDistance(x, z) {
  let d = Infinity
  for (const path of PATHS) d = Math.min(d, distanceToPolyline(x, z, path))
  return d
}

export function insideCourtyard(x, z) {
  return Math.abs(x) < 15.8 && z > -19.4 && z < 13.2
}

/** Ground height used by the player and by objects resting on the floor. */
export function groundHeight(x, z) {
  let h = terrainHeight(x, z)
  if (insideCourtyard(x, z)) h = Math.max(h, FORTRESS_Y + 0.07)
  return h
}

/** Height used by the ocean shader / height texture (clamped into 8-bit range). */
export const HEIGHTMAP_RANGE = { minX: -460, minZ: -580, size: 920, bytes: 0, data: null, resolution: 256 }

export function encodeHeight(h) {
  // 0..16 maps to -18..+34 m around the shoreline; higher terrain is clamped.
  return clamp((h + 18) / 52, 0, 1)
}

export function decodeHeight(t) {
  return t * 52 - 18
}

let heightTextureCache = null

export function getHeightTexture() {
  if (heightTextureCache) return heightTextureCache
  const n = HEIGHTMAP_RANGE.resolution
  const data = new Uint8Array(n * n * 4)
  for (let j = 0; j < n; j++) {
    const z = HEIGHTMAP_RANGE.minZ + ((j + 0.5) / n) * HEIGHTMAP_RANGE.size
    for (let i = 0; i < n; i++) {
      const x = HEIGHTMAP_RANGE.minX + ((i + 0.5) / n) * HEIGHTMAP_RANGE.size
      const v = Math.round(encodeHeight(terrainHeight(x, z)) * 255)
      const k = (j * n + i) * 4
      data[k] = v
      data[k + 1] = v
      data[k + 2] = v
      data[k + 3] = 255
    }
  }
  heightTextureCache = { data, size: n, range: HEIGHTMAP_RANGE }
  return heightTextureCache
}
