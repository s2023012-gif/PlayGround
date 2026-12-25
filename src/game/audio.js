// Fully procedural ambience: surf, wind, rain, distant gulls, bells and footfalls.
// No audio files are shipped; everything is synthesised with Web Audio.

export class AmbientAudio {
  constructor() {
    this.ctx = null
    this.master = null
    this.enabled = true
    this.started = false
    this.nodes = {}
    this.gullTimer = 4 + Math.random() * 5
    this.lastUpdate = 0
  }

  start() {
    if (this.started) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {})
      return
    }
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return
    try {
      this.ctx = new AC()
    } catch {
      this.ctx = null
      return
    }
    this.started = true
    const ctx = this.ctx

    this.master = ctx.createGain()
    this.master.gain.value = this.enabled ? 0.85 : 0
    this.master.connect(ctx.destination)

    // ---- Shared noise buffers ------------------------------------------------
    const seconds = 4
    const len = Math.floor(ctx.sampleRate * seconds)
    const brown = ctx.createBuffer(1, len, ctx.sampleRate)
    const white = ctx.createBuffer(1, len, ctx.sampleRate)
    {
      const b = brown.getChannelData(0)
      const w = white.getChannelData(0)
      let last = 0
      for (let i = 0; i < len; i++) {
        const v = Math.random() * 2 - 1
        w[i] = v * 0.7
        last = (last + 0.018 * v) / 1.018
        b[i] = last * 3.4
      }
    }
    this.buffers = { brown, white }

    const loop = (buffer) => {
      const src = ctx.createBufferSource()
      src.buffer = buffer
      src.loop = true
      src.start(0, Math.random() * buffer.duration)
      return src
    }

    // ---- Ocean swell ---------------------------------------------------------
    const oceanGain = ctx.createGain()
    oceanGain.gain.value = 0.11
    const oceanLP = ctx.createBiquadFilter()
    oceanLP.type = 'lowpass'
    oceanLP.frequency.value = 520
    oceanLP.Q.value = 0.3
    loop(brown).connect(oceanLP)
    oceanLP.connect(oceanGain)
    oceanGain.connect(this.master)
    // Slow breathing of the swell.
    {
      const lfo = ctx.createOscillator()
      lfo.frequency.value = 0.085
      const lg = ctx.createGain()
      lg.gain.value = 0.045
      lfo.connect(lg).connect(oceanGain.gain)
      lfo.start()
      const lfo2 = ctx.createOscillator()
      lfo2.frequency.value = 0.052
      const lg2 = ctx.createGain()
      lg2.gain.value = 170
      lfo2.connect(lg2).connect(oceanLP.frequency)
      lfo2.start()
    }

    // Wash of breaking waves (mid band, slightly faster pulse).
    const washGain = ctx.createGain()
    washGain.gain.value = 0.028
    const washBP = ctx.createBiquadFilter()
    washBP.type = 'bandpass'
    washBP.frequency.value = 1050
    washBP.Q.value = 0.55
    loop(brown).connect(washBP)
    washBP.connect(washGain)
    washGain.connect(this.master)
    {
      const lfo = ctx.createOscillator()
      lfo.frequency.value = 0.13
      const lg = ctx.createGain()
      lg.gain.value = 0.022
      lfo.connect(lg).connect(washGain.gain)
      lfo.start()
    }

    // ---- Wind ----------------------------------------------------------------
    const windGain = ctx.createGain()
    windGain.gain.value = 0.05
    const windBP = ctx.createBiquadFilter()
    windBP.type = 'bandpass'
    windBP.frequency.value = 430
    windBP.Q.value = 0.8
    loop(brown).connect(windBP)
    windBP.connect(windGain)
    windGain.connect(this.master)
    {
      const lfo = ctx.createOscillator()
      lfo.frequency.value = 0.11
      const lg = ctx.createGain()
      lg.gain.value = 140
      lfo.connect(lg).connect(windBP.frequency)
      lfo.start()
      const lfo2 = ctx.createOscillator()
      lfo2.frequency.value = 0.19
      const lg2 = ctx.createGain()
      lg2.gain.value = 0.018
      lfo2.connect(lg2).connect(windGain.gain)
      lfo2.start()
    }

    // ---- Rain and storm rumble ----------------------------------------------
    const rainGain = ctx.createGain()
    rainGain.gain.value = 0
    const rainHP = ctx.createBiquadFilter()
    rainHP.type = 'highpass'
    rainHP.frequency.value = 1100
    const rainLP = ctx.createBiquadFilter()
    rainLP.type = 'lowpass'
    rainLP.frequency.value = 6800
    loop(white).connect(rainHP)
    rainHP.connect(rainLP)
    rainLP.connect(rainGain)
    rainGain.connect(this.master)

    const rumbleGain = ctx.createGain()
    rumbleGain.gain.value = 0
    const rumbleLP = ctx.createBiquadFilter()
    rumbleLP.type = 'lowpass'
    rumbleLP.frequency.value = 150
    loop(brown).connect(rumbleLP)
    rumbleLP.connect(rumbleGain)
    rumbleGain.connect(this.master)

    this.nodes = { oceanGain, washGain, windGain, windBP, rainGain, rumbleGain }
  }

  setEnabled(on) {
    this.enabled = !!on
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.enabled ? 0.85 : 0, this.ctx.currentTime, 0.06)
    }
  }

  /** Nudge the continuous layers to follow the live weather. */
  update(params, dt) {
    if (!this.started || !this.ctx) return
    const ctx = this.ctx
    const t = ctx.currentTime
    this.lastUpdate = t
    const wave = params.waveAmp || 0
    const wind = params.wind || 0
    const rain = params.rain || 0
    const storm = params.storm || 0
    const n = this.nodes
    n.oceanGain.gain.setTargetAtTime(0.055 + wave * 0.05 + storm * 0.045, t, 0.6)
    n.washGain.gain.setTargetAtTime(0.015 + wave * 0.017 + storm * 0.014, t, 0.6)
    n.windGain.gain.setTargetAtTime(0.022 + wind * wind * 0.105, t, 0.6)
    n.windBP.frequency.setTargetAtTime(360 + wind * 460 + rain * 120, t, 0.8)
    n.rainGain.gain.setTargetAtTime(rain * 0.062 + storm * 0.03, t, 0.5)
    n.rumbleGain.gain.setTargetAtTime(storm * 0.075, t, 0.6)

    // A few gulls when the weather is fair.
    this.gullTimer -= dt
    if (this.gullTimer <= 0) {
      this.gullTimer = 6 + Math.random() * 10
      if (rain < 0.45 && storm < 0.3 && this.enabled) this.seagull()
    }
  }

  // ---- One-shot voices -------------------------------------------------------

  seagull() {
    const ctx = this.ctx
    if (!ctx) return
    const now = ctx.currentTime
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null
    const out = ctx.createGain()
    out.gain.value = 0.55
    const bp = ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.frequency.value = 1750
    bp.Q.value = 1.1
    bp.connect(out)
    if (pan) { pan.pan.value = Math.random() * 1.5 - 0.75; out.connect(pan); pan.connect(this.master) }
    else out.connect(this.master)
    const calls = 2 + Math.floor(Math.random() * 2)
    const pitch = 0.86 + Math.random() * 0.3
    for (let i = 0; i < calls; i++) {
      const t0 = now + i * (0.26 + Math.random() * 0.05)
      const dur = 0.2 + Math.random() * 0.06
      const osc = ctx.createOscillator()
      osc.type = 'sawtooth'
      osc.frequency.setValueAtTime(1450 * pitch, t0)
      osc.frequency.exponentialRampToValueAtTime(980 * pitch, t0 + dur * 0.55)
      osc.frequency.exponentialRampToValueAtTime(1320 * pitch, t0 + dur)
      const g = ctx.createGain()
      g.gain.setValueAtTime(0, t0)
      g.gain.linearRampToValueAtTime(0.036, t0 + 0.035)
      g.gain.exponentialRampToValueAtTime(0.0008, t0 + dur)
      osc.connect(g)
      g.connect(bp)
      osc.start(t0)
      osc.stop(t0 + dur + 0.03)
    }
  }

  tone(freq, start, dur, peak, type = 'sine') {
    const ctx = this.ctx
    if (!ctx) return
    const t0 = ctx.currentTime + start
    const osc = ctx.createOscillator()
    osc.type = type
    osc.frequency.value = freq
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t0)
    g.gain.exponentialRampToValueAtTime(peak, t0 + Math.min(0.09, dur * 0.2))
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
    osc.connect(g)
    g.connect(this.master)
    osc.start(t0)
    osc.stop(t0 + dur + 0.05)
  }

  noiseBurst({ dur = 0.3, peak = 0.1, type = 'bandpass', freq = 800, q = 0.8, endFreq = null, attack = 0.01, delay = 0 }) {
    const ctx = this.ctx
    if (!ctx) return
    const t0 = ctx.currentTime + delay
    const src = ctx.createBufferSource()
    src.buffer = this.buffers.white
    src.loop = true
    const filter = ctx.createBiquadFilter()
    filter.type = type
    filter.frequency.setValueAtTime(freq, t0)
    if (endFreq) filter.frequency.exponentialRampToValueAtTime(endFreq, t0 + dur)
    filter.Q.value = q
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t0)
    g.gain.exponentialRampToValueAtTime(peak, t0 + attack)
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
    src.connect(filter)
    filter.connect(g)
    g.connect(this.master)
    src.start(t0, Math.random() * 2)
    src.stop(t0 + dur + 0.05)
  }

  footstep(intensity = 0.6) {
    if (!this.ctx || !this.enabled) return
    this.noiseBurst({ dur: 0.11, peak: 0.028 * intensity, type: 'bandpass', freq: 420 + Math.random() * 380, q: 0.9, endFreq: 240, attack: 0.006 })
    this.noiseBurst({ dur: 0.07, peak: 0.012 * intensity, type: 'lowpass', freq: 220, q: 0.4, attack: 0.004, delay: 0.02 })
  }

  discovery() {
    if (!this.ctx || !this.enabled) return
    this.tone(659.25, 0, 1.9, 0.05, 'sine')
    this.tone(987.77, 0.11, 2.1, 0.04, 'sine')
    this.tone(1318.5, 0.22, 1.6, 0.022, 'triangle')
  }

  kindle() {
    if (!this.ctx || !this.enabled) return
    // Soft rush of flame...
    this.noiseBurst({ dur: 1.35, peak: 0.085, type: 'bandpass', freq: 240, q: 0.7, endFreq: 1100, attack: 0.22 })
    // ...and a warm bell chime.
    const notes = [392, 587.33, 783.99, 1174.66]
    notes.forEach((f, i) => {
      this.tone(f, 0.12 + i * 0.13, 2.9 - i * 0.2, 0.065 - i * 0.008, 'sine')
      this.tone(f * 2, 0.12 + i * 0.13, 1.5, 0.016, 'triangle')
    })
  }

  completion() {
    if (!this.ctx || !this.enabled) return
    const chord = [261.63, 392, 523.25, 659.25, 783.99, 1046.5]
    chord.forEach((f, i) => {
      this.tone(f, i * 0.17, 5.4 - i * 0.25, 0.055, 'sine')
      this.tone(f, i * 0.17 + 0.02, 3.0, 0.02, 'triangle')
    })
    this.tone(196, 0, 5.5, 0.055, 'sine')
  }

  thunder() {
    if (!this.ctx || !this.enabled) return
    // Low rolling crack followed by a long rumble.
    const delay = 0.12 + Math.random() * 0.4
    this.noiseBurst({ dur: 0.35, peak: 0.22, type: 'lowpass', freq: 520, q: 0.4, endFreq: 120, attack: 0.015, delay })
    this.noiseBurst({ dur: 3.8, peak: 0.34, type: 'lowpass', freq: 140, q: 0.5, endFreq: 48, attack: 0.25, delay: delay + 0.08 })
    this.noiseBurst({ dur: 2.4, peak: 0.07, type: 'bandpass', freq: 190, q: 0.7, endFreq: 80, attack: 0.3, delay: delay + 0.5 })
  }
}
