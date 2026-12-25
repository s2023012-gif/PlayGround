import * as THREE from 'three'
import { clamp, lerp, smoothstep } from '../lib/noise.js'

export const TIME_PRESETS = [
  { id: 'morning', label: 'Morning', hour: 7.1 },
  { id: 'afternoon', label: 'Afternoon', hour: 14.2 },
  { id: 'evening', label: 'Evening', hour: 18.85 },
  { id: 'night', label: 'Night', hour: 22.7 },
]

export const WEATHER_PRESETS = [
  {
    id: 'clear', label: 'Clear', cover: 0.26, dim: 1.0, fogAdd: 0.0, rain: 0.0, wet: 0.0,
    wind: 0.3, waveAmp: 0.72, storm: 0.0, foam: 0.88, tint: '#ffffff', tintAmt: 0.0,
    specMul: 1.0, cloudSharp: 0.0, fogMix: 0.0, expMul: 1.0, sound: 0.0,
  },
  {
    id: 'cloudy', label: 'Cloudy', cover: 0.7, dim: 0.86, fogAdd: 0.0007, rain: 0.0, wet: 0.12,
    wind: 0.55, waveAmp: 1.0, storm: 0.06, foam: 1.0, tint: '#c4cad3', tintAmt: 0.4,
    specMul: 0.4, cloudSharp: 0.16, fogMix: 0.18, expMul: 1.0, sound: 0.15,
  },
  {
    id: 'rain', label: 'Rain', cover: 0.94, dim: 0.68, fogAdd: 0.0026, rain: 0.68, wet: 0.86,
    wind: 0.8, waveAmp: 1.3, storm: 0.24, foam: 1.2, tint: '#8b98a8', tintAmt: 0.56,
    specMul: 0.15, cloudSharp: 0.36, fogMix: 0.32, expMul: 1.02, sound: 0.55,
  },
  {
    id: 'storm', label: 'Storm', cover: 1.0, dim: 0.48, fogAdd: 0.004, rain: 1.0, wet: 1.0,
    wind: 1.0, waveAmp: 1.78, storm: 1.0, foam: 1.55, tint: '#5b697d', tintAmt: 0.72,
    specMul: 0.05, cloudSharp: 0.72, fogMix: 0.4, expMul: 1.08, sound: 1.0,
  },
  {
    id: 'fog', label: 'Fog', cover: 0.5, dim: 0.8, fogAdd: 0.0105, rain: 0.03, wet: 0.52,
    wind: 0.16, waveAmp: 0.48, storm: 0.0, foam: 0.8, tint: '#bcc5cb', tintAmt: 0.64,
    specMul: 0.08, cloudSharp: 0.04, fogMix: 0.62, expMul: 1.02, sound: 0.22,
  },
].map((w) => ({
  ...w,
  cover: w.cover,
  tintColor: new THREE.Color(w.tint),
}))

const N = {
  top: '#02050f', horizon: '#0b1730', ground: '#03060d', sunColor: '#ffcf9f', moonColor: '#e6efff',
  dirColor: '#8fa8ea', dirInt: 1.25, hemiSky: '#2a3b66', hemiGround: '#0a0d15', hemiInt: 0.4,
  cloudDark: '#060b16', cloudLit: '#26365c', fog: '#0a1427', fogDensity: 0.0026,
  exposure: 1.08, stars: 1.0, window: 3.8, lantern: 1.25,
  deep: '#030a16', shallow: '#0e2d46', foam: '#90a8c9', specColor: '#bfd4ff', specStrength: 2.8,
  cloudReflect: '#162441', mist: 0.12,
}

export const ATMOSPHERE_KEYS = [
  { h: 0.0, ...N },
  {
    h: 4.9, top: '#0d1838', horizon: '#473a5c', ground: '#080b15', sunColor: '#ffb98b', moonColor: '#e2ebff',
    dirColor: '#9b8dc4', dirInt: 0.55, hemiSky: '#4a4a78', hemiGround: '#15121e', hemiInt: 0.5,
    cloudDark: '#171a2e', cloudLit: '#6f5578', fog: '#312c45', fogDensity: 0.003,
    exposure: 1.07, stars: 0.5, window: 3.0, lantern: 1.05,
    deep: '#061224', shallow: '#1a334a', foam: '#a1a7bf', specColor: '#d3c3df', specStrength: 1.4,
    cloudReflect: '#4b4663', mist: 0.2,
  },
  {
    h: 5.9, top: '#29427c', horizon: '#f29972', ground: '#2b2630', sunColor: '#ffd09a', moonColor: '#e6efff',
    dirColor: '#ffb27b', dirInt: 2.15, hemiSky: '#8e8fbf', hemiGround: '#4b3a33', hemiInt: 0.7,
    cloudDark: '#3a3550', cloudLit: '#ffab80', fog: '#c98472', fogDensity: 0.0028,
    exposure: 1.1, stars: 0.06, window: 2.2, lantern: 0.95,
    deep: '#082136', shallow: '#3a5a6b', foam: '#e6c2b1', specColor: '#ffbe8a', specStrength: 2.7,
    cloudReflect: '#b27f77', mist: 0.18,
  },
  {
    h: 7.2, top: '#3d75c0', horizon: '#f2c59b', ground: '#4b4a4a', sunColor: '#ffdfb5', moonColor: '#e6efff',
    dirColor: '#ffd2a0', dirInt: 2.95, hemiSky: '#a9bfe2', hemiGround: '#5c5344', hemiInt: 0.88,
    cloudDark: '#6c7890', cloudLit: '#ffd9b6', fog: '#dcb999', fogDensity: 0.0024,
    exposure: 1.12, stars: 0.0, window: 1.4, lantern: 0.55,
    deep: '#07314b', shallow: '#1f7b88', foam: '#e8e4da', specColor: '#ffd8a4', specStrength: 3.0,
    cloudReflect: '#b9b1ad', mist: 0.16,
  },
  {
    h: 10.0, top: '#2f78cc', horizon: '#b8d7ec', ground: '#69767f', sunColor: '#fff0d2', moonColor: '#e6efff',
    dirColor: '#fff1d8', dirInt: 3.3, hemiSky: '#b8d5f2', hemiGround: '#68604f', hemiInt: 1.0,
    cloudDark: '#8797b0', cloudLit: '#fffaf0', fog: '#bcd3e2', fogDensity: 0.0019,
    exposure: 1.12, stars: 0.0, window: 0.85, lantern: 0.25,
    deep: '#074663', shallow: '#1b8f9a', foam: '#f0f1ee', specColor: '#fff6df', specStrength: 3.4,
    cloudReflect: '#b9cce0', mist: 0.12,
  },
  {
    h: 13.5, top: '#266fc9', horizon: '#a9d1ed', ground: '#6f7d88', sunColor: '#fff2d8', moonColor: '#e6efff',
    dirColor: '#fff4e0', dirInt: 3.55, hemiSky: '#b8d5f2', hemiGround: '#69604e', hemiInt: 1.05,
    cloudDark: '#8998b0', cloudLit: '#ffffff', fog: '#b9d0e0', fogDensity: 0.00165,
    exposure: 1.12, stars: 0.0, window: 0.7, lantern: 0.2,
    deep: '#074566', shallow: '#1b8f9a', foam: '#f0f1ee', specColor: '#fff6df', specStrength: 3.5,
    cloudReflect: '#b9cce0', mist: 0.12,
  },
  {
    h: 16.5, top: '#3170bd', horizon: '#d9d6c4', ground: '#726e62', sunColor: '#ffe6b8', moonColor: '#e6efff',
    dirColor: '#ffe4b6', dirInt: 3.35, hemiSky: '#b3c8df', hemiGround: '#6d5c45', hemiInt: 0.98,
    cloudDark: '#7d8598', cloudLit: '#ffe7c8', fog: '#cfc6b0', fogDensity: 0.0019,
    exposure: 1.12, stars: 0.0, window: 1.0, lantern: 0.35,
    deep: '#07405a', shallow: '#1b858f', foam: '#ebe7dc', specColor: '#ffe0ab', specStrength: 3.2,
    cloudReflect: '#bcb6ab', mist: 0.16,
  },
  {
    h: 18.3, top: '#3769ae', horizon: '#ffbb78', ground: '#5e534c', sunColor: '#ffd393', moonColor: '#e6efff',
    dirColor: '#ffb25e', dirInt: 3.15, hemiSky: '#a9b5d6', hemiGround: '#6b513a', hemiInt: 0.87,
    cloudDark: '#6e5e7a', cloudLit: '#ffc27c', fog: '#d9a273', fogDensity: 0.0021,
    exposure: 1.13, stars: 0.0, window: 1.8, lantern: 0.7,
    deep: '#093a58', shallow: '#287c86', foam: '#ecd8c2', specColor: '#ffb45e', specStrength: 3.8,
    cloudReflect: '#cd9f80', mist: 0.2,
  },
  {
    h: 19.15, top: '#2a3f80', horizon: '#ff814f', ground: '#3a2f45', sunColor: '#ffb26a', moonColor: '#e6efff',
    dirColor: '#ff8642', dirInt: 2.65, hemiSky: '#8a7ba8', hemiGround: '#5a3a33', hemiInt: 0.74,
    cloudDark: '#473a61', cloudLit: '#ff9260', fog: '#c36f61', fogDensity: 0.0023,
    exposure: 1.13, stars: 0.05, window: 2.8, lantern: 1.05,
    deep: '#0d2a45', shallow: '#39566a', foam: '#e1b6a8', specColor: '#ff8e4f', specStrength: 4.0,
    cloudReflect: '#a9686a', mist: 0.22,
  },
  {
    h: 19.8, top: '#172550', horizon: '#bc6478', ground: '#19182b', sunColor: '#ff9c74', moonColor: '#e6efff',
    dirColor: '#bf7c9a', dirInt: 1.0, hemiSky: '#5c5f91', hemiGround: '#2e2430', hemiInt: 0.6,
    cloudDark: '#25233b', cloudLit: '#ad5f76', fog: '#734f68', fogDensity: 0.0026,
    exposure: 1.1, stars: 0.3, window: 3.3, lantern: 1.2,
    deep: '#07172b', shallow: '#2c3d55', foam: '#b3a9bd', specColor: '#e79a9c', specStrength: 2.2,
    cloudReflect: '#5e4a64', mist: 0.24,
  },
  {
    h: 20.8, top: '#08112b', horizon: '#25335a', ground: '#070b15', sunColor: '#ffcf9f', moonColor: '#e6efff',
    dirColor: '#9d9ac6', dirInt: 0.62, hemiSky: '#3a4670', hemiGround: '#12131c', hemiInt: 0.48,
    cloudDark: '#101627', cloudLit: '#42476a', fog: '#1c2842', fogDensity: 0.0026,
    exposure: 1.08, stars: 0.75, window: 3.6, lantern: 1.25,
    deep: '#04101f', shallow: '#18324a', foam: '#9ea9c3', specColor: '#bac6ee', specStrength: 1.6,
    cloudReflect: '#27314e', mist: 0.16,
  },
  { h: 22.2, ...N },
  { h: 24.0, ...N },
]

const COLOR_KEYS = [
  'top', 'horizon', 'ground', 'sunColor', 'moonColor', 'dirColor', 'hemiSky', 'hemiGround',
  'cloudDark', 'cloudLit', 'fog', 'deep', 'shallow', 'foam', 'specColor', 'cloudReflect',
]
const NUMBER_KEYS = [
  'dirInt', 'hemiInt', 'fogDensity', 'exposure', 'stars', 'window', 'lantern', 'specStrength', 'mist',
]

// Pre-convert keys to linear THREE.Color objects once.
for (const key of ATMOSPHERE_KEYS) {
  for (const k of COLOR_KEYS) key[k] = new THREE.Color(key[k])
}

const DAY_START = 5.8
const DAY_END = 19.65
const SUNRISE_AZ = -8
const SUNSET_AZ = 230
const MAX_ELEV = (64 * Math.PI) / 180

export const MOON_DIR = new THREE.Vector3(-0.43, 0.43, -0.8).normalize()

export function sunDirectionAt(hour) {
  const h = ((hour % 24) + 24) % 24
  let elev
  let az
  if (h >= DAY_START && h <= DAY_END) {
    const prog = (h - DAY_START) / (DAY_END - DAY_START)
    elev = Math.sin(Math.PI * prog) * MAX_ELEV
    az = lerp(SUNRISE_AZ, SUNSET_AZ, prog)
  } else {
    const diff = h > DAY_END ? h - DAY_END : DAY_START - h
    const t = clamp(diff / 4.2, 0, 1)
    elev = -Math.sin((t * Math.PI) / 2) * ((44 * Math.PI) / 180)
    az = ((h > DAY_END ? SUNSET_AZ : SUNRISE_AZ) * Math.PI) / 180
  }
  const ce = Math.cos(elev)
  return new THREE.Vector3(ce * Math.cos(az), Math.sin(elev), ce * Math.sin(az))
}

function sampleKeys(hour) {
  const h = ((hour % 24) + 24) % 24
  let a = ATMOSPHERE_KEYS[0]
  let b = ATMOSPHERE_KEYS[ATMOSPHERE_KEYS.length - 1]
  for (let i = 0; i < ATMOSPHERE_KEYS.length - 1; i++) {
    if (h >= ATMOSPHERE_KEYS[i].h && h <= ATMOSPHERE_KEYS[i + 1].h) {
      a = ATMOSPHERE_KEYS[i]
      b = ATMOSPHERE_KEYS[i + 1]
      break
    }
  }
  const span = b.h - a.h || 1
  const t = smoothstep(0, 1, (h - a.h) / span)
  const out = {}
  for (const k of COLOR_KEYS) out[k] = new THREE.Color().copy(a[k]).lerp(b[k], t)
  for (const k of NUMBER_KEYS) out[k] = lerp(a[k], b[k], t)
  return out
}

function tintColor(base, weather, amt, dim) {
  const c = base.clone()
  c.lerp(weather.tintColor, clamp(amt, 0, 1))
  if (dim !== 1) c.multiplyScalar(dim)
  return c
}

/**
 * Produces every colour, light and shader parameter for a moment in time and
 * a particular weather. Weather values are passed in already interpolated.
 */
export function evaluateAtmosphere(hour, weather) {
  const base = sampleKeys(hour)
  const sunDir = sunDirectionAt(hour)
  const sunElev = sunDir.y
  const sunVis = smoothstep(-0.05, 0.015, sunElev)
  const moonVis = smoothstep(0.04, -0.06, sunElev)
  const isDay = sunElev > -0.012
  const w = weather
  const cover = w.cover
  const dim = w.dim
  const tintAmt = w.tintAmt

  const top = tintColor(base.top, w, tintAmt * 0.72, lerp(1, dim, 0.28))
  const horizon = tintColor(base.horizon, w, tintAmt * 0.82, lerp(1, dim, 0.22))
  const ground = tintColor(base.ground, w, tintAmt * 0.7, lerp(1, dim, 0.25))
  let fog = tintColor(base.fog, w, tintAmt * 0.76, lerp(1, dim, 0.18))
  if (w.fogMix > 0) {
    const fogTarget = w.tintColor.clone().multiplyScalar(0.22 + 0.78 * lerp(1, dim, 0.3))
    fog.lerp(fogTarget, w.fogMix * 0.75)
  }
  const cloudDark = tintColor(base.cloudDark, w, tintAmt * 0.45, lerp(1, dim, 0.35))
  const cloudLit = tintColor(base.cloudLit, w, tintAmt * 0.5, lerp(1, dim, 0.5))
  const deep = tintColor(base.deep, w, tintAmt * 0.45, lerp(1, dim, 0.22))
  const shallow = tintColor(base.shallow, w, tintAmt * 0.38, lerp(1, dim, 0.18))
  const foam = tintColor(base.foam, w, tintAmt * 0.42, lerp(1, dim, 0.16))
  const cloudReflect = tintColor(base.cloudReflect, w, tintAmt * 0.55, lerp(1, dim, 0.4))

  const lightDim = lerp(1, dim, 0.88)
  const dirColor = tintColor(base.dirColor, w, tintAmt * 0.45, lightDim)
  const hemiSky = tintColor(base.hemiSky, w, tintAmt * 0.45, lightDim)
  const hemiGround = tintColor(base.hemiGround, w, tintAmt * 0.35, lightDim)
  const sunColor = tintColor(base.sunColor, w, tintAmt * 0.35, 1)
  const moonColor = tintColor(base.moonColor, w, 0, 1)

  const specColor = tintColor(isDay ? base.specColor : moonColor, w, tintAmt * 0.4, 1)
  const specStrength = base.specStrength * w.specMul * (isDay ? lerp(0.25, 1, sunVis) : 1.05)
  const fogDensity = base.fogDensity + w.fogAdd

  return {
    sunDir,
    moonDir: MOON_DIR.clone(),
    sunVis,
    moonVis,
    lightDir: isDay ? sunDir : MOON_DIR,
    lightIsMoon: !isDay,
    dirIntensity: base.dirInt * lightDim,
    hemiIntensity: base.hemiInt * lerp(1, dim, 0.72) * 1.02,
    dirColor,
    hemiSky,
    hemiGround,
    sunColor,
    moonColor,
    specColor,
    specDir: isDay ? sunDir : MOON_DIR,
    specStrength,
    specPower: lerp(190, 55, clamp(w.storm + w.rain * 0.4, 0, 1)),
    specVis: clamp(sunVis + moonVis, 0, 1),
    sky: {
      top, horizon, ground, cloudDark, cloudLit, fog,
      stars: base.stars * lerp(1.05, 0.25, cover * 0.7),
      cloudCover: cover,
      cloudSharp: w.cloudSharp,
      mist: clamp(base.mist * (1 + cover * 0.35) + w.fogMix * 0.55 + w.rain * 0.1 + w.storm * 0.08, 0, 1),
      sunColor, moonColor, sunVis, moonVis,
    },
    ocean: {
      top, horizon, cloudReflect, deep, shallow, foam, fog,
      waveAmp: w.waveAmp,
      storm: w.storm,
      rain: w.rain,
      foamStrength: w.foam,
      cloudCover: cover,
      fogDensity,
      specColor,
      specDir: isDay ? sunDir : MOON_DIR,
      specStrength,
      specPower: lerp(190, 55, clamp(w.storm + w.rain * 0.4, 0, 1)),
      specVis: clamp(sunVis + moonVis, 0, 1),
    },
    fogColor: fog,
    fogDensity,
    exposure: base.exposure * w.expMul,
    windowGlow: base.window * lerp(1, 0.82, w.storm * 0.5),
    lanternGlow: base.lantern,
    lightDim,
    wetness: w.wet,
    wind: w.wind,
    rain: w.rain,
    storm: w.storm,
  }
}

export function createWeatherState(preset) {
  return {
    cover: preset.cover, dim: preset.dim, fogAdd: preset.fogAdd, rain: preset.rain, wet: preset.wet,
    wind: preset.wind, waveAmp: preset.waveAmp, storm: preset.storm, foam: preset.foam,
    tint: preset.tintColor.clone(), tintAmt: preset.tintAmt, specMul: preset.specMul,
    cloudSharp: preset.cloudSharp, fogMix: preset.fogMix, expMul: preset.expMul, sound: preset.sound,
    tintColor: preset.tintColor.clone(),
  }
}

export function blendWeather(current, target, alpha) {
  for (const k of ['cover', 'dim', 'fogAdd', 'rain', 'wet', 'wind', 'waveAmp', 'storm', 'foam', 'tintAmt', 'specMul', 'cloudSharp', 'fogMix', 'expMul', 'sound']) {
    current[k] = lerp(current[k], target[k], alpha)
  }
  current.tint.lerp(target.tintColor, alpha)
  current.tintColor.copy(current.tint)
}
