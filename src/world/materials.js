import * as THREE from 'three'
import {
  setTextureAnisotropy, makeGroundDetailTexture, makeStoneTextures, makeRoofTextures,
  makeCobbleTextures, makePlasterTextures, makeWoodTexture, makeHeraldryTexture,
  makeWindowTextures, makeGlowTexture, makePathTexture, makeGrassTexture,
  makeFlowerTexture, makeMistTexture,
} from './textures.js'
import { bannerVertex, bannerFragment } from './shaders.js'

export function worldUVBox(w, h, d, tile = 3.4, ou = 0, ov = 0) {
  const geo = new THREE.BoxGeometry(w, h, d)
  const pos = geo.attributes.position
  const nor = geo.attributes.normal
  const uv = geo.attributes.uv
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i)
    const y = pos.getY(i)
    const z = pos.getZ(i)
    const nx = Math.abs(nor.getX(i))
    const ny = Math.abs(nor.getY(i))
    if (nx > 0.5) uv.setXY(i, z / tile + ou, y / tile + ov)
    else if (ny > 0.5) uv.setXY(i, x / tile + ou, z / tile + ov)
    else uv.setXY(i, x / tile + ou, y / tile + ov)
  }
  return geo
}

export function blockUV(geo, tile = 3.4, ou = 0, ov = 0) {
  const uv = geo.attributes.uv
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / tile + ou, uv.getY(i) / tile + ov)
  return geo
}

export function cylinderUV(geo, radius, height, tile = 3.4, ou = 0, ov = 0) {
  const uv = geo.attributes.uv
  const uRep = Math.max(1, Math.round((2 * Math.PI * radius) / tile))
  const vRep = Math.max(1, Math.round(height / tile))
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * uRep + ou, uv.getY(i) * vRep + ov)
  return geo
}

export function createMaterials(renderer) {
  setTextureAnisotropy(renderer.capabilities.getMaxAnisotropy())

  const stoneTex = makeStoneTextures(17)
  const trimTex = makeStoneTextures(29, [
    [164, 156, 138], [177, 168, 148], [150, 143, 128], [170, 160, 141],
  ])
  const roofTex = makeRoofTextures(33)
  const cobbleTex = makeCobbleTextures(71)
  const plasterTex = makePlasterTextures(53)
  const woodTex = makeWoodTexture(91)
  const heraldryTex = makeHeraldryTexture()
  const tallWin = makeWindowTextures('tall', 5)
  const smallWin = makeWindowTextures('small', 9)
  const glowTex = makeGlowTexture()
  const pathTex = makePathTexture(43)

  const mats = {
    textures: { stoneTex, trimTex, roofTex, cobbleTex, plasterTex, woodTex, heraldryTex, tallWin, smallWin, glowTex, pathTex },

    stone: new THREE.MeshStandardMaterial({
      map: stoneTex.map, bumpMap: stoneTex.bump, bumpScale: 1.15, roughness: 0.93, metalness: 0.02,
    }),
    stoneTrim: new THREE.MeshStandardMaterial({
      map: trimTex.map, bumpMap: trimTex.bump, bumpScale: 0.9, roughness: 0.88, metalness: 0.02,
    }),
    stoneDark: new THREE.MeshStandardMaterial({
      map: stoneTex.map, bumpMap: stoneTex.bump, bumpScale: 1.0, roughness: 0.9, color: 0xa9a297,
    }),
    roof: new THREE.MeshStandardMaterial({
      map: roofTex.map, bumpMap: roofTex.bump, bumpScale: 1.25, roughness: 0.82, metalness: 0.04,
    }),
    cobble: new THREE.MeshStandardMaterial({
      map: cobbleTex.map, bumpMap: cobbleTex.bump, bumpScale: 1.2, roughness: 0.9, metalness: 0.02,
    }),
    plaster: new THREE.MeshStandardMaterial({
      map: plasterTex.map, bumpMap: plasterTex.bump, bumpScale: 0.8, roughness: 0.88, metalness: 0.0,
    }),
    wood: new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.82, metalness: 0.0 }),
    woodDark: new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.86, color: 0x8f7a68 }),
    metal: new THREE.MeshStandardMaterial({ color: 0x24282e, roughness: 0.46, metalness: 0.72 }),
    bronze: new THREE.MeshStandardMaterial({ color: 0x7c5d36, roughness: 0.42, metalness: 0.7, emissive: 0x201004, emissiveIntensity: 0.2, side: THREE.DoubleSide }),
    gold: new THREE.MeshStandardMaterial({ color: 0xd8ac54, roughness: 0.33, metalness: 0.78, emissive: 0x4b3208, emissiveIntensity: 0.22 }),
    ironDark: new THREE.MeshStandardMaterial({ color: 0x171b20, roughness: 0.56, metalness: 0.62 }),
    coal: new THREE.MeshStandardMaterial({ color: 0x2b1c15, roughness: 0.9, emissive: 0xff4d12, emissiveIntensity: 0.0 }),
  }

  for (const [name, tex] of [['tall', tallWin], ['small', smallWin]]) {
    mats[`window_${name}`] = new THREE.MeshStandardMaterial({
      map: tex.map,
      emissiveMap: tex.glow,
      emissive: 0xffffff,
      emissiveIntensity: 2.0,
      alphaTest: 0.22,
      roughness: 0.4,
      metalness: 0.0,
      side: THREE.DoubleSide,
    })
  }
  mats.windowMats = [mats.window_tall, mats.window_small]

  mats.banner = new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: heraldryTex },
      uTime: { value: 0 },
      uWind: { value: 0.3 },
      uLight: { value: 1 },
    },
    vertexShader: bannerVertex,
    fragmentShader: bannerFragment,
    side: THREE.DoubleSide,
  })

  mats.lanternGlass = new THREE.MeshStandardMaterial({
    color: 0x342414, emissive: 0xffb457, emissiveIntensity: 2.2, roughness: 0.35, metalness: 0.0,
  })
  mats.lighthouseGlass = new THREE.MeshStandardMaterial({
    color: 0x5f5a50, emissive: 0xffc265, emissiveIntensity: 2.3, roughness: 0.18, metalness: 0.1,
    transparent: true, opacity: 0.72,
  })
  mats.clock = new THREE.MeshStandardMaterial({
    map: makeClockTexture(), emissiveMap: makeClockTexture(true), emissive: 0xffffff, emissiveIntensity: 0.2,
    roughness: 0.55, metalness: 0.1,
  })
  mats.glowSprites = []
  return mats
}

let clockDay = null
let clockGlow = null
function makeClockTexture(glow = false) {
  if (!glow && clockDay) return clockDay
  if (glow && clockGlow) return clockGlow
  const s = 512
  const c = document.createElement('canvas')
  c.width = c.height = s
  const ctx = c.getContext('2d')
  ctx.clearRect(0, 0, s, s)
  const cx = s / 2
  const cy = s / 2
  // outer stone ring
  ctx.beginPath()
  ctx.arc(cx, cy, 246, 0, Math.PI * 2)
  ctx.fillStyle = glow ? '#000000' : '#6d6659'
  ctx.fill()
  ctx.beginPath()
  ctx.arc(cx, cy, 224, 0, Math.PI * 2)
  ctx.fillStyle = glow ? '#3a2408' : '#b7ad97'
  ctx.fill()
  ctx.beginPath()
  ctx.arc(cx, cy, 204, 0, Math.PI * 2)
  const face = ctx.createRadialGradient(cx - 40, cy - 50, 20, cx, cy, 210)
  if (glow) {
    face.addColorStop(0, '#ffd88f')
    face.addColorStop(0.65, '#f0a43c')
    face.addColorStop(1, '#9c5a1e')
  } else {
    face.addColorStop(0, '#f1e9d5')
    face.addColorStop(0.7, '#d9cdb2')
    face.addColorStop(1, '#b3a487')
  }
  ctx.fillStyle = face
  ctx.fill()
  // minute ticks and roman-style hour marks
  ctx.strokeStyle = glow ? '#3a2008' : '#3b3127'
  ctx.fillStyle = glow ? '#3a2008' : '#3b3127'
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2
    const major = i % 5 === 0
    ctx.lineWidth = major ? 7 : 2.5
    const r0 = major ? 172 : 182
    ctx.beginPath()
    ctx.moveTo(cx + Math.sin(a) * r0, cy - Math.cos(a) * r0)
    ctx.lineTo(cx + Math.sin(a) * 196, cy - Math.cos(a) * 196)
    ctx.stroke()
  }
  const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
  ctx.font = 'bold 42px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2
    ctx.fillText(numerals[i], cx + Math.sin(a) * 146, cy - Math.cos(a) * 146 + 2)
  }
  // Hands at a story-appropriate 6:40.
  const hourA = ((6 + 40 / 60) / 12) * Math.PI * 2
  const minA = (40 / 60) * Math.PI * 2
  ctx.lineCap = 'round'
  ctx.strokeStyle = glow ? '#2a1604' : '#2c231b'
  ctx.lineWidth = 15
  ctx.beginPath()
  ctx.moveTo(cx, cy)
  ctx.lineTo(cx + Math.sin(hourA) * 96, cy - Math.cos(hourA) * 96)
  ctx.stroke()
  ctx.lineWidth = 9
  ctx.beginPath()
  ctx.moveTo(cx, cy)
  ctx.lineTo(cx + Math.sin(minA) * 150, cy - Math.cos(minA) * 150)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(cx, cy, 17, 0, Math.PI * 2)
  ctx.fillStyle = glow ? '#d08a35' : '#c19a4b'
  ctx.fill()
  // subtle glazing
  ctx.strokeStyle = glow ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.22)'
  ctx.lineWidth = 5
  ctx.beginPath()
  ctx.arc(cx, cy, 200, Math.PI * 1.05, Math.PI * 1.75)
  ctx.stroke()
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  if (glow) {
    clockGlow = t
    // Black outer ring must emit nothing, not merely look dark.
  } else {
    clockDay = t
  }
  return t
}
