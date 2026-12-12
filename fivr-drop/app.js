/* =========================================================================
   FIVR. Drop 01 — Vorbestell-Seite im „Storm“-Look
   Start: animierter Gewitterhimmel + kleines Menü · Shop: schwarz, freigestellte Produkte
   ========================================================================= */

// ---- Einstellungen ----
const OPEN_DATE = '2026-12-12T18:00:00+01:00';   // Vorbestellung offen ab (Berlin)
const SHOP_DATE = '2027-01-05T18:00:00+01:00';   // Shop-Start
const TEASER_URL = '../';                         // vor OPEN_DATE ohne Zugang dorthin
const MAX_ITEMS = 3;                              // höchstens 3 verschiedene Teile

// Brevo-Formular „Vorbestellung“ (Liste #4). Mehrere Teile mit " | " zusammengefasst.
const FORM_ENDPOINT = 'https://ed8cd1ec.sibforms.com/serve/MUIFAC_nMt3DPrkuySYKO8yNerrSBkRn0d1TG7Ab6rR3kA6hlOfQIpCSHUxA9RWzAE9MyXbP2vhAjVfv0cOHzZmBJHdCwgLQiviJEHHvW1M6hZqTMRYCcPCSsU3OhbNAEqceHRixc0UXK6DZI_jvDxEGsUxHxkgPQtAhWUUfT4ZYmV1EnrK1ssW5BQ3MVYvF5CBtZtekkgxQOSAUvA==';
const BREVO_FELDER = { email: 'EMAIL', name: 'VORNAME', teil: 'TEIL', farbe: 'FARBE', size: 'GROESSE', marketing: 'MARKETING', account: 'KONTO' };
const VORSCHAU = /\/intern\//.test(location.pathname);   // interne Vorschau: nichts senden

const COLORS = {
  black:    { name: 'Black',         swatch: '#111111' },
  navy:     { name: 'Midnight Navy', swatch: '#1a2233' },
  burgundy: { name: 'Burgundy',      swatch: '#5c1622' },
  grey:     { name: 'Heather Grey',  swatch: '#a7a7a5' },
};
const SIZES = ['S', 'M', 'L', 'XL'];
const PRODUCTS = {
  set: {
    name: 'Heavyweight Tracksuit', short: 'Set', price: 'set', card: (c) => `img/outfit-${c}.webp`,
    gallery: (c) => [`img/outfit-${c}.webp`, `img/hoodie-${c}-800.webp`, `img/hoodie-back-${c}-800.webp`, `img/pants-${c}-800.webp`],
    facts: ['420 gsm · 100 % French terry cotton', 'Boxy full-zip hoodie with two-way zipper', 'Wide-leg pants, open hem', 'Five-leaf clover: screen print with embroidered outline', 'Matching beanie included'],
    details: 'Zip hoodie and wide-leg pants in one colorway, one size. Need different sizes? Reserve hoodie and pants separately.',
  },
  hoodie: {
    name: 'Full-Zip Hoodie', short: 'Hoodie', price: 'hoodie', card: (c) => `img/hoodie-${c}-800.webp`,
    gallery: (c) => [`img/hoodie-${c}-800.webp`, `img/hoodie-back-${c}-800.webp`],
    facts: ['420 gsm · 100 % French terry cotton', 'Boxy fit, two-way zipper', 'FIVR. on the chest, five-leaf clover on the back'],
    details: 'Boxy, slightly cropped full-zip hoodie. Screen-printed clover with embroidered outline, SEDUCTIVE SUCCESS on the back.',
  },
  pants: {
    name: 'Wide-Leg Pants', short: 'Pants', price: 'pants', card: (c) => `img/pants-${c}-800.webp`,
    gallery: (c) => [`img/pants-${c}-800.webp`],
    facts: ['420 gsm · 100 % French terry cotton', 'Wide leg, open hem that sits on the shoe', 'Five-leaf clover on the leg'],
    details: 'Heavyweight wide-leg pants with drawstring waist and back pocket.',
  },
};
const GRID = [['set', 'black'], ['set', 'navy'], ['set', 'burgundy'], ['set', 'grey'], ['hoodie', 'black'], ['pants', 'grey']];
const SIZE_CHART = [
  { size: 'S',  chest: 57, shoulder: 55, sleeve: 56, length: 67, plength: 100, waist: 33, hip: 49, opening: 24 },
  { size: 'M',  chest: 59, shoulder: 57, sleeve: 57, length: 69, plength: 101, waist: 35, hip: 51, opening: 25 },
  { size: 'L',  chest: 61, shoulder: 59, sleeve: 58, length: 71, plength: 102, waist: 37, hip: 53, opening: 26 },
  { size: 'XL', chest: 63, shoulder: 61, sleeve: 59, length: 73, plength: 103, waist: 39, hip: 55, opening: 27 },
];
const LEAVES = ['Faith', 'Hope', 'Love', 'Luck', 'Seductive Success'];

// ---- Hilfen ----
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const T = window.FIVR_TEXTE || {};
const txt = (p) => p.split('.').reduce((o, k) => (o && o[k] != null ? o[k] : null), T);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const euro = (v) => { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? String(v) : n.toLocaleString('de-DE', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €'; };
const price = (k) => euro(txt('preise.' + k) || '');
const LEAF = $('#leaf').getAttribute('d');
const shopDate = new Date(SHOP_DATE);

// ---- Zugang vor dem Start (Passwort auf Coming soon setzt fivr_zugang, wie bisher) ----
(function gate() {
  if (VORSCHAU || Date.now() >= new Date(OPEN_DATE).getTime()) return;
  let ok = false;
  try { ok = localStorage.getItem('fivr_zugang') === '1'; } catch (e) { /* privat */ }
  if (!ok) location.replace(TEASER_URL);
})();

// ---- Feste Texte ----
$$('[data-versand]').forEach(el => { const k = el.dataset.versand, v = txt('versand.' + k); if (v) el.textContent = k === 'lieferzeit' ? v : euro(v); });
$$('[data-shop-date]').forEach(el => { el.textContent = shopDate.toLocaleString('de-DE', { timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); });
const footTpl = $('[data-foot-tpl]');
$$('[data-foot]').forEach(f => f.appendChild(footTpl.content.cloneNode(true)));

// ======================================================================
//  Gewitterhimmel (WebGL), Blitze, Sterne
// ======================================================================
const sky = (function () {
  const cv = $('[data-storm]'), bolt = $('[data-bolt]'), bctx = bolt.getContext('2d');
  const gl = cv.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false });
  let prog, uR, uT, uF, flash = 0, running = false, raf = 0, last = 0, nextBolt = 0;
  const SCALE = 0.45;
  if (gl) {
    const vs = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
    const fs = `precision mediump float;uniform vec2 r;uniform float t;uniform float f;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),u.x),u.y);}
      float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*n(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return v;}
      void main(){vec2 p=(gl_FragCoord.xy-.5*r)/r.y;
        vec2 q=vec2(fbm(p*1.4+vec2(0.,t*.018)),fbm(p*1.4+vec2(5.2,1.3)-t*.014));
        vec2 w=vec2(fbm(p*1.8+2.2*q+vec2(1.7,9.2)+t*.02),fbm(p*1.8+2.2*q+vec2(8.3,2.8)));
        float c=fbm(p*2.1+2.6*w);
        float d=fbm(p*4.3+3.1*w+t*.01);
        float cl=smoothstep(.38,.78,c);
        float L=smoothstep(.85,0.,length(p-vec2(.15,.24)));
        float rim=smoothstep(.0,.35,cl)*smoothstep(.75,.35,cl);
        float col=.008+cl*.09+pow(cl,2.)*.10*d+L*(1.-cl)*.80*(.45+.55*d)+L*rim*.35+L*.05;
        col+=f*(.08+.75*cl*d+.3*rim);
        col*=smoothstep(1.3,.2,length(p*vec2(.8,1.05)));
        col=pow(col,1.25);
        gl_FragColor=vec4(vec3(col)*vec3(.95,.97,1.02),1.);}`;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) prog = null;
    if (prog) {
      gl.useProgram(prog);
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const a = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      uR = gl.getUniformLocation(prog, 'r'); uT = gl.getUniformLocation(prog, 't'); uF = gl.getUniformLocation(prog, 'f');
      cv.style.background = '#000';
    }
  }
  function size() {
    const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 2);
    if (prog) { cv.width = Math.round(w * SCALE); cv.height = Math.round(h * SCALE); gl.viewport(0, 0, cv.width, cv.height); }
    bolt.width = Math.round(w * d); bolt.height = Math.round(h * d); bctx.setTransform(d, 0, 0, d, 0, 0);
  }
  // Blitz: zackige Linie von oben, mit Verzweigungen
  let boltPath = null, boltT = 0;
  function makeBolt() {
    const w = innerWidth, h = innerHeight, pts = [];
    let x = w * (.25 + Math.random() * .5), y = -10;
    const yEnd = h * (.35 + Math.random() * .3);
    pts.push([x, y]);
    while (y < yEnd) { y += 12 + Math.random() * 22; x += (Math.random() - .5) * 34; pts.push([x, y]); }
    const branches = [];
    for (let i = 3; i < pts.length - 3; i++) if (Math.random() < .18) {
      let [bx, by] = pts[i]; const dir = Math.random() < .5 ? -1 : 1, br = [[bx, by]];
      for (let k = 0; k < 4 + Math.random() * 5; k++) { by += 10 + Math.random() * 16; bx += dir * (6 + Math.random() * 16); br.push([bx, by]); }
      branches.push(br);
    }
    return { pts, branches };
  }
  function drawBolt(alpha) {
    bctx.clearRect(0, 0, innerWidth, innerHeight);
    if (!boltPath || alpha <= 0) return;
    const line = (pts, wdt) => { bctx.beginPath(); pts.forEach(([x, y], i) => i ? bctx.lineTo(x, y) : bctx.moveTo(x, y)); bctx.lineWidth = wdt; bctx.stroke(); };
    bctx.save(); bctx.strokeStyle = `rgba(232,238,255,${alpha})`; bctx.shadowColor = 'rgba(190,205,255,.9)'; bctx.shadowBlur = 18; bctx.lineJoin = 'round';
    line(boltPath.pts, 1.6); boltPath.branches.forEach(b => line(b, .8)); bctx.restore();
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (now - last < 33) return;            // ~30 fps reichen
    const dt = Math.min(100, now - last); last = now;
    if (now > nextBolt) {
      nextBolt = now + 4500 + Math.random() * 7000;
      boltPath = Math.random() < .7 ? makeBolt() : null; boltT = now; flash = 1;
    }
    flash = Math.max(0, flash - dt / 380);
    const since = now - boltT, flick = since < 90 ? 1 : since < 150 ? .25 : since < 260 ? .85 : Math.max(0, 1 - (since - 260) / 420);
    if (prog) { gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uT, now / 1000); gl.uniform1f(uF, flash * (since < 150 && since > 90 ? .4 : 1)); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    drawBolt(boltPath ? flick : 0);
  }
  addEventListener('resize', size); size();
  return {
    start() { if (running) return; running = true; nextBolt = performance.now() + 1800; if (reduce) { if (prog) { gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uT, 12); gl.uniform1f(uF, 0); gl.drawArrays(gl.TRIANGLES, 0, 3); } return; } raf = requestAnimationFrame(frame); },
    stop() { running = false; cancelAnimationFrame(raf); bctx.clearRect(0, 0, innerWidth, innerHeight); },
  };
})();

const stars = (function () {
  const cv = $('[data-stars]'), ctx = cv.getContext('2d');
  let pts = [], raf = 0, running = false, last = 0;
  function size() {
    const d = Math.min(devicePixelRatio || 1, 2), w = innerWidth, h = innerHeight;
    cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    const n = Math.round(w * h / 9000);
    pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * .9 + .2, p: Math.random() * 6.28, s: .3 + Math.random() * .9 }));
    draw(performance.now());
  }
  function draw(now) {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    pts.forEach(s => { const a = .18 + .32 * (0.5 + 0.5 * Math.sin(s.p + now / 1000 * s.s)); ctx.fillStyle = `rgba(236,235,230,${a})`; ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.283); ctx.fill(); });
  }
  function frame(now) { raf = requestAnimationFrame(frame); if (now - last < 60) return; last = now; draw(now); }
  addEventListener('resize', size); size();
  return { start() { if (running || reduce) return; running = true; raf = requestAnimationFrame(frame); }, stop() { running = false; cancelAnimationFrame(raf); } };
})();

// ---- Countdown (Start) ----
(function countdown() {
  const out = $('[data-cd]'), lbl = $('[data-cd-label]');
  const tick = () => {
    const open = new Date(OPEN_DATE).getTime(), now = Date.now(), ziel = now < open ? open : shopDate.getTime();
    lbl.textContent = now < open ? 'Pre-order opens in' : 'Pre-order live · shop opens in';
    let s = Math.max(0, Math.floor((ziel - now) / 1000));
    const d = Math.floor(s / 86400); s %= 86400; const h = Math.floor(s / 3600); s %= 3600; const m = Math.floor(s / 60);
    out.textContent = `${d}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m`;
  };
  tick(); setInterval(tick, 20000);
})();

// ======================================================================
//  Dialoge
// ======================================================================
function openSheet(id) {
  const d = document.getElementById(id); if (!d) return;
  $$('dialog[open]').forEach(x => { if (x !== d) x.close(); });
  if (!d.open) d.showModal();
}
document.addEventListener('click', (e) => {
  const o = e.target.closest('[data-open]');
  if (o) { e.preventDefault(); openSheet(o.dataset.open); return; }
  const c = e.target.closest('[data-close]');
  if (c) { const d = c.closest('dialog'); if (d) d.close(); }
});
$$('dialog').forEach(d => d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));

// ======================================================================
//  Reservierung (nur im Speicher dieser Seite)
// ======================================================================
const bag = [];
const keyOf = (it) => `${it.p}|${it.c}|${it.s}`;
function addToBag(it, open = true) {
  const msg = $('[data-bag-msg]');
  if (bag.some(x => keyOf(x) === keyOf(it))) { msg.textContent = 'Already in your reservation.'; }
  else if (bag.length >= MAX_ITEMS) { msg.textContent = `Up to ${MAX_ITEMS} pieces per reservation. Remove one to add another.`; if (open) openSheet('bag'); return false; }
  else { bag.push(it); msg.textContent = ''; const b = $('.top__bag'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  renderBag(); if (open) openSheet('bag'); return true;
}
function lineHtml(it, i) {
  const p = PRODUCTS[it.p];
  return `<li class="line"><img src="${p.card(it.c)}" alt="">
    <div><p class="line__name">${p.name}</p><p class="line__meta">${COLORS[it.c].name} · ${it.s} · ${price(p.price)}${it.p === 'set' ? ' · + beanie' : ''}</p></div>
    <button class="x" type="button" data-remove="${i}" aria-label="Remove"><svg><use href="#i-close"/></svg></button></li>`;
}
function renderBag() {
  const html = bag.map(lineHtml).join('');
  $('[data-bag-lines]').innerHTML = html; $('[data-lines]').innerHTML = html;
  $('[data-bag-empty]').hidden = $('[data-lines-empty]').hidden = bag.length > 0;
  $('[data-bag-go]').hidden = !bag.length;
  $('[data-count]').textContent = bag.length;
}
document.addEventListener('click', (e) => {
  const r = e.target.closest('[data-remove]');
  if (r) { bag.splice(+r.dataset.remove, 1); $('[data-bag-msg]').textContent = ''; renderBag(); }
});

// ======================================================================
//  Shop-Raster
// ======================================================================
$('[data-grid]').innerHTML = GRID.map(([p, c]) => {
  const P = PRODUCTS[p], label = p === 'set' ? COLORS[c].name : 'Four colorways';
  return `<li><a class="card" href="#/p/${p}-${c}">
    <span class="card__img"><img src="${P.card(c)}" alt="${P.name}, ${COLORS[c].name}" loading="lazy"></span>
    <span class="card__name">${P.name}</span>
    <span class="card__price">${label} · ${price(P.price)}</span>
    <span class="card__btn">View</span></a></li>`;
}).join('');

// ======================================================================
//  Produktseite
// ======================================================================
const sel = { p: 'set', c: 'black', s: null };
function renderProduct() {
  const P = PRODUCTS[sel.p];
  $('[data-p-name]').textContent = P.name;
  $('[data-p-price]').textContent = price(P.price);
  $('[data-p-price-note]').textContent = sel.p === 'set' ? `Drop 01 price · after: ${price('setRegulaer')}` : '';
  $('[data-p-color]').textContent = COLORS[sel.c].name;
  $('[data-p-facts]').innerHTML = P.facts.map(f => `<li>${f}</li>`).join('');
  $('[data-p-details]').textContent = P.details;
  $('[data-p-hint]').textContent = '';
  // Farben
  $('[data-p-colors]').innerHTML = Object.entries(COLORS).map(([k, c]) =>
    `<button class="pill" type="button" role="radio" aria-checked="${k === sel.c}" data-c="${k}"><i style="--c:${c.swatch}"></i>${c.name.split(' ').pop()}</button>`).join('');
  // Größen
  $('[data-p-sizes]').innerHTML = SIZES.map(s => `<button class="pill" type="button" role="radio" aria-checked="${s === sel.s}" data-s="${s}">${s}</button>`).join('');
  // Galerie
  const imgs = P.gallery(sel.c);
  $('[data-gal]').innerHTML = imgs.map((src, i) => `<figure><img src="${src}" alt="${P.name} in ${COLORS[sel.c].name}, view ${i + 1}" ${i ? 'loading="lazy"' : ''}></figure>`).join('');
  $('[data-gal-dots]').innerHTML = imgs.length > 1 ? imgs.map((_, i) => `<button type="button" aria-label="Image ${i + 1}" aria-current="${i === 0}" data-dot="${i}"></button>`).join('') : '';
  $('[data-gal]').scrollLeft = 0;
  document.title = `${P.name} — ${COLORS[sel.c].name} · FIVR.`;
}
$('[data-p-colors]').addEventListener('click', (e) => {
  const b = e.target.closest('[data-c]'); if (!b) return;
  sel.c = b.dataset.c; history.replaceState(null, '', `#/p/${sel.p}-${sel.c}`); renderProduct();
});
$('[data-p-sizes]').addEventListener('click', (e) => {
  const b = e.target.closest('[data-s]'); if (!b) return;
  sel.s = b.dataset.s; $$('[data-s]', $('[data-p-sizes]')).forEach(x => x.setAttribute('aria-checked', x === b)); $('[data-p-hint]').textContent = '';
});
const gal = $('[data-gal]');
gal.addEventListener('scroll', () => {
  const i = Math.round(gal.scrollLeft / gal.clientWidth);
  $$('[data-dot]').forEach(d => d.setAttribute('aria-current', +d.dataset.dot === i));
}, { passive: true });
$('[data-gal-dots]').addEventListener('click', (e) => { const d = e.target.closest('[data-dot]'); if (d) gal.scrollTo({ left: +d.dataset.dot * gal.clientWidth, behavior: reduce ? 'auto' : 'smooth' }); });
function needSize() {
  if (sel.s) return false;
  $('[data-p-hint]').textContent = 'Pick your size.';
  const s = $('[data-p-sizes]'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); return true;
}
$('[data-p-add]').addEventListener('click', () => { if (!needSize()) addToBag({ p: sel.p, c: sel.c, s: sel.s }); });
$('[data-p-reserve]').addEventListener('click', () => {
  if (needSize()) return;
  const ok = addToBag({ p: sel.p, c: sel.c, s: sel.s }, false);
  if (ok !== false) location.hash = '#/reserve'; else openSheet('bag');
});

// ======================================================================
//  Größenrechner
// ======================================================================
const FIT = { chestEase: 22, hipEase: 4, waistStretch: 1.3 };
function estimateBody(h, w) { const bmi = w / ((h / 100) ** 2), d = h - 175; return { chest: 52 + 1.9 * bmi + 0.15 * d, waist: 18 + 2.9 * bmi + 0.25 * d, hip: 60 + 1.6 * bmi + 0.1 * d }; }
function recommend(h, w, fit) {
  const b = estimateBody(h, w), last = SIZE_CHART.length - 1;
  const first = (ok) => { const i = SIZE_CHART.findIndex(ok); return i === -1 ? last : i; };
  const top = first(r => r.chest * 2 >= b.chest + FIT.chestEase);
  const bottom = first(r => r.hip * 2 >= b.hip + FIT.hipEase && r.waist * 2 * FIT.waistStretch >= b.waist);
  let i = Math.max(top, bottom), capped = false;
  if (fit === 'oversized') { if (i < last) i += 1; else capped = true; }
  const over = SIZE_CHART[last].chest * 2 < b.chest + FIT.chestEase || SIZE_CHART[last].hip * 2 < b.hip + FIT.hipEase;
  return { i, top, bottom, capped, over };
}
let tab = 'hoodie', recIndex = -1;
function renderTable() {
  const cols = tab === 'hoodie' ? [['chest', 'Chest'], ['shoulder', 'Shoulder'], ['sleeve', 'Sleeve'], ['length', 'Length']] : [['plength', 'Length'], ['waist', 'Waist'], ['hip', 'Hip'], ['opening', 'Opening']];
  $('[data-size-table]').innerHTML = `<table class="st"><thead><tr><th>Size</th>${cols.map(c => `<th>${c[1]}</th>`).join('')}</tr></thead><tbody>${SIZE_CHART.map((r, i) => `<tr class="${i === recIndex ? 'is-rec' : ''}"><th>${r.size}</th>${cols.map(c => `<td>${r[c[0]]}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function renderFit() {
  const f = $('[data-fit]'), h = +f.h.value, w = +f.w.value, out = $('[data-fit-out]');
  if (!(h >= 140 && h <= 215 && w >= 40 && w <= 160)) { out.textContent = 'Enter height (140–215 cm) and weight (40–160 kg).'; recIndex = -1; renderTable(); return; }
  const r = recommend(h, w, f.fit.value); recIndex = r.i;
  out.innerHTML = r.over ? `Even <b>XL</b>, our largest size in Drop 01, may sit close. Check the measurements below.`
    : `We recommend <b>${SIZE_CHART[r.i].size}</b>.${r.top !== r.bottom ? ` Hoodie alone: ${SIZE_CHART[r.top].size}, pants alone: ${SIZE_CHART[r.bottom].size}.` : ''}${f.fit.value === 'oversized' ? (r.capped ? ' XL is our largest size.' : ' One size up for the oversized look.') : ''}`;
  renderTable();
}
$('[data-fit]').addEventListener('input', renderFit);
$('[data-fit]').addEventListener('change', renderFit);
$('[data-fit]').addEventListener('submit', (e) => e.preventDefault());
$$('[data-tab]').forEach(b => b.addEventListener('click', () => { tab = b.dataset.tab; $$('[data-tab]').forEach(x => x.setAttribute('aria-selected', x === b)); renderTable(); }));
renderFit();

// ======================================================================
//  Story
// ======================================================================
const story = (function () {
  const svg = $('[data-story-clover]'), word = $('[data-story-word]');
  svg.innerHTML = LEAVES.map((n, i) => `<g transform="rotate(${i * 72})"><path d="${LEAF}" class="${i === 4 ? 'g5' : ''}" data-leaf="${i}"><title>${n}</title></path></g>`).join('');
  let timers = [];
  const set = (i) => { $$('path', svg).forEach(p => p.classList.toggle('is-on', +p.dataset.leaf <= i)); word.textContent = `0${i + 1} · ${LEAVES[i]}`; };
  svg.addEventListener('click', (e) => { const t = e.target.closest('[data-leaf]'); if (t) set(+t.dataset.leaf); });
  return { play() { timers.forEach(clearTimeout); $$('path', svg).forEach(p => p.classList.remove('is-on')); if (reduce) return set(4); timers = LEAVES.map((_, i) => setTimeout(() => set(i), 500 + 650 * i)); } };
})();

// ======================================================================
//  Absenden an Brevo
// ======================================================================
(function form() {
  const f = $('[data-form]'), err = $('[data-err]'), btn = $('[data-submit]');
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); err.textContent = '';
    const name = f.vorname.value.trim(), email = f.email.value.trim();
    if (!bag.length) { err.textContent = 'Pick at least one piece first.'; return; }
    if (!name) { err.textContent = 'Enter your first name.'; f.vorname.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { err.textContent = 'Enter a valid email address.'; f.email.focus(); return; }
    if (!f.consent.checked) { err.textContent = 'Bitte bestätige die Einwilligung (Häkchen setzen).'; return; }
    if (f._gotcha.value) { fertig(); return; }
    const data = { email, name, teil: bag.map(x => PRODUCTS[x.p].short).join(' | '), farbe: bag.map(x => COLORS[x.c].name).join(' | '), size: bag.map(x => x.s).join(' | '), marketing: f.marketing.checked, account: f.account.checked };
    btn.disabled = true;
    try {
      if (VORSCHAU) { console.info('[FIVR.] Interne Vorschau: nichts gesendet.', data); await new Promise(r => setTimeout(r, 500)); }
      else {
        const body = new FormData();
        Object.entries(BREVO_FELDER).forEach(([k, feld]) => { const v = data[k]; if (v === true) body.append(feld, '1'); else if (v !== false && v != null && v !== '') body.append(feld, String(v)); });
        body.append('email_address_check', ''); body.append('locale', 'de');
        const res = await fetch(FORM_ENDPOINT + (FORM_ENDPOINT.includes('?') ? '&' : '?') + 'isAjax=1', { method: 'POST', body });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || out.success === false) throw new Error('Brevo ' + res.status);
      }
      fertig();
    } catch (er) { console.warn('[FIVR.]', er); err.textContent = 'Something went wrong. Check your connection and try again.'; }
    finally { btn.disabled = false; }
  });
  function fertig() {
    f.hidden = true; $('[data-lines]').hidden = true; bag.length = 0; renderBag(); $('[data-lines-empty]').hidden = true;
    const d = $('[data-done]');
    $('[data-done-mark]').innerHTML = LEAVES.map((_, i) => `<g transform="rotate(${i * 72})"><path class="dl" style="--i:${i}" d="${LEAF}"/></g>`).join('');
    d.hidden = false; d.focus({ preventScroll: true }); scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }
})();

// ======================================================================
//  Seiten (Hash-Routing)
// ======================================================================
function route() {
  const h = location.hash.replace(/^#\/?/, '');
  let view = 'home';
  if (h === 'shop') view = 'shop';
  else if (h === 'reserve') view = 'reserve';
  else if (h === 'story') view = 'story';
  else if (h.startsWith('p/')) {
    const [p, c] = h.slice(2).split('-');
    if (PRODUCTS[p]) { if (sel.p !== p) sel.s = null; sel.p = p; sel.c = COLORS[c] ? c : 'black'; view = 'product'; renderProduct(); }
  }
  document.body.dataset.view = view;
  $$('[data-view-el]').forEach(el => { el.hidden = el.dataset.viewEl !== view; });
  $$('.top__nav a').forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#/' + h));
  if (view === 'home') { sky.start(); stars.stop(); document.title = 'FIVR. Clothing — Drop 01'; } else { sky.stop(); stars.start(); }
  if (view === 'shop') document.title = 'Shop — FIVR. Drop 01';
  if (view === 'reserve') document.title = 'Reservation — FIVR.';
  if (view === 'story') { document.title = 'Our story — FIVR.'; story.play(); }
  $$('dialog[open]').forEach(d => d.close());
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
renderBag();
route();
