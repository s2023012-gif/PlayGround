// Narrative, HUD definitions and small text helpers shared by the game and UI.

export const BRAZIER_LORE = {
  wayfarer: {
    region: 'The approach trail',
    lore: 'First lit by pilgrims climbing up from the southern landing. Its embers keep the trail legible in sea mist.',
  },
  courtyard: {
    region: 'Inside the gatehouse',
    lore: 'Soldiers and gulls alike warmed themselves here. On feast nights the whole yard smelled of woodsmoke and salt.',
  },
  westwalk: {
    region: 'Below the western wall',
    lore: 'Wardens paced this wall at dusk, watching the western water for sails — or for weather.',
  },
  seaward: {
    region: 'The eastern meadow',
    lore: 'Turned toward the open sea, it once guided fishing skiffs home through fog thick enough to drink.',
  },
  lantern: {
    region: 'On the path to the light',
    lore: 'The last flame before the lighthouse. Sailors say the tower wakes when this one burns.',
  },
}

export const LANDMARKS = [
  {
    id: 'rise', title: "Wayfarer's Rise", x: 12.2, z: 41.2, r: 9.0,
    lore: 'The southern path begins in wind-bent grass and wildflowers. Far below, the sea breaks white against the cliffs.',
  },
  {
    id: 'gatehouse', title: 'The Gatehouse', x: 0, z: 12.4, r: 6.6,
    lore: "Twin drum towers flank a raised portcullis. Over the arch, weathered but legible: 'Hold the light, hold the tide.'",
  },
  {
    id: 'courtyard', title: 'The Outer Courtyard', x: -0.5, z: -1.2, r: 8.2,
    lore: 'A working ward: well, stores, benches and the great clock overhead. The old paving still rings underfoot.',
  },
  {
    id: 'keep', title: "The Warden's Keep", x: -7.7, z: -11.9, r: 8.2,
    lore: 'The oldest stones of Tidewatch. Its tall chimneys have been cold for a generation.',
  },
  {
    id: 'hall', title: 'The Great Hall', x: 6.95, z: -12.9, r: 7.2,
    lore: 'Muster hall and storehouse. Its steep slate roof and gilded flèche are the first thing ships see at dawn.',
  },
  {
    id: 'watch', title: 'The Grand Watch', x: 13.1, z: -11.8, r: 6.3,
    lore: 'Its clock has kept time for two centuries. From the balcony a watchman could see thirty leagues down the coast.',
  },
  {
    id: 'lighthouse', title: 'Tidewatch Light', x: 47, z: 5.5, r: 9.0,
    lore: 'Whitewashed, slate-capped and patient. Its lamp turns by clockwork older than anyone now living.',
  },
  {
    id: 'headland', title: 'The Seaward Headland', x: 55.2, z: 15.2, r: 8.5,
    lore: 'Past the light, the meadow ends in a sheer fall of stone. On clear evenings the western isles float like clouds on the horizon.',
  },
]

export const LANDMARK_BY_ID = Object.fromEntries(LANDMARKS.map((l) => [l.id, l]))

export function wrapHour(h) {
  return ((h % 24) + 24) % 24
}

export function wrapDelta(k) {
  // Shortest signed difference between two hours, in (-12, 12].
  return ((k + 36) % 24) - 12
}

export function phaseForHour(hour) {
  const h = wrapHour(hour)
  if (h >= 5 && h < 12) return { id: 'morning', label: 'Morning', icon: 'sunrise' }
  if (h >= 12 && h < 17.5) return { id: 'afternoon', label: 'Afternoon', icon: 'sun' }
  if (h >= 17.5 && h < 20.6) return { id: 'evening', label: 'Evening', icon: 'sunset' }
  return { id: 'night', label: 'Night', icon: 'moon' }
}

export function formatHour(hour) {
  const h = wrapHour(hour)
  let hh = Math.floor(h)
  let mm = Math.floor((h - hh) * 60)
  if (mm >= 60) { mm = 0; hh = (hh + 1) % 24 }
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`
}

export function timeOfDayWord(hour) {
  const h = wrapHour(hour)
  if (h < 4.8) return 'Deep night'
  if (h < 6.3) return 'First light'
  if (h < 8.5) return 'Early morning'
  if (h < 12) return 'Late morning'
  if (h < 15) return 'Early afternoon'
  if (h < 17.5) return 'Golden afternoon'
  if (h < 19.2) return 'Sunset'
  if (h < 20.6) return 'Dusk'
  if (h < 23) return 'Night'
  return 'Midnight'
}

export function windLabel(wind) {
  if (wind < 0.25) return 'Still air'
  if (wind < 0.45) return 'Light breeze'
  if (wind < 0.66) return 'Fresh breeze'
  if (wind < 0.88) return 'Strong wind'
  return 'Gale'
}

export function seaStateLabel(waveAmp) {
  if (waveAmp < 0.6) return 'Calm sea'
  if (waveAmp < 0.9) return 'Gentle swell'
  if (waveAmp < 1.25) return 'Rolling swell'
  if (waveAmp < 1.65) return 'Rough sea'
  return 'Heavy sea'
}

const ICONS = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.3M12 19.7V22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2 12h2.3M19.7 12H22M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/>',
  sunrise: '<path d="M2 18h20M12 3v5M8.8 6.2 12 3l3.2 3.2M6.5 15a5.5 5.5 0 0 1 11 0M2.8 14l1.9 1M21.2 14l-1.9 1"/>',
  sunset: '<path d="M2 18h20M12 8V3M8.8 4.8 12 8l3.2-3.2M6.5 15a5.5 5.5 0 0 1 11 0M2.8 14l1.9 1M21.2 14l-1.9 1"/>',
  moon: '<path d="M20 15.4A8.6 8.6 0 0 1 8.6 4 8.6 8.6 0 1 0 20 15.4Z"/>',
  cloud: '<path d="M17.4 19H7.2a4.5 4.5 0 0 1-.7-8.95A6 6 0 0 1 18 11.4a3.85 3.85 0 0 1-.6 7.6Z"/>',
  rain: '<path d="M17.4 16H7.2a4.5 4.5 0 0 1-.7-8.95A6 6 0 0 1 18 8.4a3.85 3.85 0 0 1-.6 7.6Z"/><path d="M8 19v2M12 19.5v2.5M16 19v2"/>',
  storm: '<path d="M17.4 15.5H7.2a4.5 4.5 0 0 1-.7-8.95A6 6 0 0 1 18 7.9a3.85 3.85 0 0 1-.6 7.6Z"/><path d="m12.5 11-2.4 4.4h3.2L11 21"/>',
  fog: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h17M5 16h11M16 16h3"/>',
  flame: '<path d="M12 22c4.1 0 7-2.9 7-7 0-3-2.1-5.2-3.8-7.1.2 1.7-.7 2.9-1.8 3.4.2-2.9-1.2-5.6-3.6-7.8.2 3.3-1.8 5.2-3.4 7C5.1 12.2 5 13.7 5 15c0 4.1 2.9 7 7 7Z"/>',
  flameSmall: '<path d="M12 21c3 0 5.2-2.1 5.2-5.2 0-2.2-1.6-3.9-2.8-5.3.1 1.3-.5 2.1-1.3 2.5.1-2.2-.9-4.2-2.7-5.8.2 2.5-1.3 3.9-2.5 5.2C6.8 13.7 6.8 14.8 6.8 15.8 6.8 18.9 9 21 12 21Z"/>',
  soundOn: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z"/><path d="M15.5 8.7a4.8 4.8 0 0 1 0 6.6M18.4 6a8.7 8.7 0 0 1 0 12"/>',
  soundOff: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z"/><path d="m15.8 9.3 4.4 5.4M20.2 9.3l-4.4 5.4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.4 9.2a2.7 2.7 0 1 1 4.3 2.2c-.9.7-1.7 1.2-1.7 2.4"/><circle cx="12" cy="17.1" r="0.7" fill="currentColor" stroke="none"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  sky: '<path d="M12 3v3M5.6 5.6l2.1 2.1M3 12h3M18 12h3M16.3 7.7l2.1-2.1"/><path d="M8 17.5h8.2a3.6 3.6 0 0 0 .6-7.15A5.2 5.2 0 0 0 7.2 11 3.3 3.3 0 0 0 8 17.5Z"/>',
  wind: '<path d="M3 8h10.5a2.7 2.7 0 1 0-2.7-2.7M3 12h15a2.7 2.7 0 1 1-2.7 2.7M3 16h7a2.4 2.4 0 1 1-2.4 2.4"/>',
  lighthouse: '<path d="M9.5 21 11 8h2l1.5 13M8 21h8M10.2 8h3.6M10.8 5.5h2.4M12 3v2.5M7.5 8.6 6 7M16.5 8.6 18 7"/>',
  landmark: '<path d="M12 21s6.8-5.4 6.8-10.7a6.8 6.8 0 1 0-13.6 0C5.2 15.6 12 21 12 21Z"/><circle cx="12" cy="10.2" r="2.3"/>',
  scroll: '<path d="M7 4h11a2 2 0 0 1 2 2v1h-4M7 4a2 2 0 0 0-2 2v0a2 2 0 0 0 2 2h1M6 8v10a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-1h-4M8 12h8M8 15.5h5"/>',
  check: '<path d="m5 12.5 4.2 4.2L19 6.8"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  mouse: '<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v4"/>',
  pin: '<circle cx="12" cy="12" r="3"/>',
}

/** Inline stroke icon markup (24x24 viewBox, inherits currentColor). */
export function icon(name, size = 16, stroke = 1.7) {
  return `<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`
}

export const TIME_ICONS = { morning: 'sunrise', afternoon: 'sun', evening: 'sunset', night: 'moon' }
export const WEATHER_ICONS = { clear: 'sun', cloudy: 'cloud', rain: 'rain', storm: 'storm', fog: 'fog' }
