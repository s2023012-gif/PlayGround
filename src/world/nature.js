import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import {
  terrainHeight, groundHeight, coastDistance, pathDistance, insideCourtyard, LIGHTHOUSE,
} from './terrain.js'
import { clamp, fbm, mulberry32, smoothstep } from '../lib/noise.js'
import { makeGrassTexture, makeFlowerTexture, setTextureAnisotropy } from './textures.js'
import { BRAZIER_DEFS } from './braziers.js'

const START = { x: 11.5, z: 39.5 }

function nearBrazier(x, z, r) {
  for (const b of BRAZIER_DEFS) if (Math.hypot(x - b.x, z - b.z) < r) return true
  return false
}

function inFortressKeepout(x, z, margin = 0) {
  return x > -26.5 - margin && x < 26.8 + margin && z > -26.4 - margin && z < 21.5 + margin
}

function inCourtyardZone(x, z, margin = 0) {
  return x > -17.6 - margin && x < 17.6 + margin && z > -21.2 - margin && z < 15.0 + margin
}

function slopeAt(x, z) {
  const e = 0.7
  const hx = terrainHeight(x + e, z) - terrainHeight(x - e, z)
  const hz = terrainHeight(x, z + e) - terrainHeight(x, z - e)
  const ny = (2 * e) / Math.hypot(hx, 2 * e, hz)
  return ny
}

function shadeByHeight(geo, lo = 0.62, hi = 1.06, yMin = 0, yMax = 9) {
  geo.computeBoundingBox()
  const bb = geo.boundingBox
  const p = geo.attributes.position
  const colors = new Float32Array(p.count * 3)
  for (let i = 0; i < p.count; i++) {
    const t = clamp((p.getY(i) - Math.max(yMin, bb.min.y)) / (Math.max(yMax, bb.max.y) - Math.max(yMin, bb.min.y)))
    const v = lo + (hi - lo) * t
    colors[i * 3] = v
    colors[i * 3 + 1] = v
    colors[i * 3 + 2] = v
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
  return geo
}

function makePineGeometry() {
  const layers = [
    [2.18, 2.5, 1.75], [2.02, 2.45, 2.75], [1.82, 2.35, 3.7], [1.6, 2.25, 4.6],
    [1.36, 2.15, 5.45], [1.08, 2.0, 6.3], [0.8, 1.85, 7.1], [0.52, 1.7, 7.85], [0.28, 1.45, 8.55],
  ]
  const parts = []
  layers.forEach(([r, h, y], i) => {
    const g = new THREE.ConeGeometry(r, h, 9, 1, false)
    g.rotateY(i * 0.63)
    g.translate(0, y + h / 2, 0)
    parts.push(g)
  })
  const merged = mergeGeometries(parts, false)
  merged.computeBoundingBox()
  shadeByHeight(merged, 0.58, 1.08, 1.0, 9.8)
  return merged
}

function makeBroadleafGeometry() {
  const blobs = [
    [0, 4.8, 0, 2.15, 1.9, 2.05], [1.35, 5.8, 0.25, 1.55, 1.4, 1.5],
    [-1.25, 5.35, -0.4, 1.6, 1.45, 1.5], [0.25, 6.75, -0.5, 1.35, 1.25, 1.3],
    [-0.45, 4.2, 1.15, 1.3, 1.15, 1.25], [0.85, 4.15, -1.05, 1.25, 1.05, 1.2],
  ]
  const parts = blobs.map(([x, y, z, sx, sy, sz], i) => {
    const g = new THREE.IcosahedronGeometry(1, 1)
    g.scale(sx, sy, sz)
    g.rotateY(i * 0.8)
    g.translate(x, y, z)
    return g
  })
  const merged = mergeGeometries(parts, false)
  merged.computeBoundingBox()
  shadeByHeight(merged, 0.62, 1.08, 2.6, 7.9)
  return merged
}

function makeCrossedPlanes(w, h, planes = 3) {
  const parts = []
  for (let i = 0; i < planes; i++) {
    const g = new THREE.PlaneGeometry(w, h)
    g.translate(0, h / 2, 0)
    if (planes === 2) g.rotateY(i * (Math.PI / 2))
    else g.rotateY((i * Math.PI) / planes)
    parts.push(g)
  }
  return mergeGeometries(parts, false)
}

function buildInstanced(geo, mat, items, { castShadow = false, receiveShadow = true, colored = false } = {}) {
  const mesh = new THREE.InstancedMesh(geo, mat, items.length)
  const dummy = new THREE.Object3D()
  items.forEach((it, i) => {
    dummy.position.set(it.x, it.y, it.z)
    dummy.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0)
    dummy.scale.set(it.sx, it.sy ?? it.sx, it.sz ?? it.sx)
    dummy.updateMatrix()
    mesh.setMatrixAt(i, dummy.matrix)
    if (colored) mesh.setColorAt(i, it.color)
  })
  mesh.instanceMatrix.needsUpdate = true
  if (colored && mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  mesh.castShadow = castShadow
  mesh.receiveShadow = receiveShadow
  mesh.frustumCulled = false
  return mesh
}

export function createNature(scene, mats, colliders) {
  setTextureAnisotropy(8)
  const rand = mulberry32(92731)
  const group = new THREE.Group()
  group.name = 'nature'
  scene.add(group)

  // ------------------------------------------------------------- pine trees
  const pineFoliageMat = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.93, metalness: 0.0 })
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3726, roughness: 0.95, metalness: 0.0 })
  const pinePalette = ['#3e5e3a', '#46683d', '#506f42', '#395737', '#5a7547', '#48613a', '#606d3d'].map((c) => new THREE.Color(c))
  const pines = []

  const curatedPines = [
    [-1.2, 28.9, 1.12], [-10.5, 35.2, 1.16], [-20.5, 37.5, 1.12], [-26.4, 27.2, 1.08],
    [-28.5, 17.5, 1.0], [-25.8, 5.8, 1.05], [-25.2, -5.5, 0.98], [-30.5, -12.5, 1.15],
    [23.2, -4.2, 0.98], [34.2, -5.8, 1.14], [38.8, -8.8, 1.04], [42.8, -3.2, 1.0],
    [53.6, -1.8, 1.08], [39.2, 18.5, 0.92], [22.8, 43.8, 1.04], [-12.5, 46.5, 1.14],
    [-24, 46.2, 1.1], [3.2, 50.5, 1.08], [-34, 37, 1.2],
    [-6.2, -31.4, 1.24], [4.8, -33.2, 1.18], [-16.4, -31.5, 1.08], [15.8, -34.2, 1.12],
    [-27.5, -29.0, 1.06], [28.5, -29.6, 1.2], [-35.5, -33.5, 1.2], [37.5, -35.0, 1.15],
  ]
  for (const [x, z, s] of curatedPines) {
    if (pathDistance(x, z) < 2.1) continue
    const y = terrainHeight(x, z)
    pines.push({
      x, y: y - 0.08, z, sx: s, sy: s * (0.9 + rand() * 0.25), sz: s * (0.9 + rand() * 0.2),
      ry: rand() * 6.28, color: pinePalette[Math.floor(rand() * pinePalette.length)], plateau: true,
    })
  }

  // Forest on the northern mountain slopes.
  let guard = 0
  let northCount = 0
  while (northCount < 560 && guard < 16000) {
    guard++
    const x = -205 + rand() * 410
    const z = -36 - rand() * 225
    const h = terrainHeight(x, z)
    if (h < 7 || h > 78) continue
    if (coastDistance(x, z) < 0.91) continue
    // Density masks around the very edge north of the fortress.
    if (z > -44 && Math.abs(x) < 32) continue
    const ny = slopeAt(x, z)
    if (ny < 0.66) continue
    let density = smoothstep(6, 17, h) * (1 - smoothstep(58, 80, h))
    density *= 0.55 + 0.45 * fbm(x * 0.021 + 4.1, z * 0.021 - 2.3, 2)
    if (rand() > density * 1.05) continue
    const s = 0.78 + rand() * 0.64
    pines.push({
      x, y: h - 0.12 * s, z, sx: s, sy: s * (0.9 + rand() * 0.3), sz: s * (0.88 + rand() * 0.22),
      ry: rand() * 6.28, color: pinePalette[Math.floor(rand() * pinePalette.length)], plateau: false,
    })
    northCount++
  }

  // A looser ring of pines around the promontory's outer fields.
  guard = 0
  let edgeCount = 0
  while (edgeCount < 64 && guard < 6000) {
    guard++
    const x = -62 + rand() * 126
    const z = -40 + rand() * 104
    const d = coastDistance(x, z)
    if (d < 0.6 || d > 0.9) continue
    if (inFortressKeepout(x, z, 1.5)) continue
    if (z > -2 && x > 14 && x < 47) continue
    if (Math.hypot(x - START.x, z - START.z) < 10) continue
    if (Math.hypot(x - LIGHTHOUSE.x, z - LIGHTHOUSE.z) < 11) continue
    if (pathDistance(x, z) < 4.6 || nearBrazier(x, z, 4.8)) continue
    const h = terrainHeight(x, z)
    if (h < 18 || slopeAt(x, z) < 0.76) continue
    const s = 0.72 + rand() * 0.62
    pines.push({
      x, y: h - 0.08, z, sx: s, sy: s * (0.92 + rand() * 0.25), sz: s, ry: rand() * 6.28,
      color: pinePalette[Math.floor(rand() * pinePalette.length)], plateau: true,
    })
    edgeCount++
  }

  const pineFoliage = buildInstanced(makePineGeometry(), pineFoliageMat, pines, { castShadow: true, colored: true })
  const trunkGeo = new THREE.CylinderGeometry(0.2, 0.38, 3.4, 7)
  trunkGeo.translate(0, 1.7, 0)
  const trunks = buildInstanced(trunkGeo, trunkMat, pines, { castShadow: true })
  group.add(pineFoliage, trunks)
  for (const p of pines) {
    if (p.plateau) colliders.circles.push({ x: p.x, z: p.z, r: 0.42 * p.sx, tag: 'tree' })
  }

  // ------------------------------------------------------------- broadleaf trees
  const leafMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, vertexColors: true, roughness: 0.92, metalness: 0.0, flatShading: true,
  })
  const leafPalette = [
    '#b77a2f', '#c5933e', '#a35d2b', '#c9a54b', '#8a8d3c', '#79883e', '#b96f2b', '#d1ab51', '#938f3d',
  ].map((c) => new THREE.Color(c))
  const broadleaf = []
  const curatedLeaf = [
    [-10.8, 28.6, 0.95], [-18.5, 42.2, 0.98], [20.6, 33.0, 0.98], [22.0, 26.4, 0.86],
    [-25.0, 21.5, 0.92], [-23.6, 10.8, 0.88], [20.2, 9.0, 0.9], [30.4, 5.2, 0.84],
    [35.5, 21.5, 0.96], [38.8, 15.8, 0.84], [-30.2, 31.2, 0.9], [30.5, -8.5, 0.9],
    [-21.8, -21.5, 0.9], [22.5, -23.0, 0.84],
  ]
  for (const [x, z, s] of curatedLeaf) {
    if (pathDistance(x, z) < 2.6 || nearBrazier(x, z, 3.6)) continue
    broadleaf.push({
      x, y: terrainHeight(x, z) + 0.05, z, sx: s, sy: s * (0.92 + rand() * 0.2), sz: s,
      ry: rand() * 6.28, color: leafPalette[Math.floor(rand() * leafPalette.length)],
    })
  }
  guard = 0
  let leafCount = 0
  while (leafCount < 22 && guard < 5000) {
    guard++
    const x = -52 + rand() * 106
    const z = -34 + rand() * 90
    const d = coastDistance(x, z)
    if (d < 0.48 || d > 0.86) continue
    if (inCourtyardZone(x, z, 1.5)) continue
    if (Math.hypot(x - START.x, z - START.z) < 7) continue
    if (Math.hypot(x - LIGHTHOUSE.x, z - LIGHTHOUSE.z) < 9.5) continue
    if (pathDistance(x, z) < 4.0 || nearBrazier(x, z, 4.5)) continue
    if (slopeAt(x, z) < 0.8) continue
    const s = 0.78 + rand() * 0.42
    broadleaf.push({
      x, y: terrainHeight(x, z) + 0.05, z, sx: s, sy: s * (0.92 + rand() * 0.2), sz: s,
      ry: rand() * 6.28, color: leafPalette[Math.floor(rand() * leafPalette.length)],
    })
    leafCount++
  }
  const leafMesh = buildInstanced(makeBroadleafGeometry(), leafMat, broadleaf, { castShadow: true, colored: true })
  group.add(leafMesh)
  const bTrunkGeo = new THREE.CylinderGeometry(0.24, 0.48, 4.2, 7)
  bTrunkGeo.translate(0, 2.1, 0)
  group.add(buildInstanced(bTrunkGeo, trunkMat, broadleaf, { castShadow: true }))
  for (const b of broadleaf) colliders.circles.push({ x: b.x, z: b.z, r: 0.5 * b.sx, tag: 'tree' })

  // ------------------------------------------------------------- bushes
  const bushMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94, flatShading: true })
  const bushGeo = new THREE.IcosahedronGeometry(1, 1)
  {
    const p = bushGeo.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i)
      const k = 0.82 + fbm(x * 2.1 + 3, z * 2.1 + y, 2) * 0.42
      p.setXYZ(i, x * k, y * 0.72 * k, z * k)
    }
    bushGeo.computeVertexNormals()
  }
  const bushPalette = ['#4c6a3a', '#5b743a', '#737d3e', '#8a7a3d', '#646b36', '#9b6b36'].map((c) => new THREE.Color(c))
  const bushes = []
  guard = 0
  while (bushes.length < 105 && guard < 5000) {
    guard++
    const x = -42 + rand() * 92
    const z = -33 + rand() * 94
    const d = coastDistance(x, z)
    if (d < 0.4 || d > 0.9) continue
    if (inCourtyardZone(x, z, 0.7)) continue
    if (Math.hypot(x - START.x, z - START.z) < 2.6) continue
    if (Math.hypot(x - LIGHTHOUSE.x, z - LIGHTHOUSE.z) < 5.2) continue
    if (pathDistance(x, z) < 2.2 || nearBrazier(x, z, 2.2)) continue
    const h = terrainHeight(x, z)
    if (h < 12) continue
    const s = 0.45 + rand() * 0.58
    bushes.push({
      x, y: h + s * 0.28, z, sx: s * (0.85 + rand() * 0.4), sy: s * (0.8 + rand() * 0.3), sz: s,
      ry: rand() * 6.28, color: bushPalette[Math.floor(rand() * bushPalette.length)],
    })
  }
  group.add(buildInstanced(bushGeo, bushMat, bushes, { castShadow: true, colored: true }))

  // ------------------------------------------------------------- rocks
  const rockGeo = new THREE.IcosahedronGeometry(1, 1)
  {
    const p = rockGeo.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i)
      const n = fbm(x * 1.3 + 5.2, z * 1.3 + y * 1.7 - 2.1, 3)
      const k = 0.72 + n * 0.58
      p.setXYZ(i, x * k * 1.15, Math.max(y * k * 0.82, -0.55), z * k)
    }
    rockGeo.computeVertexNormals()
  }
  const rockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, metalness: 0.0, flatShading: true })
  const rockPalette = ['#8f887a', '#7c756a', '#9c9282', '#69655e', '#888373', '#7e7f6d'].map((c) => new THREE.Color(c))
  const rocks = []
  const curatedRocks = [
    [17.8, 35.0, 0.72], [22.2, 29.4, 0.92], [-8.6, 32.8, 0.62], [-14.8, 46.2, 0.95],
    [13.8, 46.0, 0.45], [24.6, 7.6, 0.85], [33.8, 19.0, 0.8], [36.6, 4.3, 0.66],
    [-32.0, 28.6, 1.25], [-20.5, 24.2, 0.58], [32.5, 28.5, 0.95], [-6.5, 48.2, 0.7],
    [44.0, 17.2, 0.75], [51.8, 11.2, 1.05], [39.2, 2.2, 0.6],
  ]
  for (const [x, z, s] of curatedRocks) {
    if (pathDistance(x, z) < 2.0 || nearBrazier(x, z, 2.2)) continue
    const h = terrainHeight(x, z)
    rocks.push({
      x, y: h + s * 0.16, z, sx: s * (0.9 + rand() * 0.3), sy: s * (0.74 + rand() * 0.28), sz: s,
      ry: rand() * 6.28, rx: (rand() - 0.5) * 0.35, rz: (rand() - 0.5) * 0.3,
      color: rockPalette[Math.floor(rand() * rockPalette.length)],
    })
    if (s > 0.55) colliders.circles.push({ x, z, r: s * 0.68, tag: 'rock' })
  }
  guard = 0
  let rockCount = 0
  while (rockCount < 190 && guard < 5000) {
    guard++
    const mode = rand()
    let x, z
    if (mode < 0.52) {
      // Around the cliff rim.
      const a = rand() * Math.PI * 2
      const d = 0.79 + rand() * 0.115
      x = Math.cos(a) * 66 * d
      z = 12 + Math.sin(a) * 71 * d
    } else if (mode < 0.86) {
      // Scattered on the promontory meadow.
      x = -52 + rand() * 106
      z = -32 + rand() * 88
      if (coastDistance(x, z) > 0.86) continue
    } else {
      // Mountain foothills.
      x = -120 + rand() * 240
      z = -38 - rand() * 125
      if (terrainHeight(x, z) < 12) continue
    }
    if (inCourtyardZone(x, z, 0.8)) continue
    if (Math.hypot(x - LIGHTHOUSE.x, z - LIGHTHOUSE.z) < 5.0) continue
    if (Math.hypot(x - START.x, z - START.z) < 3.2) continue
    if (pathDistance(x, z) < 2.2 || nearBrazier(x, z, 2.3)) continue
    const s = 0.28 + rand() * rand() * 1.45
    const h = terrainHeight(x, z)
    rocks.push({
      x, y: h + s * 0.14, z, sx: s * (0.85 + rand() * 0.45), sy: s * (0.7 + rand() * 0.35), sz: s * (0.85 + rand() * 0.3),
      ry: rand() * 6.28, rx: (rand() - 0.5) * 0.45, rz: (rand() - 0.5) * 0.45,
      color: rockPalette[Math.floor(rand() * rockPalette.length)],
    })
    if (h > 10 && s > 0.62 && coastDistance(x, z) < 0.85) colliders.circles.push({ x, z, r: s * 0.66, tag: 'rock' })
    rockCount++
  }
  group.add(buildInstanced(rockGeo, rockMat, rocks, { castShadow: true, colored: true }))

  // ------------------------------------------------------------- grass tufts
  const grassTex = makeGrassTexture()
  const grassMat = new THREE.MeshStandardMaterial({
    map: grassTex, alphaTest: 0.34, side: THREE.DoubleSide, roughness: 0.94, metalness: 0.0,
    color: 0xffffff,
  })
  const grassColors = ['#4d6b36', '#5a783d', '#6a8444', '#7f914d', '#90934f', '#a09656', '#49653a', '#737f42'].map((c) => new THREE.Color(c))
  const grassItems = []
  guard = 0
  while (grassItems.length < 3300 && guard < 22000) {
    guard++
    const x = -50 + rand() * 106
    const z = -28 + rand() * 88
    const d = coastDistance(x, z)
    if (d > 0.895) continue
    if (inCourtyardZone(x, z, 0.25)) continue
    if (Math.hypot(x - LIGHTHOUSE.x, z - LIGHTHOUSE.z) < 4.2) continue
    if (pathDistance(x, z) < 1.72) continue
    if (nearBrazier(x, z, 1.35)) continue
    const h = terrainHeight(x, z)
    if (h < 15) continue
    if (slopeAt(x, z) < 0.79) continue
    // Fine-scale patchiness keeps the meadow from looking uniformly sprinkled.
    const patch = fbm(x * 0.09 + 2.7, z * 0.09 - 4.2, 2)
    if (patch < 0.3 && rand() < 0.55) continue
    const s = 0.62 + rand() * 0.72
    grassItems.push({
      x, y: h - 0.035, z, sx: s * (0.8 + rand() * 0.45), sy: s * (0.65 + rand() * 0.75), sz: s,
      ry: rand() * 6.28, color: grassColors[Math.floor(rand() * grassColors.length)],
    })
  }
  const grassMesh = buildInstanced(makeCrossedPlanes(1.05, 0.92, 3), grassMat, grassItems, { castShadow: false, receiveShadow: true, colored: true })
  grassMesh.renderOrder = 2
  group.add(grassMesh)

  // ------------------------------------------------------------- wildflowers
  const flowerMat = new THREE.MeshStandardMaterial({
    map: makeFlowerTexture(), alphaTest: 0.36, side: THREE.DoubleSide, roughness: 0.9, color: 0xffffff,
  })
  const flowerColors = ['#fff1c7', '#ffd06a', '#ecd9ff', '#ffc09a', '#f7f4ea', '#ffd98e'].map((c) => new THREE.Color(c))
  const flowers = []
  guard = 0
  while (flowers.length < 430 && guard < 9000) {
    guard++
    const x = -36 + rand() * 82
    const z = -18 + rand() * 72
    if (coastDistance(x, z) > 0.84) continue
    if (inCourtyardZone(x, z, 0.5)) continue
    if (Math.hypot(x - LIGHTHOUSE.x, z - LIGHTHOUSE.z) < 4.6) continue
    if (pathDistance(x, z) < 1.85) continue
    if (nearBrazier(x, z, 1.5)) continue
    const h = terrainHeight(x, z)
    if (h < 17 || slopeAt(x, z) < 0.83) continue
    const s = 0.55 + rand() * 0.55
    flowers.push({
      x, y: h - 0.02, z, sx: s, sy: s * (0.85 + rand() * 0.4), sz: s, ry: rand() * 6.28,
      color: flowerColors[Math.floor(rand() * flowerColors.length)],
    })
  }
  const flowerMesh = buildInstanced(makeCrossedPlanes(0.72, 0.62, 2), flowerMat, flowers, { castShadow: false, receiveShadow: false, colored: true })
  flowerMesh.renderOrder = 3
  group.add(flowerMesh)

  // ------------------------------------------------------------- gulls
  const birdMat = new THREE.MeshStandardMaterial({ color: 0xe8e4da, roughness: 0.85, metalness: 0.0, side: THREE.DoubleSide })
  const wingGeo = new THREE.BufferGeometry()
  wingGeo.setAttribute('position', new THREE.Float32BufferAttribute([
    0, 0, 0.18, -1.45, 0.05, 0.05, -0.42, 0, -0.34,
    0, 0, 0.18, 0.42, 0, -0.34, 1.45, 0.05, 0.05,
  ], 3))
  wingGeo.computeVertexNormals()
  const bodyGeo = new THREE.ConeGeometry(0.12, 0.8, 5)
  bodyGeo.rotateX(-Math.PI / 2)
  const birds = []
  for (let i = 0; i < 11; i++) {
    const g = new THREE.Group()
    const left = new THREE.Mesh(wingGeo, birdMat)
    // Split the merged wing geometry into left and right by using two meshes with clipping planes is overkill;
    // instead build dedicated wings from simple planes.
    const wingShape = new THREE.BufferGeometry()
    wingShape.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.18, -1.5, 0.05, 0.02, -0.36, 0, -0.32], 3))
    wingShape.computeVertexNormals()
    const wingR = new THREE.BufferGeometry()
    wingR.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.18, 0.36, 0, -0.32, 1.5, 0.05, 0.02], 3))
    wingR.computeVertexNormals()
    const l = new THREE.Mesh(wingShape, birdMat)
    const r = new THREE.Mesh(wingR, birdMat)
    const body = new THREE.Mesh(bodyGeo, birdMat)
    body.scale.set(1, 0.8, 1.0)
    g.add(l, r, body)
    g.userData = {
      left: l, right: r,
      center: new THREE.Vector3(8 + (i % 4) * 11, 47 + (i % 3) * 6, 2 + (i % 5) * 8),
      radius: 24 + (i * 7.3) % 26, speed: 0.055 + (i % 5) * 0.012,
      phase: i * 1.31, flap: 3.4 + (i % 4) * 0.55, bob: 1.8 + (i % 3) * 0.8,
    }
    g.scale.setScalar(0.85 + (i % 3) * 0.24)
    birds.push(g)
    group.add(g)
  }
  // Remove unused helper geometry references (kept simple for clarity).
  wingGeo.dispose()

  function update(elapsed, params) {
    // Gulls circle the keep and the lighthouse; they disappear in heavy storm rain.
    const showBirds = params.rain < 0.75
    for (const bird of birds) {
      bird.visible = showBirds
      const u = bird.userData
      const a = u.phase + elapsed * u.speed
      bird.position.set(
        u.center.x + Math.cos(a) * u.radius,
        u.center.y + Math.sin(elapsed * 0.23 + u.phase) * u.bob,
        u.center.z + Math.sin(a) * u.radius * 0.72,
      )
      bird.rotation.y = Math.PI - a
      bird.rotation.z = Math.sin(elapsed * 0.23 + u.phase) * 0.16
      const flap = Math.sin(elapsed * u.flap + u.phase) * 0.48
      u.left.rotation.z = flap
      u.right.rotation.z = -flap
    }
  }

  return { group, update, pineCount: pines.length }
}
