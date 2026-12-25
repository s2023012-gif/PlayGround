import * as THREE from 'three'
import { FORTRESS_Y } from './terrain.js'
import { worldUVBox, blockUV, cylinderUV } from './materials.js'

const F = FORTRESS_Y
const TILE = 3.4

function mesh(parent, geo, mat, { cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, mat)
  m.castShadow = cast
  m.receiveShadow = receive
  parent.add(m)
  return m
}

function box(parent, mats, w, h, d, x, yBottom, z, opts = {}) {
  const geo = worldUVBox(w, h, d, opts.tile || TILE, opts.ou || 0, opts.ov || 0)
  const m = mesh(parent, geo, opts.mat || mats.stone, opts)
  m.position.set(x, yBottom + h / 2, z)
  if (opts.ry) m.rotation.y = opts.ry
  return m
}

function addWindow(parent, mats, x, y, z, ry, w, h, variant = 'tall') {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mats[`window_${variant}`])
  m.position.set(x, y, z)
  m.rotation.y = ry
  m.receiveShadow = false
  parent.add(m)
  return m
}

function crenelLine(specs, x1, z1, x2, z2, yTop, thick, height = 1.12) {
  const len = Math.hypot(x2 - x1, z2 - z1)
  const alongX = Math.abs(x2 - x1) > Math.abs(z2 - z1)
  const n = Math.max(2, Math.round(len / 2.02))
  const step = len / n
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n
    specs.push({
      x: x1 + (x2 - x1) * t,
      y: yTop + height / 2,
      z: z1 + (z2 - z1) * t,
      sx: alongX ? step * 0.55 : thick,
      sy: height,
      sz: alongX ? thick : step * 0.55,
      ry: 0,
    })
  }
}

function towerMerlons(specs, tx, ty, tz, radius, n, baseY, ryOffset = 0, width = 0.95, depth = 0.58, height = 1.05) {
  for (let i = 0; i < n; i++) {
    const a = ryOffset + (i / n) * Math.PI * 2
    specs.push({
      x: tx + Math.sin(a) * radius,
      y: baseY + ty + height / 2,
      z: tz + Math.cos(a) * radius,
      sx: width,
      sy: height,
      sz: depth,
      ry: a,
    })
  }
}

/** Two-sided gabled roof with slate slopes, stone gable triangles and ridge cap. */
function createRoof(mats, w, d, h, overhang = 0.48, tile = 3.0) {
  const group = new THREE.Group()
  const W = w + overhang * 2
  const D = d + overhang * 2
  const drop = (overhang * h) / (d / 2)
  const yE = -drop
  const yR = h
  const slopeLen = Math.hypot(D / 2, h + drop)
  const positions = []
  const uvs = []
  const indices = []

  function quad(a, b, c, dd, uva, uvb, uvc, uvd) {
    const base = positions.length / 3
    positions.push(...a, ...b, ...c, ...dd)
    uvs.push(...uva, ...uvb, ...uvc, ...uvd)
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3)
  }
  const u0 = -W / 2 / tile
  const u1 = W / 2 / tile
  const vE = 0
  const vR = slopeLen / tile
  // Front (south, +z) slope: eave -> ridge.
  quad(
    [-W / 2, yE, D / 2], [W / 2, yE, D / 2], [W / 2, yR, 0], [-W / 2, yR, 0],
    [u0, vE], [u1, vE], [u1, vR], [u0, vR],
  )
  // Back (-z) slope: eave -> ridge.
  quad(
    [-W / 2, yE, -D / 2], [-W / 2, yR, 0], [W / 2, yR, 0], [W / 2, yE, -D / 2],
    [u0, vE], [u0, vR], [u1, vR], [u1, vE],
  )
  const roofGeo = new THREE.BufferGeometry()
  roofGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  roofGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  roofGeo.setIndex(indices)
  roofGeo.computeVertexNormals()
  mesh(group, roofGeo, mats.roof)

  // Gable triangles in stone at both ends.
  const gpos = []
  const guv = []
  const gidx = []
  function gable(x, flip) {
    const base = gpos.length / 3
    if (!flip) {
      gpos.push(x, 0, -d / 2, x, 0, d / 2, x, h - 0.02, 0)
      guv.push(-d / 2 / tile, 0, d / 2 / tile, 0, 0, (h - 0.02) / tile)
    } else {
      gpos.push(x, 0, d / 2, x, 0, -d / 2, x, h - 0.02, 0)
      guv.push(d / 2 / tile, 0, -d / 2 / tile, 0, 0, (h - 0.02) / tile)
    }
    gidx.push(base, base + 1, base + 2)
  }
  gable(-w / 2 + 0.03, false)
  gable(w / 2 - 0.03, true)
  const gableGeo = new THREE.BufferGeometry()
  gableGeo.setAttribute('position', new THREE.Float32BufferAttribute(gpos, 3))
  gableGeo.setAttribute('uv', new THREE.Float32BufferAttribute(guv, 2))
  gableGeo.setIndex(gidx)
  gableGeo.computeVertexNormals()
  mesh(group, gableGeo, mats.stone)

  // Ridge cap.
  const ridge = mesh(group, worldUVBox(W + 0.08, 0.22, 0.3, 2.2), mats.stoneDark)
  ridge.position.set(0, yR + 0.02, 0)
  return group
}

function addBanner(parent, mats, x, topY, z, ry, w = 1.25, h = 3.9) {
  const g = new THREE.Group()
  g.position.set(x, topY, z)
  g.rotation.y = ry
  const geo = new THREE.PlaneGeometry(w, h, 9, 24)
  geo.translate(0, -h / 2, 0)
  const m = new THREE.Mesh(geo, mats.banner)
  m.castShadow = true
  m.receiveShadow = true
  g.add(m)
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, w + 0.42, 8), mats.gold)
  rod.rotation.z = Math.PI / 2
  rod.position.y = 0.04
  rod.castShadow = true
  g.add(rod)
  for (const s of [-1, 1]) {
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), mats.gold)
    finial.position.set((s * (w + 0.42)) / 2, 0.04, 0)
    g.add(finial)
  }
  parent.add(g)
  return g
}

function addRoundTower(parent, mats, specs, colliders, opts) {
  const {
    x, z, r, height, baseY = F, flat = true, roofH = 6, windows = [], collider = true,
    nMerlons = null, balcony = false, finialFlag = false,
  } = opts
  const g = new THREE.Group()
  g.position.set(x, baseY, z)
  parent.add(g)

  const plinthH = 1.35
  const plinth = new THREE.Mesh(cylinderUV(new THREE.CylinderGeometry(r * 1.02, r * 1.14, plinthH, 28), r * 1.1, plinthH, TILE), mats.stone)
  plinth.position.y = plinthH / 2 - 0.35
  plinth.castShadow = true
  plinth.receiveShadow = true
  g.add(plinth)

  const shaftH = height - 1.1
  const shaft = new THREE.Mesh(cylinderUV(new THREE.CylinderGeometry(r * 0.97, r, shaftH, 30, 1, false), r, shaftH, TILE), mats.stone)
  shaft.position.y = 1.1 + shaftH / 2
  shaft.castShadow = true
  shaft.receiveShadow = true
  g.add(shaft)

  // Dressed stone string courses.
  for (const frac of [0.34, 0.66]) {
    const y = height * frac
    const rr = r * (1 - 0.03 * frac) + 0.055
    const ring = new THREE.Mesh(cylinderUV(new THREE.CylinderGeometry(rr, rr + 0.02, 0.22, 30), rr, 0.22, TILE), mats.stoneTrim)
    ring.position.y = y
    ring.castShadow = true
    ring.receiveShadow = true
    g.add(ring)
  }

  let topY = height
  if (flat) {
    // Corbel flare and battlement parapet.
    const corbel = new THREE.Mesh(cylinderUV(new THREE.CylinderGeometry(r + 0.36, r + 0.06, 1.15, 30), r + 0.2, 1.15, TILE), mats.stone)
    corbel.position.y = height - 0.62
    corbel.castShadow = true
    corbel.receiveShadow = true
    g.add(corbel)
    const parapet = new THREE.Mesh(cylinderUV(new THREE.CylinderGeometry(r + 0.36, r + 0.36, 1.08, 30, 1, true), r + 0.36, 1.08, TILE), mats.stone)
    parapet.position.y = height + 0.52
    parapet.castShadow = true
    parapet.receiveShadow = true
    g.add(parapet)
    const innerCap = new THREE.Mesh(new THREE.CylinderGeometry(r + 0.34, r + 0.34, 0.1, 30), mats.stoneDark)
    innerCap.position.y = height + 0.7
    innerCap.receiveShadow = true
    g.add(innerCap)
    const n = nMerlons || Math.round((2 * Math.PI * (r + 0.22)) / 1.95)
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2
      specs.push({
        x: x + Math.sin(a) * (r + 0.18), y: baseY + height + 1.06 + 0.57, z: z + Math.cos(a) * (r + 0.18),
        sx: 1.0, sy: 1.14, sz: 0.62, ry: a,
      })
    }
    topY = height + 2.2
  } else {
    // Eave ring and steep slate cone.
    const eave = new THREE.Mesh(cylinderUV(new THREE.CylinderGeometry(r + 0.55, r + 0.5, 0.28, 30), r + 0.5, 0.28, TILE), mats.stoneTrim)
    eave.position.y = height - 0.22
    eave.castShadow = true
    eave.receiveShadow = true
    g.add(eave)
    const roofGeo = new THREE.ConeGeometry(r + 0.56, roofH, 30, 1, true)
    const uv = roofGeo.attributes.uv
    const uRep = Math.round((2 * Math.PI * (r + 0.56)) / 3.0)
    const vRep = Math.round(Math.hypot(roofH, r + 0.56) / 3.0)
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * uRep, uv.getY(i) * vRep)
    const roof = new THREE.Mesh(roofGeo, mats.roof)
    roof.position.y = height - 0.1 + roofH / 2
    roof.castShadow = true
    roof.receiveShadow = true
    g.add(roof)
    const apexY = height - 0.1 + roofH
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 9), mats.gold)
    finial.position.y = apexY + 0.15
    finial.castShadow = true
    g.add(finial)
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 1.5, 8), mats.metal)
    rod.position.y = apexY + 0.95
    rod.castShadow = true
    g.add(rod)
    if (finialFlag) {
      const flagPole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, 4.6, 8), mats.metal)
      flagPole.position.y = apexY + 2.35
      flagPole.castShadow = true
      g.add(flagPole)
      const flagGeo = new THREE.PlaneGeometry(1.55, 0.9, 6, 6)
      flagGeo.translate(0.82, -0.1, 0)
      const flag = new THREE.Mesh(flagGeo, mats.banner)
      flag.position.set(0.03, apexY + 4.3, 0)
      flag.castShadow = true
      g.add(flag)
    }
    topY = apexY
  }

  if (balcony) {
    const by = height * 0.82
    const slab = new THREE.Mesh(cylinderUV(new THREE.CylinderGeometry(r + 1.05, r + 0.25, 0.55, 30), r + 0.8, 0.55, TILE), mats.stoneTrim)
    slab.position.y = by
    slab.castShadow = true
    slab.receiveShadow = true
    g.add(slab)
    const rail = new THREE.Mesh(new THREE.TorusGeometry(r + 0.95, 0.055, 8, 32), mats.metal)
    rail.rotation.x = Math.PI / 2
    rail.position.y = by + 0.95
    g.add(rail)
    const postCount = 14
    for (let i = 0; i < postCount; i++) {
      const a = (i / postCount) * Math.PI * 2
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.0, 6), mats.metal)
      post.position.set(Math.sin(a) * (r + 0.95), by + 0.45, Math.cos(a) * (r + 0.95))
      g.add(post)
    }
  }

  for (const w of windows) {
    const frac = w.y / height
    const rad = r * (1 - 0.03 * frac) + 0.06
    addWindow(g, mats, Math.sin(w.angle) * rad, w.y, Math.cos(w.angle) * rad, w.angle, w.w || 1.1, w.h || 2.1, w.variant || 'tall')
  }

  if (collider) colliders.circles.push({ x, z, r: r + 0.36 })
  return { group: g, topWorldY: baseY + topY }
}

function addButtress(parent, mats, x, yBottom, z, w, height, depth, facing = 'z') {
  const g = new THREE.Group()
  // Stepped cap gives a dressed-stone silhouette.
  box(g, mats, w, height * 0.64, depth, 0, 0, 0, { mat: mats.stone })
  box(g, mats, w * 0.88, height * 0.26, depth * 0.82, 0, height * 0.64, -depth * 0.09, { mat: mats.stone })
  box(g, mats, w * 0.72, height * 0.12, depth * 0.62, 0, height * 0.9, -depth * 0.19, { mat: mats.stoneTrim })
  g.position.set(x, yBottom, z)
  parent.add(g)
  return g
}

export function createFortress(scene, mats, colliders) {
  const group = new THREE.Group()
  group.name = 'fortress'
  scene.add(group)
  const merlons = []
  const banners = []

  // ---------------------------------------------------------------- outer walls
  // Courtyard interior: x [-14.9, 14.9], z [-18.1, 10.0]
  const frontZ = 10.8
  const frontTop = F + 8.4
  box(group, mats, 10.3, 8.4, 2.7, -10.55, F, frontZ)
  box(group, mats, 10.3, 8.4, 2.7, 10.55, F, frontZ)
  crenelLine(merlons, -15.4, frontZ, -5.5, frontZ, frontTop, 2.38)
  crenelLine(merlons, 5.5, frontZ, 15.4, frontZ, frontTop, 2.38)

  const eastX = 15.25
  const sideTop = F + 8.85
  for (const sx of [-1, 1]) {
    box(group, mats, 2.6, 8.85, 29.3, sx * eastX, F, -3.75)
    crenelLine(merlons, sx * eastX, -18.3, sx * eastX, 10.8, sideTop, 2.3)
  }
  const rearZ = -18.35
  const rearTop = F + 9.1
  box(group, mats, 30.5, 9.1, 2.65, 0, F, rearZ)
  crenelLine(merlons, -15.2, rearZ, 15.2, rearZ, rearTop, 2.32)

  // Wall-walk string course just below the battlements.
  for (const sx of [-1, 1]) {
    box(group, mats, 0.28, 0.3, 29.0, sx * (eastX + 1.36), sideTop - 1.35, -3.75, { mat: mats.stoneTrim })
  }
  box(group, mats, 10.1, 0.28, 0.28, -10.55, frontTop - 1.35, frontZ + 1.4, { mat: mats.stoneTrim })
  box(group, mats, 10.1, 0.28, 0.28, 10.55, frontTop - 1.35, frontZ + 1.4, { mat: mats.stoneTrim })

  // Buttresses and arrow loops enliven the outer curtain.
  const frontButtressX = [-13.4, -9.2, 9.2, 13.4]
  for (const bx of frontButtressX) {
    addButtress(group, mats, bx, F, frontZ + 1.55, 1.0, 7.6, 0.75)
  }
  for (const sx of [-1, 1]) {
    for (const bz of [-14.8, -7.2, 0.5, 7.2]) {
      const b = addButtress(group, mats, sx * (eastX + 1.5), F, bz, 1.0, 7.8, 0.75)
      b.rotation.y = Math.PI / 2
    }
    for (const az of [-11.5, -2.5, 5.0]) {
      const slit = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 1.25), mats.ironDark)
      slit.position.set(sx * (eastX + 1.31), F + 4.6, az)
      slit.rotation.y = sx * (Math.PI / 2)
      group.add(slit)
    }
  }
  for (const ax of [-11.3, -7.2, 7.2, 11.3]) {
    const slit = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 1.25), mats.ironDark)
    slit.position.set(ax, F + 4.6, frontZ + 1.36)
    group.add(slit)
  }
  for (const ax of [-10.2, 10.2]) addButtress(group, mats, ax, F, rearZ - 1.5, 1.1, 8.6, 0.9)

  // Colliders: outer curtain, with a gate gap from x -2.12 to 2.12.
  colliders.boxes.push(
    { minX: -16.8, maxX: -2.12, minZ: 9.0, maxZ: 12.65, tag: 'wall-front-l' },
    { minX: 2.12, maxX: 16.8, minZ: 9.0, maxZ: 12.65, tag: 'wall-front-r' },
    { minX: -16.8, maxX: -13.9, minZ: -19.9, maxZ: 12.65, tag: 'wall-west' },
    { minX: 13.9, maxX: 16.8, minZ: -19.9, maxZ: 12.65, tag: 'wall-east' },
    { minX: -16.8, maxX: 16.8, minZ: -19.95, maxZ: -17.0, tag: 'wall-rear' },
  )

  // ---------------------------------------------------------------- gatehouse
  const gateZ = 9.05
  const gateDepth = 3.5
  const gateTop = F + 13.4
  const gateHalfW = 2.12
  const gateSpring = F + 4.85
  const gateApex = F + 7.62
  {
    const shape = new THREE.Shape()
    shape.moveTo(-5.25, F)
    shape.lineTo(5.25, F)
    shape.lineTo(5.25, gateTop)
    shape.lineTo(-5.25, gateTop)
    shape.closePath()
    const hole = new THREE.Path()
    hole.moveTo(gateHalfW, F)
    hole.lineTo(gateHalfW, gateSpring)
    hole.quadraticCurveTo(gateHalfW + 0.03, F + 6.7, 0, gateApex)
    hole.quadraticCurveTo(-gateHalfW - 0.03, F + 6.7, -gateHalfW, gateSpring)
    hole.lineTo(-gateHalfW, F)
    hole.closePath()
    shape.holes.push(hole)
    const geo = new THREE.ExtrudeGeometry(shape, { depth: gateDepth, bevelEnabled: false, curveSegments: 20 })
    blockUV(geo, TILE, 0.17, 0.38)
    const gate = mesh(group, geo, mats.stone)
    gate.position.z = gateZ
    // The extruded inset faces use raw shape coordinates; the world-space material looks right
    // once translated, and the stone texture tiles across the face.

    // Arch ring, front and rear.
    for (const faceZ of [gateZ + gateDepth + 0.025, gateZ - 0.025]) {
      const pts = [
        new THREE.Vector3(2.34, F, faceZ),
        new THREE.Vector3(2.33, F + 4.9, faceZ),
        new THREE.Vector3(2.24, F + 5.8, faceZ),
        new THREE.Vector3(1.92, F + 6.55, faceZ),
        new THREE.Vector3(1.22, F + 7.18, faceZ),
        new THREE.Vector3(0, F + 7.72, faceZ),
        new THREE.Vector3(-1.22, F + 7.18, faceZ),
        new THREE.Vector3(-1.92, F + 6.55, faceZ),
        new THREE.Vector3(-2.24, F + 5.8, faceZ),
        new THREE.Vector3(-2.33, F + 4.9, faceZ),
        new THREE.Vector3(-2.34, F, faceZ),
      ]
      const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal', 0.35)
      const tube = mesh(group, new THREE.TubeGeometry(curve, 56, 0.17, 8, false), mats.stoneTrim)
      tube.receiveShadow = true
    }
    // Keystone.
    box(group, mats, 0.52, 0.85, 0.42, 0, F + 7.42, gateZ + gateDepth + 0.06, { mat: mats.stoneTrim, tile: 2.2 })
    // Impost blocks where the arch springs.
    for (const sx of [-1, 1]) {
      box(group, mats, 0.34, 0.36, 0.5, sx * 2.02, F + 4.66, gateZ + gateDepth + 0.06, { mat: mats.stoneTrim, tile: 2.0 })
    }
  }
  // Battlements across the gatehouse top.
  crenelLine(merlons, -3.15, 13.05, 3.15, 13.05, gateTop, 0.85, 1.1)
  crenelLine(merlons, -3.15, 8.7, 3.15, 8.7, gateTop, 0.85, 1.1)
  box(group, mats, 10.5, 0.28, 4.2, 0, gateTop - 1.15, 10.8, { mat: mats.stoneTrim })

  // Raised iron portcullis.
  {
    const port = new THREE.Group()
    port.position.set(0, F + 6.08, gateZ + gateDepth - 0.35)
    for (let i = -3; i <= 3; i++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.35, 0.07), mats.metal)
      bar.position.x = i * 0.58
      bar.castShadow = true
      port.add(bar)
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.24, 6), mats.metal)
      spike.rotation.x = Math.PI
      spike.position.set(i * 0.58, -0.78, 0)
      port.add(spike)
    }
    for (const y of [-0.35, 0.3]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(3.65, 0.075, 0.075), mats.metal)
      bar.position.y = y
      port.add(bar)
    }
    group.add(port)
  }

  // Heavy oak doors swung open against the outer face.
  {
    const doorW = 2.0
    const doorH = 6.0
    for (const sx of [-1, 1]) {
      const pivot = new THREE.Group()
      pivot.position.set(sx * 2.12, F + 0.03, gateZ + gateDepth + 0.34)
      pivot.rotation.y = sx * 1.42
      const leaf = mesh(pivot, worldUVBox(doorW, doorH, 0.16, 2.4, 0.12, 0.1), mats.woodDark)
      leaf.position.set(-sx * doorW / 2, doorH / 2, 0)
      for (const y of [doorH * 0.2, doorH * 0.55, doorH * 0.88]) {
        const strap = new THREE.Mesh(new THREE.BoxGeometry(doorW * 0.94, 0.13, 0.045), mats.metal)
        strap.position.set(-sx * doorW / 2, y, 0.095)
        pivot.add(strap)
      }
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.035, 8, 18), mats.metal)
      ring.position.set(-sx * doorW * 0.82, doorH * 0.46, 0.12)
      pivot.add(ring)
      group.add(pivot)
    }
  }
  // Hinged banner over the gate arch.
  {
    const b = new THREE.Group()
    b.position.set(0, gateTop - 0.55, gateZ + gateDepth + 0.08)
    const w = 1.65
    const h = 3.2
    const geo = new THREE.PlaneGeometry(w, h, 8, 20)
    geo.translate(0, -h / 2, 0)
    const bm = new THREE.Mesh(geo, mats.banner)
    bm.castShadow = true
    b.add(bm)
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, w + 0.36, 8), mats.gold)
    rod.rotation.z = Math.PI / 2
    rod.position.y = 0.04
    b.add(rod)
    group.add(b)
    banners.push(b)
  }

  // Twin gate towers.
  addRoundTower(group, mats, merlons, colliders, {
    x: -5.58, z: 11.15, r: 2.15, height: 14.0, flat: true,
    windows: [
      { angle: -0.5, y: 5.0, w: 0.8, h: 1.6, variant: 'small' },
      { angle: -0.45, y: 9.4, w: 0.85, h: 1.8, variant: 'small' },
      { angle: 0.5, y: 7.0, w: 0.7, h: 1.4, variant: 'small' },
    ],
  })
  addRoundTower(group, mats, merlons, colliders, {
    x: 5.58, z: 11.15, r: 2.15, height: 14.0, flat: true,
    windows: [
      { angle: 0.5, y: 5.0, w: 0.8, h: 1.6, variant: 'small' },
      { angle: 0.45, y: 9.4, w: 0.85, h: 1.8, variant: 'small' },
      { angle: -0.5, y: 7.0, w: 0.7, h: 1.4, variant: 'small' },
    ],
  })

  // ---------------------------------------------------------------- corner towers
  // Front-left and front-right, flat battlemented.
  addRoundTower(group, mats, merlons, colliders, {
    x: -15.25, z: 10.6, r: 3.0, height: 12.3, flat: true,
    windows: [
      { angle: -0.65, y: 6.0, w: 1.0, h: 2.0 },
      { angle: -0.6, y: 9.5, w: 0.9, h: 1.7, variant: 'small' },
      { angle: 0.7, y: 8.6, w: 0.9, h: 1.7, variant: 'small' },
      { angle: 2.2, y: 6.6, w: 0.9, h: 1.8 },
    ],
  })
  addRoundTower(group, mats, merlons, colliders, {
    x: 15.25, z: 10.6, r: 3.0, height: 12.3, flat: true,
    windows: [
      { angle: 0.6, y: 6.0, w: 1.0, h: 2.0 },
      { angle: 0.55, y: 9.5, w: 0.9, h: 1.7, variant: 'small' },
      { angle: -0.7, y: 8.6, w: 0.9, h: 1.7, variant: 'small' },
      { angle: 2.0, y: 6.6, w: 0.9, h: 1.8 },
    ],
  })

  // Rear-left tower with a slate cone.
  addRoundTower(group, mats, merlons, colliders, {
    x: -15.25, z: -18.5, r: 3.25, height: 16.6, flat: false, roofH: 6.6,
    windows: [
      { angle: 0.4, y: 6.4, w: 1.0, h: 2.1 },
      { angle: 0.25, y: 11.2, w: 0.9, h: 1.9 },
      { angle: 1.8, y: 8.0, w: 1.0, h: 2.0 },
    ],
  })

  // The Grand Watch (clock tower), as tall as the keep roof and then some.
  const clockTower = addRoundTower(group, mats, merlons, colliders, {
    x: 14.45, z: -18.7, r: 3.85, height: 23.2, flat: false, roofH: 8.4, balcony: true, finialFlag: true,
    windows: [
      { angle: -0.35, y: 6.5, w: 1.05, h: 2.2 },
      { angle: -0.35, y: 12.0, w: 1.05, h: 2.2 },
      { angle: 0.85, y: 9.0, w: 1.0, h: 2.0 },
      { angle: -1.5, y: 14.6, w: 1.0, h: 2.0 },
    ],
  })
  // Illuminated clock dial set into the tower facing the approach.
  {
    const clockAngle = -0.34
    const clockRadius = 1.42
    const rad = 3.85 * (1 - 0.03 * (16.9 / 23.2)) + 0.075
    const disc = new THREE.Mesh(new THREE.CircleGeometry(clockRadius, 48), mats.clock)
    disc.position.set(14.45 + Math.sin(clockAngle) * rad, F + 16.9, -18.7 + Math.cos(clockAngle) * rad)
    disc.rotation.y = clockAngle
    group.add(disc)
  }

  // ---------------------------------------------------------------- keep
  const keep = { x: -7.7, z: -11.9, w: 11.8, d: 8.6 }
  const keepTop = F + 18.2
  box(group, mats, keep.w, 18.2, keep.d, keep.x, F, keep.z)
  // Dressed plinth and string courses.
  box(group, mats, keep.w + 0.45, 1.1, keep.d + 0.45, keep.x, F - 0.02, keep.z, { mat: mats.stoneDark })
  for (const yy of [F + 11.5, keepTop - 0.55]) {
    box(group, mats, keep.w + 0.34, 0.32, keep.d + 0.34, keep.x, yy, keep.z, { mat: mats.stoneTrim })
  }
  // Buttresses on the front corners.
  for (const bx of [keep.x - 5.35, keep.x + 5.35]) {
    addButtress(group, mats, bx, F, keep.z + keep.d / 2 + 0.36, 0.95, 15.8, 0.7)
  }
  // The keep's slate roof, set back a little above the cornice.
  const keepRoof = createRoof(mats, keep.w, keep.d, 6.05, 0.52)
  keepRoof.position.set(keep.x, keepTop + 0.06, keep.z)
  group.add(keepRoof)
  // Chimneys rising through the roof.
  for (const [cx, cz, topY] of [[keep.x - 3.1, keep.z + 0.5, keepTop + 8.2], [keep.x + 2.7, keep.z - 0.4, keepTop + 7.8]]) {
    box(group, mats, 1.05, 4.0, 1.05, cx, topY, cz, { mat: mats.stone, tile: 2.4 })
    box(group, mats, 1.34, 0.3, 1.34, cx, topY + 4.0, cz, { mat: mats.stoneTrim, tile: 2.0 })
    const pot = new THREE.Mesh(cylinderUV(new THREE.CylinderGeometry(0.25, 0.3, 0.7, 10), 0.3, 0.7, 1.2), mats.stoneDark)
    pot.position.set(cx, topY + 4.6, cz)
    pot.castShadow = true
    group.add(pot)
  }
  // Keep facade: door, tall windows, shield banners.
  const kFront = keep.z + keep.d / 2
  {
    const doorW = 2.45
    const doorH = 3.65
    box(group, mats, doorW, doorH, 0.16, keep.x, F + 0.08, kFront - 0.02, { mat: mats.woodDark, tile: 2.2, ou: 0.3 })
    for (const yy of [F + 0.8, F + 1.95, F + 3.1]) {
      box(group, mats, doorW * 0.94, 0.12, 0.06, keep.x, yy, kFront + 0.075, { mat: mats.metal, tile: 1.5 })
    }
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.035, 8, 18), mats.metal)
    ring.position.set(keep.x - 0.38, F + 1.85, kFront + 0.12)
    group.add(ring)
    // Stone door surround.
    for (const s of [-1, 1]) {
      box(group, mats, 0.42, 4.2, 0.36, keep.x + s * 1.44, F + 0.05, kFront + 0.13, { mat: mats.stoneTrim, tile: 2.3 })
    }
    box(group, mats, 3.3, 0.42, 0.42, keep.x, F + 4.16, kFront + 0.16, { mat: mats.stoneTrim, tile: 2.3 })
    box(group, mats, 3.78, 0.24, 0.5, keep.x, F + 4.58, kFront + 0.17, { mat: mats.stoneTrim, tile: 2.3 })
    // Small pediment above the door.
    const ped = new THREE.Shape()
    ped.moveTo(-1.7, 0)
    ped.lineTo(1.7, 0)
    ped.lineTo(0, 0.95)
    ped.closePath()
    const pedGeo = new THREE.ExtrudeGeometry(ped, { depth: 0.3, bevelEnabled: false })
    blockUV(pedGeo, 2.4)
    const pedM = mesh(group, pedGeo, mats.stoneTrim)
    pedM.position.set(keep.x, F + 4.82, kFront + 0.05)

    // Windows: two rows on the south face and a few on the flanks.
    addWindow(group, mats, keep.x - 3.25, F + 7.25, kFront + 0.07, 0, 1.48, 3.25, 'tall')
    addWindow(group, mats, keep.x + 3.25, F + 7.25, kFront + 0.07, 0, 1.48, 3.25, 'tall')
    addWindow(group, mats, keep.x - 3.25, F + 14.55, kFront + 0.07, 0, 1.24, 2.7, 'tall')
    addWindow(group, mats, keep.x + 3.25, F + 14.55, kFront + 0.07, 0, 1.24, 2.7, 'tall')
    // Heraldic banners on the keep front.
    for (const off of [-1.78, 0, 1.78]) {
      addBanner(group, mats, keep.x + off, F + 17.15, kFront + 0.22, 0, 1.22, 3.85)
    }
    // East flank faces the courtyard.
    for (const [yy, zz] of [[F + 7.4, -13.2], [F + 7.4, -10.5], [F + 14.7, -12.0]]) {
      addWindow(group, mats, keep.x + keep.w / 2 + 0.06, yy, zz, Math.PI / 2, 1.3, 2.9, 'tall')
    }
    // West flank catches the sunset.
    for (const [yy, zz] of [[F + 7.4, -13.2], [F + 7.4, -10.5], [F + 14.6, -12.0]]) {
      addWindow(group, mats, keep.x - keep.w / 2 - 0.06, yy, zz, -Math.PI / 2, 1.35, 3.0, 'tall')
    }
  }
  colliders.boxes.push({ minX: -13.92, maxX: -1.48, minZ: -16.52, maxZ: -7.28, tag: 'keep' })

  // ---------------------------------------------------------------- great hall
  const hall = { x: 6.95, z: -12.9, w: 11.0, d: 8.4 }
  const hallTop = F + 11.4
  box(group, mats, hall.w, 11.4, hall.d, hall.x, F, hall.z)
  box(group, mats, hall.w + 0.4, 0.85, hall.d + 0.4, hall.x, F - 0.02, hall.z, { mat: mats.stoneDark })
  box(group, mats, hall.w + 0.28, 0.28, hall.d + 0.28, hall.x, hallTop - 0.6, hall.z, { mat: mats.stoneTrim })
  // Buttresses between the windows on the courtyard front.
  const hFront = hall.z + hall.d / 2
  for (const bx of [hall.x - 4.7, hall.x - 1.62, hall.x + 1.62, hall.x + 4.7]) {
    addButtress(group, mats, bx, F, hFront + 0.36, 0.72, 9.3, 0.62)
  }
  const hallRoof = createRoof(mats, hall.w, hall.d, 6.35, 0.52)
  hallRoof.position.set(hall.x, hallTop + 0.06, hall.z)
  group.add(hallRoof)
  // A slender stone flèche on the ridge.
  box(group, mats, 1.0, 2.15, 1.0, hall.x, hallTop + 5.1, hall.z, { mat: mats.stoneTrim, tile: 2.2 })
  {
    const spireGeo = new THREE.ConeGeometry(0.68, 2.85, 8, 1, true)
    const uv = spireGeo.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 2, uv.getY(i) * 2)
    const spire = mesh(group, spireGeo, mats.roof)
    spire.position.set(hall.x, hallTop + 7.25 + 1.42, hall.z)
    const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.25, 0.07), mats.gold)
    crossV.position.set(hall.x, hallTop + 7.25 + 3.1, hall.z)
    group.add(crossV)
    const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.62), mats.gold)
    crossH.position.set(hall.x, hallTop + 7.25 + 3.3, hall.z)
    group.add(crossH)
  }
  // Tall gothic windows and the great door.
  addWindow(group, mats, hall.x - 3.25, F + 6.35, hFront + 0.07, 0, 1.72, 4.95, 'tall')
  addWindow(group, mats, hall.x + 3.25, F + 6.35, hFront + 0.07, 0, 1.72, 4.95, 'tall')
  {
    box(group, mats, 2.2, 3.85, 0.16, hall.x, F + 0.18, hFront + 0.02, { mat: mats.woodDark, tile: 2.2, ou: 0.45 })
    // Carved door panels and iron strapwork.
    for (const yy of [F + 0.9, F + 2.1, F + 3.25]) {
      box(group, mats, 2.04, 0.11, 0.06, hall.x, yy, hFront + 0.11, { mat: mats.metal, tile: 1.5 })
    }
    for (const s of [-1, 1]) {
      box(group, mats, 0.44, 4.05, 0.36, hall.x + s * 1.34, F + 0.1, hFront + 0.15, { mat: mats.stoneTrim, tile: 2.3 })
    }
    // Pointed wooden tympanum.
    const tym = new THREE.Shape()
    tym.moveTo(-1.1, 0)
    tym.lineTo(1.1, 0)
    tym.quadraticCurveTo(0.6, 0.75, 0, 1.05)
    tym.quadraticCurveTo(-0.6, 0.75, -1.1, 0)
    const tymGeo = new THREE.ExtrudeGeometry(tym, { depth: 0.14, bevelEnabled: false })
    blockUV(tymGeo, 2.2)
    const tymM = mesh(group, tymGeo, mats.woodDark)
    tymM.position.set(hall.x, F + 4.02, hFront + 0.02)
    const rule = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.09), mats.gold)
    rule.position.set(hall.x, F + 4.85, hFront + 0.18)
    group.add(rule)
    // Stone steps.
    box(group, mats, 3.5, 0.2, 1.25, hall.x, F + 0.06, hFront + 0.72, { mat: mats.stoneTrim, tile: 2.0 })
    box(group, mats, 2.75, 0.18, 0.7, hall.x, F + 0.26, hFront + 0.37, { mat: mats.stoneTrim, tile: 2.0 })
  }
  // Gable windows on east and west ends.
  addWindow(group, mats, hall.x - hall.w / 2 - 0.06, hallTop + 2.3, hall.z, -Math.PI / 2, 1.15, 2.15, 'tall')
  addWindow(group, mats, hall.x + hall.w / 2 + 0.06, hallTop + 2.3, hall.z, Math.PI / 2, 1.15, 2.15, 'tall')
  // Side windows facing the outer east lane.
  addWindow(group, mats, hall.x + hall.w / 2 + 0.06, F + 6.0, hall.z - 1.4, Math.PI / 2, 1.4, 3.4, 'tall')
  addWindow(group, mats, hall.x + hall.w / 2 + 0.06, F + 6.0, hall.z + 1.5, Math.PI / 2, 1.4, 3.4, 'tall')
  colliders.boxes.push({ minX: 1.2, maxX: 12.72, minZ: -17.4, maxZ: -8.4, tag: 'hall' })

  // ---------------------------------------------------------------- battlements instanced
  {
    const geo = worldUVBox(1, 1, 1, 2.7)
    const inst = new THREE.InstancedMesh(geo, mats.stone, merlons.length)
    const dummy = new THREE.Object3D()
    merlons.forEach((m, i) => {
      dummy.position.set(m.x, m.y, m.z)
      dummy.rotation.set(0, m.ry, 0)
      dummy.scale.set(m.sx, m.sy, m.sz)
      dummy.updateMatrix()
      inst.setMatrixAt(i, dummy.matrix)
    })
    inst.instanceMatrix.needsUpdate = true
    inst.castShadow = true
    inst.receiveShadow = true
    group.add(inst)
  }

  return { group, banners, clockTower }
}
