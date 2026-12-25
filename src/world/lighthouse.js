import * as THREE from 'three'
import { LIGHTHOUSE } from './terrain.js'
import { cylinderUV, blockUV, worldUVBox } from './materials.js'
import { beamVertex, beamFragment } from './shaders.js'

function addMesh(parent, geo, mat, x, y, z) {
  const m = new THREE.Mesh(geo, mat)
  m.position.set(x, y, z)
  m.castShadow = true
  m.receiveShadow = true
  parent.add(m)
  return m
}

export function createLighthouse(scene, mats, colliders) {
  const { x, z, padY } = LIGHTHOUSE
  const group = new THREE.Group()
  group.name = 'lighthouse'
  group.position.set(x, padY, z)
  scene.add(group)

  // Stepped octagonal plinth.
  addMesh(group, cylinderUV(new THREE.CylinderGeometry(3.4, 3.75, 0.55, 8), 3.6, 0.55, 3.2), mats.stone, 0, 0.275, 0)
  addMesh(group, cylinderUV(new THREE.CylinderGeometry(3.05, 3.25, 0.5, 8), 3.15, 0.5, 3.0), mats.stoneTrim, 0, 0.8, 0)

  // Tapered whitewashed shaft.
  const shaftBottom = 1.05
  const shaftHeight = 16.5
  const shaftTop = shaftBottom + shaftHeight
  const shaftGeo = cylinderUV(new THREE.CylinderGeometry(2.05, 2.85, shaftHeight, 34, 1, false), 2.45, shaftHeight, 3.4)
  addMesh(group, shaftGeo, mats.plaster, 0, shaftBottom + shaftHeight / 2, 0)

  // Stone bands.
  addMesh(group, cylinderUV(new THREE.CylinderGeometry(2.76, 2.86, 0.4, 34), 2.8, 0.4, 3.2), mats.stoneDark, 0, shaftBottom + 1.1, 0)
  addMesh(group, cylinderUV(new THREE.CylinderGeometry(2.5, 2.59, 0.34, 34), 2.55, 0.34, 3.2), mats.stoneTrim, 0, shaftBottom + 5.6, 0)
  addMesh(group, cylinderUV(new THREE.CylinderGeometry(2.25, 2.33, 0.32, 34), 2.3, 0.32, 3.2), mats.stoneTrim, 0, shaftBottom + 10.3, 0)
  addMesh(group, cylinderUV(new THREE.CylinderGeometry(2.07, 2.12, 0.3, 34), 2.1, 0.3, 3.2), mats.stoneDark, 0, shaftBottom + 15.0, 0)

  function radiusAt(localY) {
    const t = (localY - shaftBottom) / shaftHeight
    return 2.85 + (2.05 - 2.85) * Math.max(0, Math.min(1, t))
  }

  // Little windows facing different directions.
  const windowSpecs = [
    [-0.65, 4.0, 0.72, 1.5], [0.25, 6.6, 0.68, 1.45], [-0.4, 9.4, 0.7, 1.5],
    [0.75, 11.6, 0.68, 1.45], [-0.9, 13.6, 0.66, 1.4], [0.15, 15.2, 0.64, 1.35],
  ]
  for (const [ang, ly, w, h] of windowSpecs) {
    const rad = radiusAt(ly) + 0.055
    const wm = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mats.window_small)
    wm.position.set(Math.sin(ang) * rad, ly, Math.cos(ang) * rad)
    wm.rotation.y = ang
    group.add(wm)
  }

  // Arched oak door facing the path.
  {
    const ang = -0.86
    const dg = new THREE.Group()
    dg.rotation.y = ang
    group.add(dg)
    const rad = radiusAt(2.2)
    const door = new THREE.Mesh(worldUVBox(1.2, 2.45, 0.14, 2.2, 0.2, 0.1), mats.woodDark)
    door.position.set(0, 1.05 + 1.23, rad + 0.03)
    door.castShadow = true
    dg.add(door)
    for (const s of [-1, 1]) {
      const col = new THREE.Mesh(worldUVBox(0.3, 2.72, 0.34, 2.2), mats.stoneTrim)
      col.position.set(s * 0.78, 1.05 + 1.36, rad + 0.02)
      col.castShadow = true
      dg.add(col)
    }
    const top = new THREE.Mesh(worldUVBox(1.95, 0.32, 0.38, 2.2), mats.stoneTrim)
    top.position.set(0, 1.05 + 2.82, rad + 0.03)
    dg.add(top)
  }

  // Flared corbel, gallery floor and iron balustrade.
  addMesh(group, cylinderUV(new THREE.CylinderGeometry(3.08, 2.0, 0.62, 34), 2.55, 0.62, 3.2), mats.stone, 0, shaftTop + 0.02, 0)
  addMesh(group, cylinderUV(new THREE.CylinderGeometry(3.12, 3.08, 0.26, 34), 3.1, 0.26, 3.0), mats.stoneDark, 0, shaftTop + 0.46, 0)
  const galleryY = shaftTop + 0.59

  {
    const railR = 2.9
    const topRail = new THREE.Mesh(new THREE.TorusGeometry(railR, 0.055, 8, 44), mats.metal)
    topRail.rotation.x = Math.PI / 2
    topRail.position.y = galleryY + 1.02
    group.add(topRail)
    const midRail = new THREE.Mesh(new THREE.TorusGeometry(railR, 0.03, 6, 44), mats.metal)
    midRail.rotation.x = Math.PI / 2
    midRail.position.y = galleryY + 0.55
    group.add(midRail)
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 1.08, 6), mats.metal)
      post.position.set(Math.sin(a) * railR, galleryY + 0.54, Math.cos(a) * railR)
      post.castShadow = true
      group.add(post)
    }
  }

  // Lantern room.
  const lanternBase = galleryY + 0.04
  addMesh(group, cylinderUV(new THREE.CylinderGeometry(1.8, 1.82, 0.28, 26), 1.8, 0.28, 2.4), mats.stoneDark, 0, lanternBase + 0.14, 0)
  const glazingBottom = lanternBase + 0.28
  const glazingH = 2.35
  const lanternCenterY = glazingBottom + glazingH / 2
  const glazing = new THREE.Mesh(new THREE.CylinderGeometry(1.56, 1.62, glazingH, 22, 1, true), mats.lighthouseGlass)
  glazing.position.y = lanternCenterY
  group.add(glazing)

  // Mullions and the great lamp inside.
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.085, glazingH, 0.085), mats.metal)
    bar.position.set(Math.sin(a) * 1.6, lanternCenterY, Math.cos(a) * 1.6)
    bar.rotation.y = a
    group.add(bar)
  }
  addMesh(group, cylinderUV(new THREE.CylinderGeometry(1.72, 1.7, 0.24, 26), 1.7, 0.24, 2.4), mats.stoneDark, 0, glazingBottom + glazingH + 0.1, 0)
  const lampMat = new THREE.MeshBasicMaterial({ color: 0xffe7b0 })
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 14), lampMat)
  lamp.scale.set(1.0, 1.25, 1.0)
  lamp.position.y = lanternCenterY
  group.add(lamp)
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.56, 0.55, 16), mats.bronze)
  lampBase.position.y = lanternCenterY - 0.75
  group.add(lampBase)

  // Slate cap and gilded finial.
  const roofH = 2.55
  const roofGeo = new THREE.ConeGeometry(2.3, roofH, 26, 1, false)
  {
    const uv = roofGeo.attributes.uv
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 5, uv.getY(i) * 2)
  }
  addMesh(group, roofGeo, mats.roof, 0, glazingBottom + glazingH + 0.22 + roofH / 2, 0)
  addMesh(group, new THREE.SphereGeometry(0.22, 12, 9), mats.gold, 0, glazingBottom + glazingH + 0.3 + roofH, 0)
  addMesh(group, new THREE.CylinderGeometry(0.035, 0.05, 1.5, 8), mats.metal, 0, glazingBottom + glazingH + 0.9 + roofH, 0)

  const lanternWorldY = padY + lanternCenterY
  const lanternLight = new THREE.PointLight(0xffc873, 0, 55, 1.7)
  lanternLight.position.set(0, lanternCenterY, 0)
  group.add(lanternLight)

  // Rotating volumetric beams and the spotlight that sweeps the cliffs at night.
  const beamGroup = new THREE.Group()
  beamGroup.position.set(x, lanternWorldY, z)
  scene.add(beamGroup)

  const beamGeo = new THREE.ConeGeometry(1, 1, 30, 1, true)
  beamGeo.translate(0, -0.5, 0)
  beamGeo.rotateX(-Math.PI / 2)

  const beamMats = []
  const beams = []
  for (let i = 0; i < 2; i++) {
    const bm = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color('#ffd896') },
        uIntensity: { value: 0 },
        uTime: { value: 0 },
      },
      vertexShader: beamVertex,
      fragmentShader: beamFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    })
    beamMats.push(bm)
    const beam = new THREE.Mesh(beamGeo, bm)
    beam.rotation.y = i === 0 ? 0 : Math.PI
    const len = i === 0 ? 112 : 78
    const rad = i === 0 ? 10.5 : 7.5
    beam.scale.set(rad, rad, len)
    beam.renderOrder = 6
    beam.frustumCulled = false
    beamGroup.add(beam)
    beams.push(beam)
  }

  const spot = new THREE.SpotLight(0xffdfa6, 0, 170, 0.19, 0.75, 1.25)
  const spotTarget = new THREE.Object3D()
  spotTarget.position.set(0, -5, 70)
  spot.position.set(0, 0, 2)
  spot.target = spotTarget
  beamGroup.add(spot, spotTarget)

  colliders.circles.push({ x, z, r: 3.95, tag: 'lighthouse' })

  return {
    group, beamGroup, beamMats, beams, lanternLight, lanternWorldY, spot, lampMat,
    lanternCenterY,
  }
}
