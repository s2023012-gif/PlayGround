// GLSL for the sky dome, ocean, flames, banners, beacons and lighthouse beam.

export const skyVertex = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`

export const skyFragment = /* glsl */ `
  precision highp float;
  uniform vec3 uTop;
  uniform vec3 uHorizon;
  uniform vec3 uGround;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uSunVis;
  uniform vec3 uMoonDir;
  uniform vec3 uMoonColor;
  uniform float uMoonVis;
  uniform float uStars;
  uniform float uCloudCover;
  uniform vec3 uCloudDark;
  uniform vec3 uCloudLit;
  uniform vec2 uCloudOffset;
  uniform float uTime;
  uniform float uFlash;
  uniform float uCloudSharp;
  uniform float uStorm;
  varying vec3 vDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm4(vec2 p) {
    float s = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      s += a * noise(p);
      p = rot * p * 2.03 + 11.7;
      a *= 0.5;
    }
    return s / 0.9375;
  }
  float stars(vec3 d) {
    vec3 c = d * 320.0;
    vec3 id = floor(c);
    vec3 f = fract(c) - 0.5;
    float n = hash31(id);
    float present = step(0.83, n);
    float s = present * smoothstep(0.24, 0.02, length(f));
    float tw = 0.72 + 0.28 * sin(uTime * (1.2 + n * 3.0) + n * 60.0);
    vec3 c2 = d * 560.0;
    vec3 id2 = floor(c2);
    vec3 f2 = fract(c2) - 0.5;
    float n2 = hash31(id2 + 17.0);
    float s2 = step(0.9, n2) * smoothstep(0.2, 0.0, length(f2));
    return s * tw + s2 * 0.55;
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    float up = clamp(h, 0.0, 1.0);

    vec3 sky = mix(uHorizon, uTop, pow(up, 0.44));
    // Below the horizon the sea and fog hide the sky, but keep it coherent.
    sky = mix(sky, uGround, smoothstep(0.0, -0.12, h));

    float sd = max(dot(d, uSunDir), 0.0);
    float md = max(dot(d, uMoonDir), 0.0);

    // Broad atmospheric glow around the sun.
    float lowGlow = pow(1.0 - up, 5.0) * (0.25 + 0.75 * pow(sd, 2.5));
    sky += uSunColor * uSunVis * (lowGlow * 0.32 + pow(sd, 9.0) * 0.18 + pow(sd, 90.0) * 0.4);

    // Stars, strongest at the zenith and dimmed near the horizon haze.
    float st = 0.0;
    if (uStars > 0.002 && h > 0.0) {
      st = stars(d) * smoothstep(-0.02, 0.2, h);
      sky += vec3(0.82, 0.89, 1.0) * st * uStars;
    }

    // Moon disc with soft maria shading and a cool halo.
    if (uMoonVis > 0.002) {
      vec3 mr = normalize(cross(vec3(0.0, 1.0, 0.0), uMoonDir));
      vec3 mu = cross(uMoonDir, mr);
      vec2 mp = vec2(dot(d, mr), dot(d, mu)) * 56.0;
      float disc = 1.0 - smoothstep(0.455, 0.49, length(mp));
      float maria = 0.8 + 0.2 * fbm4(mp * 5.0 + 4.0);
      float phase = smoothstep(0.66, 0.94, dot(normalize(mp + vec2(0.001)), vec2(-0.45, 0.35)));
      float lit = mix(0.55, 1.0, phase);
      sky += uMoonColor * uMoonVis * (disc * (1.55 + 0.5 * maria) * lit + pow(md, 650.0) * 0.5 + pow(md, 40.0) * 0.07);

      // A handful of brighter stars are faintly veiled by moonlight.
      sky -= vec3(0.82, 0.89, 1.0) * st * 0.25 * uMoonVis;
    }

    // Sun disc and tight corona.
    float sunDisc = smoothstep(0.99988, 0.99996, sd);
    sky += uSunColor * uSunVis * (sunDisc * 3.2 + pow(sd, 520.0) * 0.7);

    // Cloud deck projected onto a dome-like plane.
    float cloudAlpha = 0.0;
    vec3 cloudCol = uCloudDark;
    if (h > -0.04) {
      vec2 cp = d.xz / (max(h, 0.0) + 0.17);
      vec2 uv = cp * 0.82 + uCloudOffset;
      float w = fbm4(uv * 0.62 + vec2(3.7, 1.2));
      vec2 wuv = uv + (w - 0.5) * vec2(1.5, 0.9);
      float n1 = fbm4(wuv);
      float n2 = fbm4(wuv * 2.35 + vec2(8.3, 2.1));
      float n = n1 * 0.68 + n2 * 0.32;
      float th = mix(0.66, 0.12, smoothstep(0.0, 1.0, uCloudCover));
      float dens = smoothstep(th, th + 0.27, n);
      // Keep a little texture in the densest storm decks.
      dens = mix(dens, smoothstep(0.0, 1.0, dens), uCloudSharp);

      // Thin high veil for depth.
      float wisp = smoothstep(0.56, 0.8, fbm4(uv * 2.7 + uCloudOffset * 0.35 + 17.0));
      float hfade = smoothstep(-0.015, 0.16, h);
      float alpha = clamp(dens + wisp * 0.24 * (1.0 - dens), 0.0, 1.0) * hfade;

      float lit = clamp((n - th) * 2.4 + 0.32, 0.0, 1.0);
      float underlit = pow(max(dot(d, uSunDir) * 0.5 + 0.5, 0.0), 2.6);
      float sunFacing = pow(sd, 3.0);
      vec3 c = mix(uCloudDark, uCloudLit, clamp(lit * 0.8 + underlit * 0.38, 0.0, 1.0));
      // Silver lining on thinner cloud near the sun.
      c += uSunColor * uSunVis * sunFacing * (1.0 - dens * 0.6) * 0.55;
      // Tall billows catch more light at their crests.
      c += uCloudLit * smoothstep(0.55, 0.85, n2) * 0.22 * (0.4 + 0.6 * underlit);
      // Darker bellies in heavy cloud.
      c *= mix(1.0, 0.68, smoothstep(0.35, 0.9, dens) * (0.4 + 0.6 * uCloudSharp));
      cloudCol = c;
      cloudAlpha = alpha;

      sky = mix(sky, cloudCol, alpha);
      // Fade stars behind broken cloud.
      st *= (1.0 - alpha);
    }

    // Lightning lights the whole deck from inside.
    sky += vec3(0.72, 0.8, 1.0) * uFlash * (0.25 + 0.75 * cloudAlpha);
    sky += uCloudLit * uFlash * cloudAlpha * 1.8;
    sky += vec3(0.65, 0.74, 0.95) * uStorm * 0.025;

    // Thin horizon haze unifies the sky, mountains and sea.
    float haze = exp(-max(h, 0.0) * 13.0);
    sky = mix(sky, mix(uHorizon, uCloudLit, cloudAlpha * 0.55 + 0.12), haze * 0.42);

    gl_FragColor = vec4(sky, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

export const oceanVertex = /* glsl */ `
  uniform float uTime;
  uniform float uWaveAmp;
  varying vec3 vWorld;

  float swell(vec2 p) {
    float t = uTime;
    float a = sin(dot(p, vec2(0.86, 0.5)) * 0.085 + t * 0.72) * 0.55;
    a += sin(dot(p, vec2(-0.42, 0.91)) * 0.15 + t * 1.05) * 0.3;
    a += sin(dot(p, vec2(0.7, -0.72)) * 0.26 + t * 1.6) * 0.15;
    a += sin(dot(p, vec2(-0.9, -0.3)) * 0.55 + t * 2.15) * 0.06;
    return a * uWaveAmp;
  }

  void main() {
    vec3 p = position;
    p.y += swell(p.xz);
    vec4 wp = modelMatrix * vec4(p, 1.0);
    vWorld = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`

export const oceanFragment = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uWaveAmp;
  uniform float uStorm;
  uniform float uRain;
  uniform vec3 uTop;
  uniform vec3 uHorizon;
  uniform vec3 uCloudReflect;
  uniform vec3 uDeepColor;
  uniform vec3 uShallowColor;
  uniform vec3 uFoamColor;
  uniform vec3 uSpecColor;
  uniform vec3 uSpecDir;
  uniform float uSpecStrength;
  uniform float uSpecPower;
  uniform float uSpecVis;
  uniform float uFoamStrength;
  uniform float uCloudCover;
  uniform sampler2D uBedMap;
  uniform vec2 uMapMin;
  uniform float uMapSize;
  uniform float uMapLow;
  uniform float uMapHigh;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  varying vec3 vWorld;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm3(vec2 p) {
    float s = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) { s += a * noise(p); p = p * 2.07 + 3.1; a *= 0.5; }
    return s / 0.875;
  }

  vec2 waveGradient(vec2 p) {
    float t = uTime;
    vec2 g = vec2(0.0);
    vec2 d1 = vec2(0.86, 0.5); float k1 = 0.085;
    g += d1 * (k1 * 0.55) * cos(dot(p, d1) * k1 + t * 0.72);
    vec2 d2 = vec2(-0.42, 0.91); float k2 = 0.15;
    g += d2 * (k2 * 0.3) * cos(dot(p, d2) * k2 + t * 1.05);
    vec2 d3 = vec2(0.7, -0.72); float k3 = 0.26;
    g += d3 * (k3 * 0.15) * cos(dot(p, d3) * k3 + t * 1.6);
    vec2 d4 = vec2(-0.9, -0.3); float k4 = 0.55;
    g += d4 * (k4 * 0.06) * cos(dot(p, d4) * k4 + t * 2.15);
    // Wind chop and fine ripples, stronger in rough weather.
    float chop = 1.0 + uStorm * 1.1 + uRain * 0.25;
    vec2 d5 = vec2(0.42, 0.9); float k5 = 1.15;
    g += d5 * (k5 * 0.024) * chop * cos(dot(p, d5) * k5 * 2.2 + t * 2.8);
    vec2 d6 = vec2(-0.8, 0.6); float k6 = 1.7;
    g += d6 * (k6 * 0.016) * chop * cos(dot(p, d6) * k6 * 2.1 + t * 3.5);
    vec2 d7 = vec2(0.2, -0.98); float k7 = 2.6;
    g += d7 * (k7 * 0.011) * chop * cos(dot(p, d7) * k7 * 2.0 + t * 4.4);
    vec2 d8 = vec2(0.93, -0.36); float k8 = 3.4;
    g += d8 * (k8 * 0.008) * chop * cos(dot(p, d8) * k8 * 2.0 + t * 5.1);
    // Slow noise wrinkles break up any visible periodicity.
    vec2 np = p * 0.38 + vec2(t * 0.11, -t * 0.07);
    float e = 0.22;
    float n0 = fbm3(np);
    g += vec2(fbm3(np + vec2(e, 0.0)) - n0, fbm3(np + vec2(0.0, e)) - n0) * (0.34 + uStorm * 0.35);
    return g * uWaveAmp;
  }

  float bedHeight(vec2 xz) {
    vec2 uv = (xz - uMapMin) / uMapSize;
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return uMapLow;
    return uMapLow + texture2D(uBedMap, uv).r * (uMapHigh - uMapLow);
  }

  void main() {
    vec2 p = vWorld.xz;
    vec2 g = waveGradient(p);
    float normalStrength = 1.9 + uStorm * 0.7;
    vec3 n = normalize(vec3(-g.x * normalStrength, 1.0, -g.y * normalStrength));
    vec3 V = normalize(cameraPosition - vWorld);
    float ndv = max(dot(n, V), 0.0);
    float fres = 0.025 + 0.975 * pow(1.0 - ndv, 5.0);

    float bed = bedHeight(p);
    float depth = max(uMapLow - bed, 0.0);
    float shallowAmt = exp(-depth * 0.24);

    vec3 R = reflect(-V, n);
    R.y = abs(R.y) + 0.015;
    R = normalize(R);
    vec3 refl = mix(uHorizon, uTop, pow(clamp(R.y, 0.0, 1.0), 0.48));
    refl = mix(refl, uCloudReflect, clamp(uCloudCover * 0.55, 0.0, 1.0));

    vec3 waterCol = mix(uDeepColor, uShallowColor, shallowAmt * 0.9);
    // A little light scattering near the surface crests.
    waterCol += uShallowColor * max(g.x * 0.6 + g.y * 0.4, 0.0) * 0.22;

    vec3 col = mix(waterCol, refl, clamp(fres, 0.0, 1.0));

    // Sun or moon glitter path.
    float sdot = max(dot(R, uSpecDir), 0.0);
    float spec = pow(sdot, uSpecPower) * uSpecStrength;
    spec += pow(sdot, uSpecPower * 0.22) * uSpecStrength * 0.22;
    col += uSpecColor * spec * uSpecVis;

    // Shoreline foam, wash lines and storm whitecaps.
    float n1 = fbm3(p * 0.32 + vec2(uTime * 0.16, -uTime * 0.11));
    float n2 = noise(p * 1.15 + vec2(-uTime * 0.35, uTime * 0.22));
    float shore = smoothstep(3.2, 0.0, depth);
    float bands = sin(depth * 4.6 - uTime * 1.9 + n1 * 5.0) * 0.5 + 0.5;
    float edge = smoothstep(0.7, 0.0, depth) * 0.9;
    float foam = shore * smoothstep(0.42, 0.78, n1 * 0.62 + bands * 0.33 + n2 * 0.18) * 0.95;
    foam += edge * (0.65 + 0.35 * n2);
    foam += smoothstep(0.82, 0.97, bands * 0.55 + n1 * 0.45) * smoothstep(7.0, 1.2, depth) * 0.5;
    float caps = smoothstep(0.76, 0.93, n1 * 0.55 + n2 * 0.45) * uStorm * 0.55;
    caps += smoothstep(0.82, 0.96, noise(p * 0.55 - vec2(uTime * 0.3, uTime * 0.2))) * uStorm * 0.3;
    foam = clamp(foam * uFoamStrength + caps * uFoamStrength, 0.0, 1.0);
    col = mix(col, uFoamColor, foam);

    // Rain haze over the water.
    col = mix(col, uCloudReflect * 0.8, uRain * 0.08);

    float dist = length(vWorld - cameraPosition);
    float fogF = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
    col = mix(col, uFogColor, clamp(fogF, 0.0, 1.0));

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

export const flameVertex = /* glsl */ `
  uniform float uTime;
  uniform float uGrow;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 p = position;
    float k = uv.y;
    p.y *= mix(0.35, 1.0, uGrow);
    p.x += (sin(uTime * 5.2 + uv.y * 4.4) * 0.13 + sin(uTime * 9.1 + uv.y * 8.0) * 0.04) * k;
    p.z += cos(uTime * 4.1 + uv.y * 3.2) * 0.09 * k;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`

export const flameFragment = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uGrow;
  uniform float uSeed;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
               mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float s = 0.0; float a = 0.5;
    for (int i = 0; i < 3; i++) { s += a * noise(p); p = p * 2.05 + 7.1; a *= 0.5; }
    return s / 0.875;
  }
  void main() {
    vec2 uv = vUv;
    float y = uv.y;
    float x = (uv.x - 0.5) * 2.0;
    float t = uTime * 1.65 + uSeed;
    float n = fbm(vec2(uv.x * 2.6 + uSeed, y * 2.3 - t * 1.7));
    float n2 = noise(vec2(uv.x * 5.5 + 4.0, y * 5.2 - t * 2.6));
    float sway = (n - 0.5) * 0.7 * y + sin(y * 5.0 - t * 2.3) * 0.08 * y;
    float width = mix(0.62, 0.02, smoothstep(0.02, 0.98, y));
    float body = 1.0 - smoothstep(width * 0.35, max(width, 0.02), abs(x + sway) + (n2 - 0.5) * 0.2 * y);
    body *= smoothstep(0.0, 0.07, y) * smoothstep(1.0, 0.6, y + (n - 0.5) * 0.35);
    float core = 1.0 - smoothstep(0.0, max(width * 0.62, 0.02), abs(x + sway * 0.6));
    core *= smoothstep(0.03, 0.14, y) * smoothstep(0.82, 0.35, y);
    vec3 outer = vec3(1.0, 0.19, 0.02);
    vec3 mid = vec3(1.0, 0.52, 0.06);
    vec3 hot = vec3(1.0, 0.92, 0.62);
    vec3 col = mix(outer, mid, smoothstep(0.05, 0.55, body));
    col = mix(col, hot, core * 0.9);
    float alpha = clamp(body * 0.95 + core * 0.4, 0.0, 1.0) * uGrow;
    col *= 1.3 + core * 2.4;
    gl_FragColor = vec4(col, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

export const pillarVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

export const pillarFragment = /* glsl */ `
  precision highp float;
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float y = vUv.y;
    float fade = smoothstep(0.0, 0.025, y) * smoothstep(1.0, 0.45, y);
    float pulse = 0.68 + 0.32 * sin(uTime * 2.4 - y * 14.0);
    float ripple = 0.75 + 0.25 * sin(y * 60.0 - uTime * 4.0);
    float a = fade * pulse * ripple * uOpacity;
    gl_FragColor = vec4(uColor * 2.2, a * 0.62);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

export const bannerVertex = /* glsl */ `
  uniform float uTime;
  uniform float uWind;
  varying vec2 vUv;
  varying float vShade;
  void main() {
    vUv = uv;
    vec3 p = position;
    float t = 1.0 - uv.y;
    float amp = 0.18 + uWind * 0.25;
    float w1 = sin(t * 6.4 + uTime * (1.8 + uWind * 2.2) + position.x * 1.3) * amp * t;
    float w2 = sin(t * 12.5 - uTime * 2.6 + position.x * 2.1) * 0.06 * t;
    p.z += (w1 + w2) * 1.7;
    p.x += sin(t * 4.2 + uTime * 1.1) * 0.08 * t * (0.5 + uWind);
    p.y += cos(t * 5.0 + uTime * 1.7) * 0.045 * t * (0.5 + uWind);
    vShade = 0.74 + 0.26 * sin(t * 6.4 + uTime * (1.8 + uWind * 2.2) + 1.1);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`

export const bannerFragment = /* glsl */ `
  precision highp float;
  uniform sampler2D uMap;
  uniform float uLight;
  varying vec2 vUv;
  varying float vShade;
  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.35) discard;
    vec3 col = tex.rgb * mix(0.72, 1.08, uLight) * vShade;
    col += tex.rgb * vec3(1.0, 0.55, 0.3) * uLight * 0.12;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`

export const beamVertex = /* glsl */ `
  varying float vAlong;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  void main() {
    vAlong = position.z;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorld = wp.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`

export const beamFragment = /* glsl */ `
  precision highp float;
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform float uTime;
  varying float vAlong;
  varying vec3 vWorld;
  varying vec3 vNormalW;
  void main() {
    vec3 V = normalize(cameraPosition - vWorld);
    float face = abs(dot(normalize(vNormalW), V));
    float along = clamp(vAlong, 0.0, 1.0);
    float a = pow(1.0 - along, 1.7) * smoothstep(0.0, 0.035, along);
    a *= 0.22 + 0.78 * pow(face, 1.4);
    a *= 0.82 + 0.18 * sin(uTime * 0.9 + along * 12.0);
    gl_FragColor = vec4(uColor * (1.2 + uIntensity * 0.6), a * uIntensity * 0.52);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`
