import * as THREE from 'three'
import { FORTRESS_Y, groundHeight } from './terrain.js'
import { worldUVBox, blockUV, cylinderUV } from './materials.js'

const F = FORTRESS_Y

function addMesh(parent, geo, mat, x, y, z, cast = true) {
  const m = new THREE.Mesh(geo, mat)
  m.position.set(x, y, z)
  m.castShadow = cast
  m.receiveShadow = true
  parent.add(m)
  return m
}

function createCrate(mats, size) {
  const g = new THREE.Group()
  const body = addMesh(g, worldUVBox(size, size, size, 1.8, 0.13, 0.27), mats.wood, 0, size / 2, 0)
  const frame = 0.08
  // Corner iron straps.
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addMesh(g, new THREE.BoxGeometry(frame, size + 0.03, frame), mats.metal, sx * size * 0.47, size / 2, sz * size * 0.47)
    }
  }
  for (const sy of [0.14, 0.86]) {
    addMesh(g, new THREE.BoxGeometry(size + 0.02, frame, size + 0.02), mats.metal, 0, size * sy, 0)
  }
  return g
}

function createBarrel(mats) {
  const g = new THREE.Group()
  const body = addMesh(g, cylinderUV(new THREE.CylinderGeometry(0.36, 0.38, 1.02, 16, 1), 0.37, 1.02, 1.5), mats.wood, 0, 0.51, 0)
  body.scale.set(1, 1, 0.97)
  for (const y of [0.16, 0.5, 0.85]) {
    const hoop = addMesh(g, new THREE.CylinderGeometry(0.39, 0.39, 0.07, 16, 1, true), mats.metal, 0, y, 0)
    hoop.material = mats.metal
  }
  return g
}

function makeLanternPost(mats, x, z, height, glowSprites, colliders, withLight = false, lights = []) {
  const y = groundHeight(x, z)
  const g = new THREE.Group()
  g.position.set(x, y, z)

  addMesh(g, new THREE.CylinderGeometry(0.17, 0.25, 0.3, 8), mats.stoneDark, 0, 0.15, 0)
  addMesh(g, new THREE.CylinderGeometry(0.052, 0.075, height, 8), mats.ironDark, 0, 0.3 + height / 2, 0)
  // Decorative collar and arm.
  addMesh(g, new THREE.CylinderGeometry(0.085, 0.085, 0.1, 8), mats.ironDark, 0, 0.55, 0)
  addMesh(g, new THREE.CylinderGeometry(0.08, 0.08, 0.1, 8), mats.ironDark, 0, 0.3 + height - 0.1, 0)
  const arm = addMesh(g, new THREE.BoxGeometry(0.72, 0.055, 0.055), mats.ironDark, 0.3, 0.3 + height - 0.05, 0)
  // Diagonal brace.
  const brace = addMesh(g, new THREE.BoxGeometry(0.055, 0.6, 0.055), mats.ironDark, 0.15, 0.3 + height - 0.3, 0)
  brace.rotation.z = -0.85

  const lx = 0.58
  const ly = 0.3 + height - 0.36
  addMesh(g, new THREE.CylinderGeometry(0.012, 0.012, 0.16, 5), mats.ironDark, lx, ly + 0.2, 0, false)
  const cap = addMesh(g, new THREE.ConeGeometry(0.23, 0.16, 4), mats.ironDark, lx, ly + 0.15, 0, false)
  cap.rotation.y = Math.PI / 4
  addMesh(g, new THREE.BoxGeometry(0.22, 0.3, 0.22), mats.lanternGlass, lx, ly, 0, false)
  addMesh(g, new THREE.BoxGeometry(0.27, 0.045, 0.27), mats.ironDark, lx, ly - 0.17, 0, false)
  for (const [bx, bz] of [[-0.115, -0.115], [0.115, -0.115], [-0.115, 0.115], [0.115, 0.115]]) {
    addMesh(g, new THREE.BoxGeometry(0.025, 0.32, 0.025), mats.ironDark, lx + bx, ly, bz, false)
  }

  const glowMat = new THREE.SpriteMaterial({
    map: mats.textures.glowTex, color: 0xffb45a, transparent: true, opacity: 0.5,
    depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
  })
  const glow = new THREE.Sprite(glowMat)
  glow.position.set(lx, ly, 0)
  glow.scale.setScalar(2.9)
  glow.renderOrder = 7
  g.add(glow)
  glowSprites.push(glowMat)

  if (withLight) {
    const light = new THREE.PointLight(0xffac58, 0, 15, 1.9)
    light.position.set(lx * 0.6, ly + 0.2, 0.2)
    g.add(light)
    lights.push(light)
  }
  colliders.circles.push({ x, z, r: 0.22, tag: 'lantern' })
  return g
}

export function createProps(scene, mats, colliders) {
  const group = new THREE.Group()
  group.name = 'courtyard-props'
  scene.add(group)
  const glowSprites = []
  const lanternLights = []

  // ------------------------------------------------------------- stone well
  {
    const wellX = 1.5
    const wellZ = 2.4
    const y = F + 0.07
    const wg = new THREE.Group()
    wg.position.set(wellX, y, wellZ)
    // Extruded stone ring.
    const shape = new THREE.Shape()
    shape.absarc(0, 0, 1.34, 0, Math.PI * 2, false)
    const hole = new THREE.Path()
    hole.absarc(0, 0, 0.95, 0, Math.PI * 2, true)
    shape.holes.push(hole)
    const ringGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.98, bevelEnabled: false, curveSegments: 28 })
    ringGeo.rotateX(-Math.PI / 2)
    // After rotation the extrusion lies between y = -0.98 and 0; lift it onto the paving.
    blockUV(ringGeo, 3.0)
    addMesh(wg, ringGeo, mats.stone, 0, 1.0, 0)
    const rim = addMesh(wg, new THREE.TorusGeometry(1.14, 0.11, 8, 32), mats.stoneTrim, 0, 1.02, 0, false)
    rim.rotation.x = Math.PI / 2

    const waterMat = new THREE.MeshStandardMaterial({ color: 0x0b2029, roughness: 0.08, metalness: 0.2, emissive: 0x031018, emissiveIntensity: 0.6 })
    const water = new THREE.Mesh(new THREE.CircleGeometry(0.97, 28), waterMat)
    water.rotation.x = -Math.PI / 2
    water.position.y = 0.62
    wg.add(water)

    // Timber frame, little shingle roof, windlass and bucket.
    for (const sx of [-1, 1]) {
      addMesh(wg, worldUVBox(0.15, 2.45, 0.15, 1.8), mats.woodDark, sx * 1.2, 1.0 + 1.22, 0)
      const strut = addMesh(wg, worldUVBox(0.1, 0.9, 0.1, 1.8), mats.woodDark, sx * 1.02, 1.0 + 0.95, 0)
      strut.rotation.z = sx * 0.55
    }
    const beam = addMesh(wg, worldUVBox(2.9, 0.16, 0.18, 1.8), mats.woodDark, 0, 3.42, 0)
    // Two roof slopes.
    for (const sx of [-1, 1]) {
      const slope = addMesh(wg, worldUVBox(1.72, 0.11, 1.65, 2.0), mats.roof, sx * 0.69, 3.78, 0)
      slope.rotation.z = sx * 0.52
    }
    const ridge = addMesh(wg, worldUVBox(0.12, 0.12, 1.75, 1.6), mats.woodDark, 0, 4.22, 0)

    const windlass = addMesh(wg, new THREE.CylinderGeometry(0.09, 0.09, 2.45, 10), mats.wood, 0, 2.36, 0)
    windlass.rotation.z = Math.PI / 2
    // Crank.
    addMesh(wg, new THREE.BoxGeometry(0.06, 0.44, 0.06), mats.metal, 1.33, 2.16, 0.1)
    addMesh(wg, new THREE.BoxGeometry(0.06, 0.06, 0.3), mats.metal, 1.33, 1.94, 0.2)
    // Rope and bucket.
    const rope = addMesh(wg, new THREE.CylinderGeometry(0.022, 0.022, 1.0, 6), mats.woodDark, 0, 1.84, 0, false)
    rope.material = new THREE.MeshStandardMaterial({ color: 0x9c8963, roughness: 1 })
    const bucket = addMesh(wg, new THREE.CylinderGeometry(0.23, 0.18, 0.34, 12, 1, true), mats.wood, 0, 1.28, 0)
    bucket.material = new THREE.MeshStandardMaterial({ map: mats.wood.map, roughness: 0.85, side: THREE.DoubleSide })
    addMesh(wg, new THREE.TorusGeometry(0.22, 0.025, 6, 14), mats.metal, 0, 1.37, 0).rotation.x = Math.PI / 2
    addMesh(wg, new THREE.TorusGeometry(0.19, 0.025, 6, 14), mats.metal, 0, 1.16, 0).rotation.x = Math.PI / 2

    group.add(wg)
    colliders.circles.push({ x: wellX, z: wellZ, r: 1.58, tag: 'well' })
  }

  // ------------------------------------------------------------- crates & barrels
  {
    const c1 = createCrate(mats, 1.0)
    c1.position.set(-12.55, F + 0.09, 5.5)
    c1.rotation.y = 0.12
    group.add(c1)
    const c2 = createCrate(mats, 0.82)
    c2.position.set(-11.45, F + 0.09, 5.8)
    c2.rotation.y = -0.22
    group.add(c2)
    const c3 = createCrate(mats, 0.68)
    c3.position.set(-12.15, F + 1.07, 5.62)
    c3.rotation.y = 0.46
    group.add(c3)
    const c4 = createCrate(mats, 0.76)
    c4.position.set(-12.6, F + 0.09, 4.42)
    c4.rotation.y = -0.12
    group.add(c4)
    colliders.boxes.push({ minX: -13.25, maxX: -10.95, minZ: 3.95, maxZ: 6.35, tag: 'crates' })

    const barrels = [[12.45, 4.6, 0.0], [11.65, 5.3, 0.5], [13.05, 5.75, -0.3], [12.7, 3.4, 1.1]]
    for (const [bx, bz, a] of barrels) {
      const b = createBarrel(mats)
      b.position.set(bx, F + 0.07, bz)
      b.rotation.y = a
      group.add(b)
    }
    colliders.circles.push({ x: 12.4, z: 5.05, r: 1.28, tag: 'barrels' })
    colliders.circles.push({ x: 12.7, z: 3.4, r: 0.48, tag: 'barrel' })
  }

  // ------------------------------------------------------------- lantern posts
  const posts = [
    [-3.75, 15.2, 3.15, true],
    [3.75, 15.2, 3.15, false],
    [6.15, 27.9, 3.0, true],
    [13.9, 35.0, 2.95, false],
    [-5.3, -5.35, 3.15, false],
    [8.55, -6.35, 3.15, true],
    [43.3, 9.8, 2.95, false],
    [-20.1, -8.6, 2.82, false],
    [24.8, -2.0, 2.9, false],
    [-1.9, 45.1, 2.9, false],
  ]
  for (const [px, pz, h, light] of posts) {
    group.add(makeLanternPost(mats, px, pz, h, glowSprites, colliders, light, lanternLights))
  }

  // ------------------------------------------------------------- low benches by the well
  {
    for (const [bx, bz, ry] of [[-2.65, 3.0, 0.1], [4.45, 0.05, -0.25]]) {
      const bench = new THREE.Group()
      const y = groundHeight(bx, bz)
      addMesh(bench, worldUVBox(1.7, 0.13, 0.46, 1.7), mats.wood, 0, 0.52, 0)
      for (const sx of [-0.62, 0.62]) {
        addMesh(bench, worldUVBox(0.16, 0.52, 0.42, 1.5), mats.woodDark, sx, 0.26, 0)
      }
      bench.position.set(bx, y, bz)
      bench.rotation.y = ry
      group.add(bench)
      colliders.circles.push({ x: bx, z: bz, r: 0.7, tag: 'bench' })
    }
  }

  return { group, glowSprites, lanternLights }
}
