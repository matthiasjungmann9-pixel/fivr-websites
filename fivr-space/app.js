/* FIVR. Drop 01 — Weltraum-Variante (nur Konzept, nicht online) */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SHOP = new Date('2027-01-05T18:00:00+01:00').getTime();
  const COLORS = {
    black: { name: 'Black', hex: '#111318', glow: 'rgba(160,170,210,.35)' },
    navy: { name: 'Midnight Navy', hex: '#24345a', glow: 'rgba(90,120,255,.45)' },
    burgundy: { name: 'Burgundy', hex: '#5a1f2a', glow: 'rgba(200,70,110,.38)' },
    grey: { name: 'Heather Grey', hex: '#b9b9b6', glow: 'rgba(220,225,240,.35)' },
  };
  const LOOK = [['kampagne', 'Black · Parking level'], ['navy-subway', 'Navy · Subway'], ['burgundy-walk', 'Burgundy · Studio'],
    ['hero', 'Grey · Underpass'], ['navy-wall', 'Navy · Concrete'], ['burgundy-wall', 'Burgundy · Wall']];

  /* ---------- Weltraum: fester Himmel (einmal gezeichnet) + lebendige Sterne darüber ---------- */
  const sky = $('#sky'), cv = $('#stars'), cx = cv.getContext('2d');
  const MOBILE = matchMedia('(max-width: 760px)').matches;
  let W, H, DPR, bright = [], warpers = [], shoots = [], warp = 0, warpTarget = 0, mx = 0, my = 0, sx = 0, sy = 0, running = true;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const gauss = () => (Math.random() + Math.random() + Math.random() + Math.random() - 2) / 2;
  // Sternfarben nach Temperatur (blau-weiß bis orange)
  const TEMP = ['#9bb0ff', '#aabfff', '#cad7ff', '#f8f7ff', '#fff4ea', '#ffd2a1', '#ffcc6f'];
  const tcol = () => { const r = Math.random(); return TEMP[r < .08 ? 0 : r < .2 ? 1 : r < .4 ? 2 : r < .72 ? 3 : r < .88 ? 4 : r < .96 ? 5 : 6]; };
  // vorgerenderter Lichtpunkt mit Glühen (schnell zu zeichnen)
  const sprite = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.12, 'rgba(255,255,255,.85)');
    gr.addColorStop(.3, 'rgba(200,215,255,.18)'); gr.addColorStop(1, 'rgba(200,215,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    g.globalAlpha = .35; g.fillStyle = '#fff'; g.fillRect(31.5, 6, 1, 52); g.fillRect(6, 31.5, 52, 1); return c; })();

  function paintSky() {
    const SW = W * 1.16, SH = H * 1.16;
    sky.width = SW * DPR; sky.height = SH * DPR; sky.style.width = SW + 'px'; sky.style.height = SH + 'px';
    const g = sky.getContext('2d'); g.setTransform(DPR, 0, 0, DPR, 0, 0);
    g.fillStyle = '#02030a'; g.fillRect(0, 0, SW, SH);
    // Milchstraße: schräges Band
    const ang = -0.42, cxs = SW * .5, cys = SH * .48, dx = Math.cos(ang), dy = Math.sin(ang);
    const along = () => { const t = rnd(-.75, .75) * Math.hypot(SW, SH), o = gauss() * SH * .13; return [cxs + dx * t - dy * o, cys + dy * t + dx * o]; };
    g.globalCompositeOperation = 'lighter';
    const blob = (x, y, r, col) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); };
    for (let i = 0; i < 70; i++) { const [x, y] = along(); blob(x, y, rnd(90, 300), Math.random() < .5 ? 'rgba(120,135,200,.032)' : 'rgba(210,190,170,.024)'); }
    // Nebel: zwei farbige Wolken
    for (const [nx, ny, cols] of [[SW * .18, SH * .22, ['rgba(60,80,200,.045)', 'rgba(40,140,190,.032)']], [SW * .82, SH * .7, ['rgba(150,50,130,.038)', 'rgba(200,110,80,.025)']]]) {
      for (let i = 0; i < 26; i++) blob(nx + gauss() * SW * .14, ny + gauss() * SH * .12, rnd(60, 220), cols[i % 2]);
    }
    // Staubbahnen in der Milchstraße (dunkler)
    g.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 22; i++) { const t = rnd(-.55, .55) * Math.hypot(SW, SH), o = gauss() * SH * .03; const x = cxs + dx * t - dy * o, y = cys + dy * t + dx * o; blob(x, y, rnd(40, 140), 'rgba(2,3,10,.32)'); }
    // viele kleine Sterne, dichter im Band
    g.globalCompositeOperation = 'lighter';
    const n = Math.round(SW * SH / (MOBILE ? 420 : 300));
    for (let i = 0; i < n; i++) {
      const [x, y] = Math.random() < .45 ? along() : [Math.random() * SW, Math.random() * SH];
      const s = Math.pow(Math.random(), 3) * 1.25 + .25;
      g.globalAlpha = rnd(.25, .95) * (s > 1 ? 1 : .8); g.fillStyle = tcol(); g.fillRect(x, y, s, s);
    }
    // einige hellere Sterne mit Glühen (fest)
    for (let i = 0; i < (MOBILE ? 18 : 34); i++) { const r = rnd(5, 14); g.globalAlpha = rnd(.35, .8); g.drawImage(sprite, Math.random() * SW - r, Math.random() * SH - r, r * 2, r * 2); }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }
  function resize() {
    DPR = Math.min(MOBILE ? 1.5 : 2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
    cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0);
    paintSky();
    bright = Array.from({ length: MOBILE ? 55 : 110 }, () => ({ x: Math.random() * W, y: Math.random() * H, d: rnd(.3, 1), r: rnd(1.2, 3.4), ph: Math.random() * 6.28, sp: rnd(.6, 2.2), c: tcol() }));
    warpers = Array.from({ length: MOBILE ? 160 : 320 }, () => ({ x: (Math.random() - .5) * W * 2, y: (Math.random() - .5) * H * 2, z: Math.random() + .05, c: tcol() }));
  }
  let rT; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(resize, 200); }); resize();
  addEventListener('pointermove', (e) => { mx = e.clientX / W - .5; my = e.clientY / H - .5; }, { passive: true });
  document.addEventListener('visibilitychange', () => { running = !document.hidden; if (running) { last = performance.now(); requestAnimationFrame(frame); } });
  let last = performance.now();
  function frame(t) {
    if (!running) return;
    const dt = Math.min(50, t - last) / 16.7; last = t;
    warp += (warpTarget - warp) * .07 * dt; sx += (mx - sx) * .05 * dt; sy += (my - sy) * .05 * dt;
    // fester Himmel: nur verschieben (läuft auf der Grafikkarte, kein Neuzeichnen)
    const scr = Math.min(scrollY, H * 3) * .04;
    sky.style.transform = `translate3d(${-W * .08 - sx * 26}px,${-H * .08 - sy * 18 - scr}px,0) scale(${1 + warp * .08})`;
    cx.clearRect(0, 0, W, H);
    // funkelnde helle Sterne mit Tiefe
    for (const s of bright) {
      s.ph += .02 * s.sp * dt;
      const a = .35 + .65 * Math.pow((Math.sin(s.ph) + 1) / 2, 2);
      const px = s.x - sx * 40 * s.d, py = s.y - sy * 28 * s.d - scr * s.d * 2;
      const yy = ((py % H) + H) % H, r = s.r * (1 + warp * 2);
      cx.globalAlpha = a * (1 - warp * .6); cx.drawImage(sprite, px - r * 3, yy - r * 3, r * 6, r * 6);
    }
    // Sprung: Lichtstreifen
    if (warp > .03) {
      const sp = .004 + warp * .05; cx.lineCap = 'round';
      for (const s of warpers) {
        s.z -= sp * dt; if (s.z <= .03) { s.z = 1.05; s.x = (Math.random() - .5) * W * 2; s.y = (Math.random() - .5) * H * 2; }
        const k = .5 / s.z, k2 = .5 / (s.z + sp * 16), px = W / 2 + s.x * k, py = H / 2 + s.y * k, qx = W / 2 + s.x * k2, qy = H / 2 + s.y * k2;
        cx.globalAlpha = Math.min(1, warp * 1.4) * Math.min(1, 1.1 - s.z); cx.strokeStyle = s.c; cx.lineWidth = Math.max(.6, (1.1 - s.z) * 2.2);
        cx.beginPath(); cx.moveTo(qx, qy); cx.lineTo(px, py); cx.stroke();
      }
    }
    // Sternschnuppen
    if (!RM && warp < .05 && Math.random() < .0035 * dt) { const a = rnd(.25, .6); shoots.push({ x: rnd(0, W), y: rnd(0, H * .45), vx: Math.cos(a) * rnd(9, 15), vy: Math.sin(a) * rnd(9, 15), l: 1 }); }
    for (const s of shoots) {
      const tx = s.x - s.vx * 16, ty = s.y - s.vy * 16, gr = cx.createLinearGradient(s.x, s.y, tx, ty);
      gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.25, 'rgba(190,210,255,.5)'); gr.addColorStop(1, 'rgba(190,210,255,0)');
      cx.globalAlpha = s.l; cx.strokeStyle = gr; cx.lineWidth = 1.6; cx.beginPath(); cx.moveTo(s.x, s.y); cx.lineTo(tx, ty); cx.stroke();
      cx.drawImage(sprite, s.x - 6, s.y - 6, 12, 12);
      s.x += s.vx * dt; s.y += s.vy * dt; s.l -= .016 * dt;
    }
    shoots = shoots.filter((s) => s.l > 0);
    cx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------- Erde aus dem Orbit (einmal gezeichnet): Kontinente, Wolken, Stadtlichter, Atmosphäre, Sonnenaufgang ---------- */
  const earthCv = $('#earth');
  function drawEarth() {
    if (!earthCv || document.documentElement.classList.contains('has-globe')) return;
    const EW = innerWidth, EH = innerHeight, mob = EW < 760;
    const D = Math.min(mob ? 1.25 : 1.5, devicePixelRatio || 1);
    const R = mob ? EW * 2.1 : Math.max(EW * 1.55, 1500), top = EH * (mob ? .76 : .74), CX = EW * .5, CY = top + R;
    const y0 = top - 140, h = EH - y0;
    earthCv.width = Math.round(EW * D); earthCv.height = Math.round(h * D);
    earthCv.style.top = y0 + 'px'; earthCv.style.height = h + 'px';
    const g = earthCv.getContext('2d'), w = earthCv.width, hh = earthCv.height;
    // Rauschen (Value Noise, mehrere Lagen)
    const P = new Uint8Array(512); { const p = [...Array(256).keys()]; let s = 1337; for (let i = 255; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1); [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
    const fade = (t) => t * t * (3 - 2 * t), lerp = (a, b, t) => a + (b - a) * t;
    const vn = (x, y, z) => { const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), fx = fade(x - X), fy = fade(y - Y), fz = fade(z - Z);
      const h3 = (a, b, c) => P[(P[(P[a & 255] + b) & 255] + c) & 255] / 255;
      return lerp(lerp(lerp(h3(X, Y, Z), h3(X + 1, Y, Z), fx), lerp(h3(X, Y + 1, Z), h3(X + 1, Y + 1, Z), fx), fy),
        lerp(lerp(h3(X, Y, Z + 1), h3(X + 1, Y, Z + 1), fx), lerp(h3(X, Y + 1, Z + 1), h3(X + 1, Y + 1, Z + 1), fx), fy), fz); };
    const fbm = (x, y, z, o) => { let a = .5, f = 1, s = 0; for (let i = 0; i < o; i++) { s += a * vn(x * f, y * f, z * f); f *= 2.03; a *= .5; } return s; };
    const img = g.createImageData(w, hh), d = img.data;
    const sun = [.95, .12, -.32]; { const l = Math.hypot(...sun); sun[0] /= l; sun[1] /= l; sun[2] /= l; }
    const tilt = 1.18, ct = Math.cos(tilt), st = Math.sin(tilt);
    const city = [];
    for (let py = 0; py < hh; py++) {
      const Y = y0 + py / D;
      for (let px = 0; px < w; px++) {
        const X = px / D, nx = (X - CX) / R, ny = (Y - CY) / R, q = nx * nx + ny * ny;
        if (q > 1) continue;
        const nz = Math.sqrt(1 - q);
        // Kugelpunkt, gekippt, damit der Rand wie der Blick über den Horizont wirkt
        const yy = -ny, x3 = nx, y3 = yy * ct - nz * st, z3 = yy * st + nz * ct;
        const s3 = 2.6;
        const land = fbm(x3 * s3 + 11, y3 * s3, z3 * s3, 6) + .03;
        const cloud = fbm(x3 * 6 + 40, y3 * 9, z3 * 6, 5);
        const isLand = land > .52;
        // Licht: Tag/Nacht mit weichem Übergang
        const lit = nx * sun[0] + (-ny) * sun[1] + nz * sun[2];
        const day = Math.min(1, Math.max(0, (lit + .08) / .32));
        const rim = Math.pow(1 - nz, 7);
        let r, gg, b;
        if (isLand) { const t = Math.min(1, (land - .52) * 6); r = lerp(52, 96, t); gg = lerp(60, 74, t); b = lerp(36, 46, t); }
        else { const t = Math.min(1, (.52 - land) * 4); r = lerp(10, 3, t); gg = lerp(32, 16, t); b = lerp(70, 44, t); }
        const cl = Math.max(0, (cloud - .5) * 2.6);
        r = lerp(r, 235, Math.min(.85, cl)); gg = lerp(gg, 238, Math.min(.85, cl)); b = lerp(b, 245, Math.min(.85, cl));
        // Nachtseite sehr dunkel, Tagseite hell
        const night = .035 + .03 * cl;
        r *= lerp(night, 1, day); gg *= lerp(night, 1, day); b *= lerp(night, 1, day);
        // Dämmerung: warmer Saum an der Tag-Nacht-Grenze
        const dusk = Math.max(0, 1 - Math.abs(lit + .01) / .05) * (.25 + .5 * rim);
        r += 90 * dusk; gg += 38 * dusk; b += 12 * dusk;
        // Atmosphäre am Rand (blau)
        const rimL = rim * (.35 + .65 * Math.max(0, lit + .3));
        r = lerp(r, 60, rimL * .7); gg = lerp(gg, 120, rimL * .7); b = lerp(b, 255, rimL * .8);
        const i = (py * w + px) * 4; d[i] = r; d[i + 1] = gg; d[i + 2] = b; d[i + 3] = 255;
        // Stadtlichter auf Land in der Nacht (nicht unter dichten Wolken)
        if (isLand && day < .2 && cl < .4 && (px & 1) === 0 && (py & 1) === 0) {
          const dens = fbm(x3 * 30 + 7, y3 * 30, z3 * 30, 3);
          if (dens > .48 && Math.random() < (dens - .48) * 4 * (1 - rim)) city.push([X, Y, Math.random()]);
        }
      }
    }
    g.putImageData(img, 0, 0);
    g.setTransform(D, 0, 0, D, 0, -y0 * D);
    // Stadtlichter mit leichtem Glühen
    g.globalCompositeOperation = 'lighter';
    for (const [x, y, k] of city) {
      g.globalAlpha = .35 + .5 * k; g.fillStyle = k > .85 ? '#fff1c9' : '#ffb85c'; g.fillRect(x, y, k > .7 ? 1.3 : .9, .9);
      if (k > .93) { const gr = g.createRadialGradient(x, y, 0, x, y, 4); gr.addColorStop(0, 'rgba(255,190,110,.35)'); gr.addColorStop(1, 'rgba(255,190,110,0)'); g.fillStyle = gr; g.fillRect(x - 4, y - 4, 8, 8); }
    }
    // Atmosphären-Saum außen (mehrere Lagen, zur Sonne hin heller)
    const sunAng = -Math.PI / 2 + .55;
    for (let k = 0; k < 26; k++) {
      const t = k / 25, rr = R + t * (mob ? 26 : 46);
      g.globalAlpha = Math.pow(1 - t, 2.2) * .55;
      const grd = g.createLinearGradient(CX - R * .45, top, CX + R * .45, top);
      grd.addColorStop(0, 'rgba(60,110,255,.5)'); grd.addColorStop(.62, 'rgba(110,170,255,1)'); grd.addColorStop(.8, 'rgba(255,220,180,1)'); grd.addColorStop(1, 'rgba(110,170,255,.7)');
      g.strokeStyle = grd; g.lineWidth = 2.2; g.beginPath(); g.arc(CX, CY, rr, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
    }
    g.globalAlpha = .95; g.strokeStyle = 'rgba(190,220,255,.9)'; g.lineWidth = 1.1; g.beginPath(); g.arc(CX, CY, R + .5, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
    // Sonnenaufgang am Rand
    const sxp = CX + Math.cos(sunAng) * R, syp = CY + Math.sin(sunAng) * R;
    let gr = g.createRadialGradient(sxp, syp, 0, sxp, syp, mob ? 160 : 300);
    gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.05, 'rgba(255,240,210,.7)'); gr.addColorStop(.25, 'rgba(255,170,90,.22)'); gr.addColorStop(1, 'rgba(255,140,60,0)');
    g.globalAlpha = 1; g.fillStyle = gr; g.fillRect(sxp - 320, syp - 320, 640, 640);
    gr = g.createLinearGradient(sxp - 420, syp, sxp + 420, syp); gr.addColorStop(0, 'rgba(255,230,200,0)'); gr.addColorStop(.5, 'rgba(255,240,220,.55)'); gr.addColorStop(1, 'rgba(255,230,200,0)');
    g.fillStyle = gr; g.fillRect(sxp - 420, syp - 1.2, 840, 2.4);
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  }
  drawEarth();
  let eT; addEventListener('resize', () => { clearTimeout(eT); eT = setTimeout(drawEarth, 300); });

  /* ---------- Countdown ---------- */
  const p2 = (n) => String(n).padStart(2, '0');
  function tick() {
    let s = Math.max(0, Math.floor((SHOP - Date.now()) / 1000));
    const d = Math.floor(s / 86400); s -= d * 86400; const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60); s -= m * 60;
    $$('[data-cd]').forEach((el) => { el.textContent = `${d}d ${p2(h)}h ${p2(m)}m ${p2(s)}s`; });
  }
  tick(); setInterval(tick, 1000);

  /* ---------- Eingang mit Sternensprung ---------- */
  document.body.classList.add('locked');
  $('#enter').addEventListener('click', () => {
    warpTarget = 1;
    document.dispatchEvent(new Event('fivr:enter'));
    setTimeout(() => { $('#gate').classList.add('gone'); }, 350);
    setTimeout(() => { warpTarget = 0; document.body.classList.remove('locked'); document.body.classList.add('inside'); }, 1300);
    setTimeout(() => { $('#gate').hidden = true; }, 1900);
  });

  /* ---------- Glaskarten ---------- */
  $('#cards').innerHTML = Object.entries(COLORS).map(([k, c], i) => `
    <button class="card glass rv" style="--d:${i * .1}s;--c2:${c.glow}" type="button" data-open="${k}">
      <div class="card-stage"><img src="img/outfit-${k}.webp" alt="FIVR. tracksuit in ${c.name}" loading="lazy"></div>
      <div class="card-meta"><b>${c.name}</b><span class="mono">89,99 €</span></div>
      <span class="mono go">Reserve →</span>
    </button>`).join('');
  $$('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.transform = `rotateY(${(x - .5) * 16}deg) rotateX(${(.5 - y) * 14}deg) translateZ(10px)`;
      card.style.setProperty('--mx', x * 100 + '%'); card.style.setProperty('--my', y * 100 + '%');
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  /* ---------- Lookbook-Band ---------- */
  const frames = LOOK.map(([f, t]) => `<figure class="frame glass" style="margin:0"><img src="img/${f}-800.webp" alt="${t}" loading="lazy"><span class="mono">${t}</span></figure>`).join('');
  $('#belt').innerHTML = frames + frames;

  /* ---------- Hero: Produkt schwebt mit leichter Tiefe zur Maus ---------- */
  const stage = $('.hero-stage');
  (function par() { if (stage) stage.style.transform = `translate3d(${sx * -18}px,${sy * -12}px,0)`; requestAnimationFrame(par); })();

  /* ---------- Hero: Farbe wechselt von selbst ---------- */
  const heroProd = $('#hero-prod'), order = Object.keys(COLORS); let hi = 0;
  setInterval(() => {
    if (document.hidden || $('#pdp').classList.contains('open')) return;
    hi = (hi + 1) % order.length; heroProd.style.opacity = 0;
    setTimeout(() => { heroProd.src = `img/outfit-${order[hi]}.webp`; heroProd.alt = `FIVR. Heavyweight Tracksuit in ${COLORS[order[hi]].name}`; heroProd.style.opacity = 1; }, 600);
  }, 4200);

  /* ---------- Produkt-Fenster ---------- */
  const pdp = $('#pdp'), prod = $('#pdp-prod'); let color = 'black', size = null, bag = 0;
  $('#pdp-sw').innerHTML = Object.entries(COLORS).map(([k, c]) => `<button type="button" role="radio" data-c="${k}" style="--c:${c.hex}" aria-label="${c.name}"><i></i></button>`).join('');
  $('#pdp-sizes').innerHTML = ['S', 'M', 'L', 'XL'].map((s) => `<button type="button" role="radio" data-s="${s}" aria-checked="false">${s}</button>`).join('');
  function setColor(k, instant) {
    color = k; $('#pdp-color').textContent = COLORS[k].name; $('#pdp-beanie').src = `img/beanie-cut-${k}.webp`;
    $$('#pdp-sw button').forEach((b) => b.setAttribute('aria-checked', b.dataset.c === k));
    if (instant) { prod.src = `img/outfit-${k}.webp`; return; }
    prod.classList.add('swap'); setTimeout(() => { prod.src = `img/outfit-${k}.webp`; prod.classList.remove('swap'); }, 420);
  }
  function openPdp(k) { setColor(k, true); size = null; $$('#pdp-sizes button').forEach((b) => b.setAttribute('aria-checked', 'false')); $('#done').hidden = true; pdp.classList.add('open'); pdp.setAttribute('aria-hidden', 'false'); document.body.classList.add('locked'); }
  function closePdp() { pdp.classList.remove('open'); pdp.setAttribute('aria-hidden', 'true'); document.body.classList.remove('locked'); }
  document.addEventListener('click', (e) => { const o = e.target.closest('[data-open]'); if (o) openPdp(o.dataset.open); });
  $('#pdp-x').addEventListener('click', closePdp);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closePdp(); });
  $('#pdp-sw').addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) setColor(b.dataset.c); });
  $('#pdp-sizes').addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (!b) return; size = b.dataset.s; $$('#pdp-sizes button').forEach((x) => x.setAttribute('aria-checked', x === b)); });
  $('#reserve').addEventListener('click', () => {
    if (!size) { const s = $('#pdp-sizes'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); return; }
    bag += 1; $('#bag-n').textContent = bag; const bb = $('#bag-btn'); bb.classList.remove('bump'); void bb.offsetWidth; bb.classList.add('bump');
    $('#done').hidden = false; setTimeout(closePdp, 2600);
  });

  /* ---------- Einblenden ---------- */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  $$('.rv, .story').forEach((el) => io.observe(el));
})();
