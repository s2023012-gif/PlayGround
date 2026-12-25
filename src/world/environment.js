import * as THREE from 'three'
import { skyVertex, skyFragment, oceanVertex, oceanFragment } from './shaders.js'
import { getHeightTexture, HEIGHTMAP_RANGE } from './terrain.js'
import { makeMistTexture } from './textures.js'
import { clamp } from '../lib/noise.js'

export function createEnvironment(scene, renderer) {
  const skyUniforms = {
    uTop: { value: new THREE.Color('#2b6dbb') },
    uHorizon: { value: new THREE.Color('#ffbe84') },
    uGround: { value: new THREE.Color('#3a2f45') },
    uSunDir: { value: new THREE.Vector3(0, 0.3, -1) },
    uSunColor: { value: new THREE.Color('#ffd090') },
    uSunVis: { value: 1 },
    uMoonDir: { value: new THREE.Vector3(-0.43, 0.43, -0.8) },
    uMoonColor: { value: new THREE.Color('#e6efff') },
    uMoonVis: { value: 0 },
    uStars: { value: 0 },
    uCloudCover: { value: 0.3 },
    uCloudDark: { value: new THREE.Color('#6e5e7a') },
    uCloudLit: { value: new THREE.Color('#ffc27c') },
    uCloudOffset: { value: new THREE.Vector2(12.3, 4.1) },
    uTime: { value: 0 },
    uFlash: { value: 0 },
    uCloudSharp: { value: 0 },
    uStorm: { value: 0 },
  }
  const skyMaterial = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
    vertexShader: skyVertex,
    fragmentShader: skyFragment,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: true,
    fog: false,
  })
  const sky = new THREE.Mesh(new THREE.SphereGeometry(3200, 48, 24), skyMaterial)
  sky.frustumCulled = false
  sky.renderOrder = -20
  scene.add(sky)

  // --- Ocean -----------------------------------------------------------------
  const hdata = getHeightTexture()
  const bedTexture = new THREE.DataTexture(hdata.data, hdata.size, hdata.size, THREE.RGBAFormat, THREE.UnsignedByteType)
  bedTexture.magFilter = THREE.LinearFilter
  bedTexture.minFilter = THREE.LinearFilter
  bedTexture.wrapS = THREE.ClampToEdgeWrapping
  bedTexture.wrapT = THREE.ClampToEdgeWrapping
  bedTexture.colorSpace = THREE.NoColorSpace
  bedTexture.needsUpdate = true

  const oceanUniforms = {
    uTime: { value: 0 },
    uWaveAmp: { value: 0.72 },
    uStorm: { value: 0 },
    uRain: { value: 0 },
    uTop: { value: new THREE.Color() },
    uHorizon: { value: new THREE.Color() },
    uCloudReflect: { value: new THREE.Color() },
    uDeepColor: { value: new THREE.Color() },
    uShallowColor: { value: new THREE.Color() },
    uFoamColor: { value: new THREE.Color() },
    uSpecColor: { value: new THREE.Color() },
    uSpecDir: { value: new THREE.Vector3(0, 1, 0) },
    uSpecStrength: { value: 2 },
    uSpecPower: { value: 190 },
    uSpecVis: { value: 1 },
    uFoamStrength: { value: 1 },
    uCloudCover: { value: 0.3 },
    uBedMap: { value: bedTexture },
    uMapMin: { value: new THREE.Vector2(HEIGHTMAP_RANGE.minX, HEIGHTMAP_RANGE.minZ) },
    uMapSize: { value: HEIGHTMAP_RANGE.size },
    uMapLow: { value: -18 },
    uMapHigh: { value: 34 },
    uFogColor: { value: new THREE.Color() },
    uFogDensity: { value: 0.002 },
  }
  const oceanMaterial = new THREE.ShaderMaterial({
    uniforms: oceanUniforms,
    vertexShader: oceanVertex,
    fragmentShader: oceanFragment,
    fog: false,
  })
  const oceanGeometry = new THREE.PlaneGeometry(3600, 3600, 210, 210)
  oceanGeometry.rotateX(-Math.PI / 2)
  const ocean = new THREE.Mesh(oceanGeometry, oceanMaterial)
  ocean.position.set(0, 0, -150)
  ocean.frustumCulled = false
  ocean.renderOrder = -1
  scene.add(ocean)

  // --- Lights ----------------------------------------------------------------
  const hemi = new THREE.HemisphereLight(0xbcd4ee, 0x5d5644, 1.0)
  scene.add(hemi)

  const lightingTarget = new THREE.Object3D()
  lightingTarget.position.set(2, 31, 2)
  scene.add(lightingTarget)

  const sunLight = new THREE.DirectionalLight(0xffe2b8, 3.2)
  sunLight.castShadow = true
  sunLight.shadow.mapSize.set(2048, 2048)
  sunLight.shadow.camera.left = -78
  sunLight.shadow.camera.right = 78
  sunLight.shadow.camera.top = 80
  sunLight.shadow.camera.bottom = -68
  sunLight.shadow.camera.near = 1
  sunLight.shadow.camera.far = 560
  sunLight.shadow.bias = -0.00035
  sunLight.shadow.normalBias = 0.055
  sunLight.target = lightingTarget
  scene.add(sunLight)

  const fillLight = new THREE.DirectionalLight(0x9fb8df, 0.45)
  fillLight.position.set(55, 36, 85)
  fillLight.target = lightingTarget
  scene.add(fillLight)

  scene.fog = new THREE.FogExp2(0xbfc7cf, 0.0018)

  // --- Rain ------------------------------------------------------------------
  const RAIN_COUNT = 1500
  const rainPositions = new Float32Array(RAIN_COUNT * 6)
  const drops = []
  for (let i = 0; i < RAIN_COUNT; i++) {
    drops.push({
      x: (Math.random() - 0.5) * 52,
      y: Math.random() * 34,
      z: (Math.random() - 0.5) * 52,
      len: 0.45 + Math.random() * 0.9,
      speed: 17 + Math.random() * 10,
    })
  }
  const rainGeometry = new THREE.BufferGeometry()
  rainGeometry.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3))
  const rainMaterial = new THREE.LineBasicMaterial({
    color: 0xaec7e2, transparent: true, opacity: 0.0, depthWrite: false, fog: false,
  })
  const rain = new THREE.LineSegments(rainGeometry, rainMaterial)
  rain.frustumCulled = false
  rain.visible = false
  rain.renderOrder = 12
  scene.add(rain)

  // --- Drifting mist sheets --------------------------------------------------
  const mistTex = makeMistTexture()
  const mists = []
  const mistSpecs = [
    [-36, 25, 30, 54, 18], [26, 25, 26, 58, 17], [2, 24, 52, 50, 15], [45, 25, -6, 44, 16],
    [-58, 18, -18, 70, 24], [6, 14, -68, 84, 27], [62, 17, -38, 64, 22], [-80, 24, -70, 96, 30],
    [22, 34, -150, 130, 36], [-55, 30, -128, 110, 32], [-12, 13, 5, 46, 14], [38, 29, 18, 46, 16],
  ]
  for (const [x, y, z, sx, sy] of mistSpecs) {
    const mat = new THREE.SpriteMaterial({
      map: mistTex, transparent: true, opacity: 0, depthWrite: false, fog: true,
      color: 0xffffff, rotation: (Math.random() - 0.5) * 0.5,
    })
    const sprite = new THREE.Sprite(mat)
    sprite.position.set(x, y, z)
    sprite.scale.set(sx, sy, 1)
    sprite.userData = { baseX: x, baseY: y, phase: Math.random() * 10, sx, sy }
    sprite.renderOrder = 4
    scene.add(sprite)
    mists.push(sprite)
  }

  let flashStrength = 0
  let cloudOffsetX = 18.4
  let cloudOffsetZ = 7.3
  const windVec = new THREE.Vector2(0.86, 0.36).normalize()

  function applyAtmosphere(params, camera, dt, elapsed) {
    const skyP = params.sky
    skyUniforms.uTop.value.copy(skyP.top)
    skyUniforms.uHorizon.value.copy(skyP.horizon)
    skyUniforms.uGround.value.copy(skyP.ground)
    skyUniforms.uSunDir.value.copy(params.sunDir)
    skyUniforms.uSunColor.value.copy(skyP.sunColor)
    skyUniforms.uSunVis.value = skyP.sunVis
    skyUniforms.uMoonDir.value.copy(params.moonDir)
    skyUniforms.uMoonColor.value.copy(skyP.moonColor)
    skyUniforms.uMoonVis.value = skyP.moonVis
    skyUniforms.uStars.value = skyP.stars
    skyUniforms.uCloudCover.value = skyP.cloudCover
    skyUniforms.uCloudDark.value.copy(skyP.cloudDark)
    skyUniforms.uCloudLit.value.copy(skyP.cloudLit)
    skyUniforms.uCloudSharp.value = skyP.cloudSharp
    skyUniforms.uStorm.value = params.storm
    skyUniforms.uTime.value = elapsed

    const dtc = Math.min(dt, 0.1)
    const cloudSpeed = 0.008 + params.wind * 0.028
    cloudOffsetX += windVec.x * cloudSpeed * dtc
    cloudOffsetZ += windVec.y * cloudSpeed * dtc
    skyUniforms.uCloudOffset.value.set(cloudOffsetX, cloudOffsetZ)

    // Lightning flash decays quickly.
    flashStrength = Math.max(0, flashStrength - dtc * (2.4 + flashStrength * 2.2))
    if (params.storm > 0.4 && Math.random() < dtc * 0.32) flashStrength = Math.max(flashStrength, 0.65 + Math.random() * 0.6)
    const flashNow = flashStrength * (0.65 + 0.35 * Math.sin(elapsed * 70.0))
    skyUniforms.uFlash.value = flashNow

    // Ocean.
    const oc = params.ocean
    oceanUniforms.uTime.value = elapsed
    for (const k of ['top', 'horizon', 'cloudReflect', 'deep', 'shallow', 'foam', 'fog']) {
      const key = { top: 'uTop', horizon: 'uHorizon', cloudReflect: 'uCloudReflect', deep: 'uDeepColor', shallow: 'uShallowColor', foam: 'uFoamColor', fog: 'uFogColor' }[k]
      oceanUniforms[key].value.copy(oc[k])
    }
    oceanUniforms.uWaveAmp.value = oc.waveAmp
    oceanUniforms.uStorm.value = oc.storm
    oceanUniforms.uRain.value = oc.rain
    oceanUniforms.uCloudCover.value = oc.cloudCover
    oceanUniforms.uFogDensity.value = oc.fogDensity
    oceanUniforms.uSpecColor.value.copy(oc.specColor)
    oceanUniforms.uSpecDir.value.copy(oc.specDir)
    oceanUniforms.uSpecStrength.value = oc.specStrength
    oceanUniforms.uSpecPower.value = oc.specPower
    oceanUniforms.uSpecVis.value = oc.specVis
    oceanUniforms.uFoamStrength.value = oc.foamStrength

    // Lights.
    hemi.color.copy(params.hemiSky)
    hemi.groundColor.copy(params.hemiGround)
    hemi.intensity = params.hemiIntensity
    sunLight.color.copy(params.dirColor)
    sunLight.intensity = params.dirIntensity * (1 + flashNow * 2.6)
    const ld = params.lightDir
    sunLight.position.copy(lightingTarget.position).addScaledVector(ld, 240)
    fillLight.color.copy(params.hemiSky)
    fillLight.intensity = 0.36 * params.hemiIntensity + 0.25 * params.lightDim
    // A lightning flash briefly lifts the sky-facing fill.
    hemi.intensity += flashNow * 1.4

    scene.fog.color.copy(params.fogColor)
    scene.fog.density = params.fogDensity
    renderer.toneMappingExposure = params.exposure
    sky.position.copy(camera.position)

    // Rain streaks.
    const rainAmt = params.rain
    rain.visible = rainAmt > 0.015
    if (rain.visible) {
      rainMaterial.opacity = clamp(rainAmt, 0, 1) * (0.34 + 0.1 * Math.sin(elapsed * 2.0))
      const lc = params.hemiSky.clone().lerp(new THREE.Color(0xffffff), 0.45)
      lc.multiplyScalar(0.7 + 0.3 * params.lightDim)
      rainMaterial.color.copy(lc)
      rain.position.set(camera.position.x, camera.position.y - 6, camera.position.z)
      const wx = windVec.x * (4 + params.wind * 9)
      const wz = windVec.y * (4 + params.wind * 9)
      for (let i = 0; i < RAIN_COUNT; i++) {
        const d = drops[i]
        const fall = d.speed * (0.75 + params.wind * 0.45)
        d.y -= fall * dtc
        d.x += wx * dtc
        d.z += wz * dtc
        if (d.y < -2) {
          d.y += 36
          d.x = (Math.random() - 0.5) * 52
          d.z = (Math.random() - 0.5) * 52
        }
        if (d.x > 26) d.x -= 52
        if (d.x < -26) d.x += 52
        if (d.z > 26) d.z -= 52
        if (d.z < -26) d.z += 52
        const k = i * 6
        const slant = 0.08 + params.wind * 0.11
        rainPositions[k] = d.x
        rainPositions[k + 1] = d.y
        rainPositions[k + 2] = d.z
        rainPositions[k + 3] = d.x - wx * 0.045 * d.len
        rainPositions[k + 4] = d.y + d.len * (1 + slant)
        rainPositions[k + 5] = d.z - wz * 0.045 * d.len
      }
      rainGeometry.attributes.position.needsUpdate = true
    }

    // Drifting fog banks.
    const mistColor = params.fogColor.clone().lerp(new THREE.Color(0xffffff), 0.16)
    for (const sprite of mists) {
      const u = sprite.userData
      const drift = elapsed * (0.25 + params.wind * 0.75)
      sprite.position.x = u.baseX + Math.sin(elapsed * 0.045 + u.phase) * 7 + (u.phase % 1) * drift * 0.25 - 1.5
      sprite.position.y = u.baseY + Math.sin(elapsed * 0.03 + u.phase) * 0.4
      const opacity = clamp(params.sky.mist * (0.55 + params.rain * 0.8) * (0.6 + 0.4 * Math.sin(elapsed * 0.07 + u.phase)), 0, 1) * 0.7
      sprite.material.opacity = opacity
      sprite.material.color.copy(mistColor)
      const pulse = 1 + 0.05 * Math.sin(elapsed * 0.06 + u.phase)
      sprite.scale.set(u.sx * pulse, u.sy * pulse, 1)
      sprite.visible = opacity > 0.005
    }

    return flashNow
  }

  function flash(intensity = 0.9) {
    flashStrength = Math.max(flashStrength, intensity)
  }

  return {
    sky, ocean, oceanUniforms, skyUniforms, hemi, sunLight, fillLight, rain, mists,
    applyAtmosphere, flash,
    get flashStrength() { return flashStrength },
  }
}
