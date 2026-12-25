import * as THREE from 'three'
import { groundHeight } from './terrain.js'
import { flameVertex, flameFragment, pillarVertex, pillarFragment } from './shaders.js'
import { cylinderUV } from './materials.js'

export const BRAZIER_DEFS = [
  { id: 'wayfarer', label: "Wayfarer's Rest", hint: 'Beside the old approach trail', x: 4.4, z: 33.6 },
  { id: 'courtyard', label: 'Courtyard Hearth', hint: 'Inside the gatehouse', x: -8.4, z: 2.6 },
  { id: 'westwalk', label: 'West Walk', hint: 'Outside the western curtain wall', x: -21.2, z: -4.2 },
  { id: 'seaward', label: 'Seaward Watch', hint: 'On the east meadow, toward the light', x: 27.6, z: 0.8 },
  { id: 'lantern', label: 'Lantern Point', hint: 'Above the path to the lighthouse', x: 41.2, z: 13.1 },
]

function makeBrazier(def, index, mats, colliders) {
  const y = groundHeight(def.x, def.z)
  const group = new THREE.Group()
  group.position.set(def.x, y, def.z)

  const stoneMat = mats.stoneTrim
  // Octagonal plinth.
  const plinthGeo = cylinderUV(new THREE.CylinderGeometry(0.86, 1.02, 0.26, 8), 0.95, 0.26, 2.2)
  const plinth = new THREE.Mesh(plinthGeo, mats.stone)
  plinth.position.y = 0.13
  plinth.castShadow = true
  plinth.receiveShadow = true
  group.add(plinth)

  const step2 = new THREE.Mesh(cylinderUV(new THREE.CylinderGeometry(0.62, 0.74, 0.2, 8), 0.7, 0.2, 2.0), stoneMat)
  step2.position.y = 0.36
  step2.castShadow = true
  step2.receiveShadow = true
  group.add(step2)

  // Carved column.
  const column = new THREE.Mesh(cylinderUV(new THREE.CylinderGeometry(0.34, 0.44, 0.82, 10), 0.4, 0.82, 2.2), mats.stone)
  column.position.y = 0.87
  column.castShadow = true
  column.receiveShadow = true
  group.add(column)

  const collar = new THREE.Mesh(cylinderUV(new THREE.CylinderGeometry(0.52, 0.4, 0.16, 12), 0.46, 0.16, 2.0), stoneMat)
  collar.position.y = 1.31
  collar.castShadow = true
  group.add(collar)

  // Bronze fire bowl (lathed profile with a thick lip).
  const profile = [
    new THREE.Vector2(0.34, 0.0),
    new THREE.Vector2(0.62, 0.1),
    new THREE.Vector2(0.82, 0.3),
    new THREE.Vector2(0.9, 0.44),
    new THREE.Vector2(0.79, 0.46),
    new THREE.Vector2(0.68, 0.27),
    new THREE.Vector2(0.36, 0.16),
    new THREE.Vector2(0.03, 0.13),
  ]
  const bowlGeo = new THREE.LatheGeometry(profile, 20)
  const bowl = new THREE.Mesh(bowlGeo, mats.bronze)
  bowl.position.y = 1.36
  bowl.castShadow = true
  bowl.receiveShadow = true
  group.add(bowl)

  // A dark coal bed that catches fire when kindled.
  const coalGeo = new THREE.IcosahedronGeometry(0.15, 0)
  const coalMat = mats.coal.clone()
  const coals = new THREE.Group()
  const coalRand = []
  for (let i = 0; i < 9; i++) {
    const a = i * 2.399 + index
    const r = 0.12 + ((i * 37) % 10) * 0.03
    const m = new THREE.Mesh(coalGeo, coalMat)
    m.position.set(Math.sin(a) * r, 1.68 + (i % 3) * 0.035, Math.cos(a) * r)
    m.scale.setScalar(0.78 + (i % 4) * 0.13)
    m.rotation.set(i * 1.1, a, i * 0.7)
    coals.add(m)
  }
  group.add(coals)

  // Crossed flame planes, only visible once lit.
  const flameUniforms = {
    uTime: { value: 0 },
    uGrow: { value: 0 },
    uSeed: { value: index * 3.17 + 0.4 },
  }
  const flameMat = new THREE.ShaderMaterial({
    uniforms: flameUniforms, vertexShader: flameVertex, fragmentShader: flameFragment,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  })
  const flameGroup = new THREE.Group()
  flameGroup.position.y = 1.72
  const fw = 1.65
  const fh = 2.25
  for (let i = 0; i < 2; i++) {
    const fgeo = new THREE.PlaneGeometry(fw, fh, 1, 10)
    fgeo.translate(0, fh / 2, 0)
    const fm = new THREE.Mesh(fgeo, flameMat)
    fm.rotation.y = i * (Math.PI / 2)
    fm.renderOrder = 8
    fm.frustumCulled = false
    flameGroup.add(fm)
  }
  flameGroup.visible = false
  group.add(flameGroup)

  // Soft halo.
  const glowMat = new THREE.SpriteMaterial({
    map: mats.textures.glowTex, color: 0xffb060, transparent: true, opacity: 0,
    depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
  })
  const glow = new THREE.Sprite(glowMat)
  glow.position.y = 2.75
  glow.scale.setScalar(7.5)
  glow.renderOrder = 7
  group.add(glow)

  // Beacon pillar that guides the player to each unlit wardfire.
  const pillarGeo = new THREE.CylinderGeometry(0.32, 0.62, 17, 14, 1, true)
  pillarGeo.translate(0, 8.5, 0)
  const pillarMat = new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color('#ffd382') }, uTime: { value: 0 }, uOpacity: { value: 1 } },
    vertexShader: pillarVertex, fragmentShader: pillarFragment,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  })
  const pillar = new THREE.Mesh(pillarGeo, pillarMat)
  pillar.position.y = 1.5
  pillar.renderOrder = 6
  group.add(pillar)

  // Tiny rising motes, gold when waiting and orange once burning.
  const EMBER_COUNT = 26
  const emberData = []
  const emberPositions = new Float32Array(EMBER_COUNT * 3)
  for (let i = 0; i < EMBER_COUNT; i++) {
    emberData.push({
      phase: Math.random(), angle: Math.random() * Math.PI * 2, radius: 0.22 + Math.random() * 0.75,
      speed: 0.24 + Math.random() * 0.38, spin: 0.4 + Math.random() * 0.9, wobble: Math.random() * 6.28,
    })
  }
  const emberGeo = new THREE.BufferGeometry()
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPositions, 3))
  const emberMat = new THREE.PointsMaterial({
    color: 0xffcf70, size: 0.13, sizeAttenuation: true, transparent: true, opacity: 0.85,
    blending: THREE.AdditiveBlending, depthWrite: false,
  })
  const embers = new THREE.Points(emberGeo, emberMat)
  embers.frustumCulled = false
  embers.renderOrder = 9
  group.add(embers)

  // One real light per brazier, off until it is kindled.
  const light = new THREE.PointLight(0xff9c4f, 0, 24, 1.9)
  light.position.set(0, 2.6, 0)
  group.add(light)

  colliders.circles.push({ x: def.x, z: def.z, r: 0.95, tag: `brazier-${def.id}` })

  return {
    ...def, index, y, group, coalMat, flameUniforms, flameGroup, glowMat, glow,
    pillarMat, pillar, emberMat, emberGeo, emberPositions, emberData, light,
    lit: false, litLevel: 0, idleTime: Math.random() * 10,
  }
}

export function createBraziers(scene, mats, colliders) {
  const group = new THREE.Group()
  group.name = 'wardfires'
  scene.add(group)
  const list = BRAZIER_DEFS.map((def, i) => {
    const b = makeBrazier(def, i, mats, colliders)
    b.group.name = `wardfire-${def.id}`
    group.add(b.group)
    return b
  })
  return { group, list }
}
