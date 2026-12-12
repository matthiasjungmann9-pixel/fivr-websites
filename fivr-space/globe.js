/* FIVR. Space — echte 3D-Erde im Hintergrund (WebGL2, NASA Blue/Black Marble).
   Die Kamera folgt dem Scrollen: Eingang = Sonnenaufgang über dem Horizont,
   danach Erde neben dem Tracksuit, blauer Bogen hinter den Karten, kleine Erde beim Lookbook,
   Sonnenaufgang hinter der Story. Keine externen Bibliotheken. */
(function () {
  'use strict';
  const cv = document.getElementById('globe');
  if (!cv) return;
  const gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' });
  if (!gl) { cv.remove(); return; }              // ohne WebGL2 bleibt die gezeichnete Erde am Eingang
  document.documentElement.classList.add('has-globe');
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MOB = matchMedia('(max-width: 760px)').matches;
  const Q = MOB ? '2k' : '4k';

  const VS = `#version 300 es
  in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
  const FS = `#version 300 es
  precision highp float;
  out vec4 o;
  uniform vec2 uRes; uniform vec2 uC; uniform float uR; uniform float uDpr;
  uniform mat3 uM; uniform mat3 uMc; uniform vec3 uSun; uniform float uExp; uniform float uGlare; uniform float uFade; uniform float uT;
  uniform vec2 uSunP;
  uniform sampler2D tDay, tLights, tClouds, tWater, tTopo;
  const float PI = 3.14159265;
  vec2 sph(vec3 w){ return vec2(atan(w.x, w.z) / (2.*PI) + .5, .5 - asin(clamp(w.y, -1., 1.)) / PI); }
  // Naht bei 180° ohne Mipmap-Streifen
  vec4 tex(sampler2D t, vec2 uv){
    vec2 a = uv, b = vec2(fract(uv.x + .5) - .5, uv.y);
    return fwidth(a.x) <= fwidth(b.x) + 1e-6 ? texture(t, a) : texture(t, b);
  }
  vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
  float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
  void main(){
    vec2 fc = gl_FragCoord.xy;
    vec2 q = (fc - uC) / uR;                     // Kugel-Koordinaten (y nach oben)
    float r2 = dot(q, q), d = sqrt(r2);
    float minDim = min(uRes.x, uRes.y);
    float thick = clamp(uR * .045, 14. * uDpr, 90. * uDpr) / uR;   // Dicke der Atmosphäre
    vec3 col = vec3(0.); float a = 0.;
    float inside = step(r2, 1.);
    if (r2 < 1.) {
      vec3 n = vec3(q, sqrt(1. - r2));
      vec3 w = uM * n;
      vec2 uv = sph(w);
      // Relief aus Höhenkarte: Normale leicht kippen
      float h0 = tex(tTopo, uv).r;
      vec3 nn = normalize(n + vec3(-dFdx(h0), -dFdy(h0), 0.) * 9.);
      vec3 dayC = pow(tex(tDay, uv).rgb, vec3(2.2));
      float water = tex(tWater, uv).r;
      float lights = tex(tLights, uv).r;
      vec2 cuv = sph(uMc * n);
      float cloud = smoothstep(.12, .85, tex(tClouds, cuv).r);
      float cshadow = smoothstep(.15, .9, tex(tClouds, sph(uMc * normalize(n - uSun * .012))).r);
      float NL = dot(nn, uSun), NL0 = dot(n, uSun);
      float dayK = smoothstep(-.08, .22, NL0);
      // Boden + Ozean
      vec3 ground = dayC * (1. - .45 * cshadow * (1. - cloud));
      ground *= max(NL, 0.) * 1.55;
      vec3 V = vec3(0., 0., 1.), H = normalize(uSun + V);
      float nh = max(dot(n, H), 0.);
      float spec = (pow(nh, 140.) * 2.6 + pow(nh, 18.) * .08) * water * (1. - cloud) * smoothstep(-.05, .2, NL0);
      ground += vec3(1., .93, .82) * spec;
      // Wolken
      vec3 cl = vec3(.95) * (max(NL0, 0.) * 1.45 + .02);
      vec3 surf = mix(ground, cl, cloud * .92);
      // Stadtlichter auf der Nachtseite
      float night = 1. - smoothstep(-.18, .06, NL0);
      float lt = pow(lights, 1.35) * (1. - cloud * .85);
      surf += vec3(1., .62, .28) * lt * night * 2.3 + vec3(1., .86, .62) * pow(lights, 3.) * night * 1.8;
      // Mondlicht: Küsten und Wolken ganz schwach erkennbar
      surf += (dot(dayC, vec3(.3, .55, .15)) * .035 + cloud * .045) * vec3(.5, .66, 1.) * night;
      // Dämmerung (rötlicher Saum)
      float tw = exp(-pow((NL0 + .02) / .06, 2.));
      surf += vec3(.5, .16, .04) * tw * .04 * smoothstep(-.08, 0., NL0);
      // Atmosphäre auf der Kugel (Streulicht zum Rand hin)
      float mu = max(n.z, .02);
      float scat = 1. - exp(-.028 / mu);
      float lit = smoothstep(-.06, .5, NL0);
      vec3 atmC = mix(vec3(.9, .4, .15) * .4, vec3(.25, .52, 1.), smoothstep(-.02, .18, NL0));
      surf = surf * (1. - scat * .5) + atmC * scat * lit * 1.25;
      col = surf; a = 1.;
    }
    // Leuchtender Atmosphärenrand außerhalb
    if (d > 1. && d < 1. + thick) {
      float h = (d - 1.) / thick;
      vec3 ln = vec3(q / d, 0.);
      float s = dot(ln, uSun);
      float litR = smoothstep(-.45, .4, s + .1);
      float fwd = pow(max(dot(normalize(q), normalize(uSun.xy + 1e-4)), 0.), 6.) * smoothstep(.1, -.6, uSun.z);
      vec3 c = mix(vec3(.25, .5, 1.), vec3(1., .62, .32), smoothstep(.05, -.25, s) * .6 + fwd * .3);
      float inten = exp(-h * 3.6) * (1. - h) * (litR * 1.1 + fwd * 2.2);
      col += c * inten * 1.4;
    }
    // Sonne + Blendung (über allem)
    if (uGlare > .001) {
      vec2 dv = (fc - uSunP);
      float dist = length(dv) / minDim;
      float core = exp(-dist * dist * 2600.) * 7. * (1. - inside * .96);
      float halo = exp(-dist * 7.5) * .55 + exp(-dist * 2.2) * .12;
      float streak = exp(-abs(dv.y) / (1.6 * uDpr)) * exp(-abs(dv.x) / (minDim * .42)) * 1.1;
      float ang = atan(dv.y, dv.x);
      float rays = (pow(max(sin(ang * 9. + 1.3), 0.), 18.) + pow(max(sin(ang * 13. - .7), 0.), 26.) * .7) * exp(-dist * 6.) * .5;
      vec3 g = vec3(1., .93, .84) * (core + streak) + vec3(1., .7, .42) * halo + vec3(1., .85, .7) * rays;
      // Linsen-Reflexe zur Bildmitte
      vec2 ctr = uRes * .5, axis = ctr - uSunP;
      for (int i = 0; i < 4; i++) {
        float k = float(i) * .45 + .55;
        vec2 gp = uSunP + axis * k * 1.4;
        float rr = minDim * (.02 + .025 * float(i));
        float gh = smoothstep(rr, rr * .55, length(fc - gp));
        g += mix(vec3(.4, .7, 1.), vec3(1., .6, .3), float(i) / 3.) * gh * .05;
      }
      col += g * uGlare;
    }
    col *= uExp;
    col = aces(col);
    col = pow(col, vec3(1. / 2.2));
    col += (hash(fc + uT) - .5) / 255. * step(.002, col.r + col.g + col.b);   // feines Rauschen gegen Streifen
    float aa = max(a, 0.);
    o = vec4(col * uFade, aa * uFade);
  }`;

  function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; } return s; }
  const pr = gl.createProgram(), vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) { cv.remove(); document.documentElement.classList.remove('has-globe'); return; }
  gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pr)); cv.remove(); document.documentElement.classList.remove('has-globe'); return; }
  gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ['uRes', 'uC', 'uR', 'uDpr', 'uM', 'uMc', 'uSun', 'uExp', 'uGlare', 'uFade', 'uT', 'uSunP', 'tDay', 'tLights', 'tClouds', 'tWater', 'tTopo'].forEach((k) => { U[k] = gl.getUniformLocation(pr, k); });
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  let loaded = 0;
  const TEX = [['tDay', `img/earth-day-${Q}.webp`], ['tLights', `img/earth-lights-${Q}.webp`], ['tClouds', 'img/earth-clouds-2k.webp'], ['tWater', 'img/earth-water-2k.webp'], ['tTopo', 'img/earth-topo-2k.webp']];
  TEX.forEach(([name, src], i) => {
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
    gl.uniform1i(U[name], i);
    const im = new Image(); im.decoding = 'async';
    im.onload = () => {
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
      loaded++;
    };
    im.src = src;
  });

  // ---------- Kamera-Stationen ----------
  const D2R = Math.PI / 180;
  const norm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  let W = 0, H = 0, DPR = 1;
  function stations() {
    const m = W < 760, mn = Math.min(W, H);
    return {
      gate: { R: m ? W * 2.3 : Math.max(W * 1.65, H * 2.3), top: H * (m ? .72 : .7), cx: W * .5, lat: -40, lon: 10, sun: [.34, .12, -.93], exp: .92, glare: .55 },
      hero: m ? { R: W * .95, top: H * .74, cx: W * .5, lat: -34, lon: 14, sun: [.7, .02, -.71], exp: .9, glare: 0 }
              : { R: mn * 1.02, top: H * .7, cx: W * .55, lat: -34, lon: 14, sun: [.7, .02, -.71], exp: .9, glare: 0 },
      colors: { R: m ? W * 1.9 : W * 1.3, top: H * .9, cx: W * .5, lat: -22, lon: 78, sun: [0, .12, -.99], exp: .9, glare: .22 },
      look: m ? { R: W * .17, top: H * .12, cx: W * .8, lat: 30, lon: -95, sun: [.86, .14, -.48], exp: .95, glare: 0 }
              : { R: mn * .16, top: H * .12, cx: W * .85, lat: 30, lon: -95, sun: [.86, .14, -.48], exp: .95, glare: 0 },
      story: { R: m ? H * .8 : Math.max(W * 1.05, H * 1.3), top: H * (m ? .74 : .72), cx: W * .5, lat: -28, lon: 116, sun: [0, .12, -.99], exp: .9, glare: .32 },
    };
  }
  const lerp = (a, b, t) => a + (b - a) * t, ease = (t) => t * t * (3 - 2 * t);
  const mixS = (A, B, t) => ({ R: Math.exp(lerp(Math.log(A.R), Math.log(B.R), t)), top: lerp(A.top, B.top, t), cx: lerp(A.cx, B.cx, t),
    lat: lerp(A.lat, B.lat, t), lon: lerp(A.lon, B.lon, t), sun: norm([0, 1, 2].map((i) => lerp(A.sun[i], B.sun[i], t))), exp: lerp(A.exp, B.exp, t), glare: lerp(A.glare, B.glare, t) });
  function basis(lat, lon) {
    const la = lat * D2R, lo = lon * D2R;
    const c = [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
    const e = [Math.cos(lo), 0, -Math.sin(lo)];
    const nN = [-Math.sin(la) * Math.sin(lo), Math.cos(la), -Math.sin(la) * Math.cos(lo)];
    return new Float32Array([...e, ...nN, ...c]);          // Spalten: Ost, Nord, Mitte
  }
  function resize() {
    W = innerWidth; H = innerHeight; DPR = Math.min(MOB ? 1.35 : 1.6, devicePixelRatio || 1);
    cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
    gl.viewport(0, 0, cv.width, cv.height);
  }
  let rT; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(resize, 150); }); resize();

  // Übergang vom Eingang (wird von app.js beim Klick auf „Enter“ ausgelöst)
  let gateK = 1, gateFrom = 0, gateStart = 0;
  document.addEventListener('fivr:enter', () => { gateStart = performance.now(); gateFrom = gateK; });
  function anchors() {
    return ['drop', 'colors', 'look', 'story'].map((id) => { const el = document.getElementById(id); return el ? el.offsetTop + el.offsetHeight * .5 - H * .5 : 0; });
  }
  let anc = anchors(); addEventListener('resize', () => setTimeout(() => { anc = anchors(); }, 300)); addEventListener('load', () => { anc = anchors(); });
  setInterval(() => { anc = anchors(); }, 2000);

  let fade = 0, running = true, t0 = performance.now(), smoothY = 0;
  document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) requestAnimationFrame(frame); });
  function frame(now) {
    if (!running) return;
    const t = (now - t0) / 1000;
    if (gateStart) { const k = Math.min(1, (now - gateStart) / 2200); gateK = gateFrom * (1 - ease(k)); if (k >= 1) gateStart = 0; }
    smoothY += (scrollY - smoothY) * .09;
    const S = stations(), keys = ['hero', 'colors', 'look', 'story'];
    let st = S.hero;
    for (let i = 0; i < anc.length - 1; i++) {
      if (smoothY >= anc[i] && smoothY < anc[i + 1]) { st = mixS(S[keys[i]], S[keys[i + 1]], ease((smoothY - anc[i]) / (anc[i + 1] - anc[i]))); break; }
      if (smoothY >= anc[anc.length - 1]) st = S.story;
    }
    if (gateK > 0) st = mixS(st, S.gate, gateK);
    // Erde dreht sich (echte Richtung: Oberfläche wandert nach Osten), Wolken etwas schneller
    const spin = RM ? 0 : t * .3;
    const lon = st.lon - spin, cy = st.top + st.R;
    const drift = RM ? 0 : Math.sin(t * .13) * W * .004;
    gl.uniform2f(U.uRes, cv.width, cv.height);
    gl.uniform2f(U.uC, (st.cx + drift) * DPR, (H - cy) * DPR);
    gl.uniform1f(U.uR, st.R * DPR);
    gl.uniform1f(U.uDpr, DPR);
    gl.uniformMatrix3fv(U.uM, false, basis(st.lat, lon));
    gl.uniformMatrix3fv(U.uMc, false, basis(st.lat, lon - (RM ? 0 : t * .25)));
    const sun = norm(st.sun);
    gl.uniform3f(U.uSun, sun[0], sun[1], sun[2]);
    // Sonne auf dem Bildschirm: am Rand der Erde, wenn sie dahinter steht
    const sl = Math.hypot(sun[0], sun[1]) || 1;
    const spx = (st.cx + drift + sun[0] / sl * st.R * 1.004) * DPR, spy = (H - cy + sun[1] / sl * st.R * 1.004) * DPR;
    gl.uniform2f(U.uSunP, spx, spy);
    gl.uniform1f(U.uGlare, st.glare * Math.max(0, Math.min(1, (.25 - sun[2]) / .5)));
    gl.uniform1f(U.uExp, st.exp);
    gl.uniform1f(U.uT, t % 100);
    if (loaded >= 3) fade = Math.min(1, fade + .02);
    gl.uniform1f(U.uFade, fade);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
