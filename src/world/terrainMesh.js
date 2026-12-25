import * as THREE from 'three'
import { terrainHeight, PATHS } from './terrain.js'
import { clamp, fbm, lerp, smoothstep } from '../lib/noise.js'
import { makeGroundDetailTexture, makePathTexture } from './textures.js'
import { setTextureAnisotropy } from './textures.js'

const GRID_X = 280
const GRID_Z = 300
const X_HALF = 460
const Z_CENTER = -10
const Z_POS = 350
const Z_NEG = 610

function mapX(t) {
  // Dense around the promontory, stretching out toward the horizon.
  return 55 * t + 100 * t * t * t + 305 * t * t * t * t * t
}

function mapZ(t) {
  const a = Math.abs(t)
  const base = 55 * a + 100 * a * a * a + 195 * a * a * a * a * a
  return Z_CENTER + Math.sign(t) * base * (t >= 0 ? Z_POS / 350 : Z_NEG / 350)
}

export function createTerrain(scene) {
  setTextureAnisotropy(8)
  const nx = GRID_X
  const nz = GRID_Z
  const count = (nx + 1) * (nz + 1)
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const uvs = new Float32Array(count * 2)
  const indices = new Uint32Array(nx * nz * 6)

  const cGrassA = new THREE.Color('#648a45')
  const cGrassB = new THREE.Color('#939a58')
  const cGrassDark = new THREE.Color('#45643a')
  const cGrassHigh = new THREE.Color('#6d7d54')
  const cRockA = new THREE.Color('#9c9485')
  const cRockB = new THREE.Color('#716c63')
  const cRockC = new THREE.Color('#56534e')
  const cSand = new THREE.Color('#b7aa8d')
  const cSnow = new THREE.Color('#eef4f8')
  const cSeabed = new THREE.Color('#3e5149')
  const c = new THREE.Color()

  const nrm = { x: 0, y: 1, z: 0 }

  let p = 0
  for (let j = 0; j <= nz; j++) {
    const tz = (j / nz) * 2 - 1
    const z = mapZ(tz)
    for (let i = 0; i <= nx; i++) {
      const tx = (i / nx) * 2 - 1
      const x = mapX(tx)
      const h = terrainHeight(x, z)
      positions[p * 3] = x
      positions[p * 3 + 1] = h
      positions[p * 3 + 2] = z
      uvs[p * 2] = x / 19
      uvs[p * 2 + 1] = z / 19

      // Finite-difference normal for slope-aware material blending.
      const e = 1.4
      const hx = terrainHeight(x + e, z) - terrainHeight(x - e, z)
      const hz = terrainHeight(x, z + e) - terrainHeight(x, z - e)
      nrm.x = -hx
      nrm.y = 2 * e
      nrm.z = -hz
      const nl = Math.hypot(nrm.x, nrm.y, nrm.z) || 1
      nrm.x /= nl
      nrm.y /= nl
      nrm.z /= nl

      const nLow = fbm(x * 0.055 + 3.2, z * 0.055 - 7.1, 3)
      const nBig = fbm(x * 0.012 - 9.1, z * 0.012 + 4.4, 2)
      const slope = 1 - nrm.y

      // Grass meadow with warm and cool patches.
      c.copy(cGrassA).lerp(cGrassB, smoothstep(0.34, 0.72, nLow))
      c.lerp(cGrassDark, smoothstep(0.52, 0.86, nBig) * 0.42)
      // Higher alpine turf fades toward ochre rock.
      const alpine = smoothstep(46, 88, h + (nLow - 0.5) * 28)
      c.lerp(cGrassHigh, alpine * 0.7)
      c.lerp(cRockB, smoothstep(68, 104, h + (nLow - 0.5) * 34) * 0.6)

      // Rock on steep faces and upper mountains.
      const rockAmt = smoothstep(0.16, 0.46, slope)
      const rc = cRockA.clone().lerp(cRockB, clamp(nLow * 1.25 + slope * 0.5 - 0.2, 0, 1))
      rc.lerp(cRockC, smoothstep(0.44, 0.72, slope) * 0.7)
      c.lerp(rc, rockAmt)

      // Snow on the high peaks, favouring gentler shoulders and couloirs.
      const snowLine = 98 + (nBig - 0.5) * 34 + (nLow - 0.5) * 14
      let snowAmt = smoothstep(snowLine - 10, snowLine + 18, h)
      snowAmt *= smoothstep(0.24, 0.58, nrm.y + 0.08)
      snowAmt *= 0.82 + 0.18 * smoothstep(0.4, 0.68, nLow)
      if (h > 100) {
        // Bright snowfields with rock ribs showing through.
        const rib = smoothstep(0.52, 0.74, fbm(x * 0.04 + 11, z * 0.04 - 2, 2))
        c.lerp(cSnow, clamp(snowAmt * (0.72 + 0.28 * rib), 0, 1))
      }

      // Pale sand and shingle along the shore.
      const sandAmt = (1 - smoothstep(0.9, 3.6, h)) * (1 - rockAmt * 0.55)
      c.lerp(cSand, sandAmt * 0.7)
      if (h < 0.2) {
        c.lerp(cSeabed, smoothstep(0.2, -4.5, h) * 0.85)
      }

      colors[p * 3] = c.r
      colors[p * 3 + 1] = c.g
      colors[p * 3 + 2] = c.b
      p++
    }
  }

  let ii = 0
  for (let j = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++) {
      const a = i + j * (nx + 1)
      const b = a + 1
      const d = a + (nx + 1)
      const e = d + 1
      indices[ii++] = a
      indices[ii++] = d
      indices[ii++] = e
      indices[ii++] = a
      indices[ii++] = e
      indices[ii++] = b
    }
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2))
  geo.setIndex(new THREE.BufferAttribute(indices, 1))
  geo.computeVertexNormals()
  geo.computeBoundingSphere()

  const detail = makeGroundDetailTexture()
  detail.wrapS = detail.wrapT = THREE.RepeatWrapping
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    map: detail,
    roughness: 0.96,
    metalness: 0.0,
  })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.receiveShadow = true
  mesh.castShadow = false
  mesh.name = 'terrain'
  scene.add(mesh)
  return mesh
}

function smoothPolyline(points, step = 1.4) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'centripetal', 0.5)
  const length = curve.getLength()
  const n = Math.max(8, Math.round(length / step))
  const out = []
  for (let i = 0; i <= n; i++) {
    const p = curve.getPointAt(i / n)
    out.push(new THREE.Vector2(p.x, p.z))
  }
  return out
}

function buildRibbon(samples, halfWidth, yLift, variant) {
  const cols = 4
  const positions = []
  const uvs = []
  const indices = []
  let dist = 0
  for (let i = 0; i < samples.length; i++) {
    const cur = samples[i]
    const prev = samples[Math.max(0, i - 1)]
    const next = samples[Math.min(samples.length - 1, i + 1)]
    const tx = next.x - prev.x
    const tz = next.y - prev.y
    const tl = Math.hypot(tx, tz) || 1
    const nxv = -tz / tl
    const nzv = tx / tl
    if (i > 0) dist += cur.distanceTo(samples[i - 1])
    // Slightly narrow the trail endpoints so they melt into the ground.
    const endFade = Math.min(1, 0.48 + i / 6, 0.48 + (samples.length - 1 - i) / 6)
    const w = halfWidth * endFade
    // Wobble the edges a little.
    const wob = Math.sin(i * 1.7 + variant * 3.1) * 0.12
    for (let k = 0; k <= cols; k++) {
      const t = k / cols - 0.5
      const offset = t * 2 * (w + wob * Math.sign(t))
      const x = cur.x + nxv * offset
      const z = cur.y + nzv * offset
      const y = terrainHeight(x, z) + yLift + (variant === 1 ? 0.025 : 0) * Math.cos(t * 3.14)
      positions.push(x, y, z)
      uvs.push(k / cols, dist / 4.1)
    }
  }
  for (let i = 0; i < samples.length - 1; i++) {
    for (let k = 0; k < cols; k++) {
      const a = i * (cols + 1) + k
      const b = a + 1
      const c = a + (cols + 1)
      const d = c + 1
      indices.push(a, c, d, a, d, b)
    }
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  geo.setIndex(indices)
  geo.computeVertexNormals()
  return geo
}

export function createPaths(scene) {
  const tex = makePathTexture(43)
  const group = new THREE.Group()
  group.name = 'trails'
  PATHS.forEach((path, idx) => {
    const samples = smoothPolyline(path, 1.15)
    const geo = buildRibbon(samples, 1.55, 0.075, idx)
    const mat = new THREE.MeshStandardMaterial({
      map: tex.clone(),
      roughness: 0.93,
      metalness: 0.01,
      alphaTest: 0.42,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -2 - idx,
      polygonOffsetUnits: -2 - idx,
      color: 0xe2d9c8,
    })
    mat.map.needsUpdate = true
    const mesh = new THREE.Mesh(geo, mat)
    mesh.receiveShadow = true
    mesh.name = `trail-${idx}`
    group.add(mesh)
  })
  scene.add(group)
  return group
}
