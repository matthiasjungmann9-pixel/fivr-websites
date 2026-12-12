/* =========================================================================
   FIVR. Drop 01 — Vorbestell-Seite im klassischen Design (Masterplan V3)
   Eine lange Startseite: Kampagne · Tracksuit · Colorways · Einzelteile ·
   Made different · Reservierung · Story. Einzelteile unter #/p/hoodie-black usw.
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
  navy:     { name: 'Midnight Navy', swatch: '#1c2436' },
  burgundy: { name: 'Burgundy',      swatch: '#4e1a24' },
  grey:     { name: 'Heather Grey',  swatch: '#a9a9a7' },
};
const SIZES = ['S', 'M', 'L', 'XL'];
const PRODUCTS = {
  set: {
    name: 'Heavyweight Tracksuit', short: 'Set', price: 'set', thumb: 'studio',
    gallery: ['studio', 'ruecken', 'szene', 'set'],
    sub: 'Zip hoodie + wide-leg pants · 420 gsm French terry',
  },
  hoodie: {
    name: 'Zip Hoodie', short: 'Hoodie', price: 'hoodie', thumb: 'hoodie',
    gallery: ['hoodie', 'studio', 'ruecken'],
    sub: 'Boxy fit · two-way zipper · 420 gsm',
    facts: ['420 gsm · 100 % French terry cotton', 'Boxy fit, dropped shoulders, two-way zipper', 'FIVR. embroidered on the chest', 'Five-leaf clover and SEDUCTIVE SUCCESS on the back'],
  },
  pants: {
    name: 'Wide-Leg Pants', short: 'Pants', price: 'pants', thumb: 'pants',
    gallery: ['pants', 'studio', 'szene'],
    sub: 'Wide leg · open hem · 420 gsm',
    facts: ['420 gsm · 100 % French terry cotton', 'Wide leg, open hem that sits on the shoe', 'Drawstring waist, side and back pockets', 'Five-leaf clover wrapped around the right leg'],
  },
};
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
const B = window.FIVR_BILDER || {};
const get = (o, p) => p.split('.').reduce((x, k) => (x && x[k] != null ? x[k] : null), o);
const txt = (p) => get(T, p);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const euro = (v) => { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? String(v) : n.toLocaleString('de-DE', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €'; };
const price = (k) => euro(txt('preise.' + k) || '');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LEAF = $('#leaf').getAttribute('d');
const shopDate = new Date(SHOP_DATE);
const isFile = (r) => /\.\w{3,4}$/.test(r);
// Bild-Attribute aus einem bilder.js-Eintrag
function srcAttrs(ref, sizes = '100vw') {
  if (!ref) return '';
  if (isFile(ref)) return `src="${esc(ref)}"`;
  return `src="${esc(ref)}-800.webp" srcset="${esc(ref)}-800.webp 800w, ${esc(ref)}-1600.webp 1600w" sizes="${esc(sizes)}"`;
}
function setImg(img, ref) {
  if (!ref) { img.hidden = true; return; }
  if (isFile(ref)) { img.src = ref; img.removeAttribute('srcset'); return; }
  img.srcset = `${ref}-800.webp 800w, ${ref}-1600.webp 1600w`; img.src = `${ref}-800.webp`;
}
const colorImg = (c, slot) => get(B, `farben.${c}.${slot}`);

// ---- Zugang vor dem Start (Passwort auf Coming soon setzt fivr_zugang, wie bisher) ----
(function gate() {
  if (VORSCHAU || Date.now() >= new Date(OPEN_DATE).getTime()) return;
  let ok = false;
  try { ok = localStorage.getItem('fivr_zugang') === '1'; } catch (e) { /* privat */ }
  if (!ok) location.replace(TEASER_URL);
})();

// ---- Texte, Preise, Bilder aus texte.js / bilder.js ----
$$('[data-t]').forEach(el => { const v = txt(el.dataset.t); if (v) el.textContent = v; });
$$('[data-versand]').forEach(el => { const k = el.dataset.versand, v = txt('versand.' + k); if (v) el.textContent = k === 'lieferzeit' ? v : euro(v); });
$$('[data-shop-date]').forEach(el => { el.textContent = shopDate.toLocaleString('de-DE', { timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); });
$$('img[data-img]').forEach(img => setImg(img, get(B, img.dataset.img)));
$$('[data-bg]').forEach(el => { const r = get(B, el.dataset.bg); if (r) el.style.backgroundImage = `url("${isFile(r) ? r : r + '-1600.webp'}")`; });
const footTpl = $('[data-foot-tpl]');
$$('[data-foot]').forEach(f => f.appendChild(footTpl.content.cloneNode(true)));

// ---- Intro: Kleeblatt setzt sich zusammen (nur beim Betreten von außen) ----
(function intro() {
  const box = $('[data-intro]');
  let fromOutside = true;
  try { fromOutside = !document.referrer || new URL(document.referrer).origin !== location.origin; } catch (e) { /* egal */ }
  if (reduce || !fromOutside || location.hash.length > 2) return;
  $('[data-intro-mark]').innerHTML = LEAVES.map((_, i) => `<g transform="rotate(${i * 72})"><path class="il" style="--i:${i}" d="${LEAF}"/></g>`).join('');
  box.hidden = false; document.documentElement.classList.add('is-intro');
  setTimeout(() => { box.classList.add('is-out'); document.documentElement.classList.remove('is-intro'); }, 1250);
  setTimeout(() => { box.hidden = true; }, 1900);
})();

// ---- Countdown-Leiste ----
(function countdown() {
  const out = $('[data-cd]'), lbl = $('[data-cd-label]');
  const tick = () => {
    const open = new Date(OPEN_DATE).getTime(), now = Date.now(), ziel = now < open ? open : shopDate.getTime();
    if (now >= shopDate.getTime()) { lbl.textContent = 'Drop 01'; out.textContent = 'Shop open'; return; }
    lbl.textContent = now < open ? 'Pre-order opens in' : 'Pre-order live · Shop opens in';
    let s = Math.max(0, Math.floor((ziel - now) / 1000));
    const d = Math.floor(s / 86400); s %= 86400; const h = Math.floor(s / 3600); s %= 3600; const m = Math.floor(s / 60); s %= 60;
    out.textContent = `${d}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
  };
  tick(); setInterval(tick, 1000);
})();

// ---- Navigation: transparent → dunkel beim Scrollen ----
const topBar = $('[data-top]');
const onScroll = () => topBar.classList.toggle('is-solid', scrollY > 40 || document.body.dataset.view !== 'home');
addEventListener('scroll', onScroll, { passive: true });

// ======================================================================
//  Dialoge
// ======================================================================
function openSheet(id) {
  const d = document.getElementById(id); if (!d) return;
  $$('dialog[open]').forEach(x => { if (x !== d) x.close(); });
  if (!d.open) d.showModal();
}
function scrollToId(id) {
  const go = () => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); };
  if (document.body.dataset.view !== 'home') { history.pushState(null, '', '#/'); route(); requestAnimationFrame(() => requestAnimationFrame(go)); } else go();
}
document.addEventListener('click', (e) => {
  const o = e.target.closest('[data-open]');
  if (o) { e.preventDefault(); openSheet(o.dataset.open); return; }
  const s = e.target.closest('a[data-scroll]');
  if (s) { e.preventDefault(); const d = s.closest('dialog'); if (d) d.close(); scrollToId(s.getAttribute('href').slice(1)); return; }
  const c = e.target.closest('[data-close]');
  if (c) { const d = c.closest('dialog'); if (d) d.close(); }
});
$$('dialog').forEach(d => d.addEventListener('click', (e) => { if (e.target === d) d.close(); }));

// ======================================================================
//  Reservierung (nur im Speicher dieser Seite, nichts im Browser gespeichert)
// ======================================================================
const bag = [];
const keyOf = (it) => `${it.p}|${it.c}|${it.s}`;
function addToBag(it) {
  const msg = $('[data-bag-msg]');
  if (bag.some(x => keyOf(x) === keyOf(it))) msg.textContent = 'Already in your reservation.';
  else if (bag.length >= MAX_ITEMS) msg.textContent = `Up to ${MAX_ITEMS} pieces per reservation. Remove one to add another.`;
  else { bag.push(it); msg.textContent = 'Added. No payment now.'; const b = $('.nav__bag'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  renderBag(); openSheet('bag');
}
function lineHtml(it, i) {
  const p = PRODUCTS[it.p], c = COLORS[it.c];
  return `<li class="line"><span class="line__img"><img ${srcAttrs(colorImg(it.c, p.thumb), '80px')} alt=""></span>
    <div><p class="line__name">${p.name}</p><p class="line__meta">${c.name} · ${it.s} · ${price(p.price)}</p>${it.p === 'set' ? `<p class="line__gift">+ free beanie · ${c.name}</p>` : ''}</div>
    <button class="x" type="button" data-remove="${i}" aria-label="Remove ${p.name}, ${c.name}, ${it.s}"><svg><use href="#i-close"/></svg></button></li>`;
}
function renderBag() {
  const html = bag.map(lineHtml).join('');
  $('[data-bag-lines]').innerHTML = html; $('[data-lines]').innerHTML = html;
  $('[data-bag-empty]').hidden = $('[data-lines-empty]').hidden = bag.length > 0;
  $('[data-bag-go]').hidden = !bag.length;
  $('[data-count]').textContent = bag.length;
  $('[data-count-txt]').textContent = bag.length ? `· ${bag.length}/${MAX_ITEMS}` : '';
}
document.addEventListener('click', (e) => {
  const r = e.target.closest('[data-remove]');
  if (r) { bag.splice(+r.dataset.remove, 1); $('[data-bag-msg]').textContent = ''; renderBag(); }
});

// ======================================================================
//  Galerie (wischen, Pfeile, Punkte, Vollbild)
// ======================================================================
function Gallery(root) {
  const gal = $('[data-gal]', root), dots = $('[data-gal-dots]', root);
  let n = 0;
  const idx = () => Math.round(gal.scrollLeft / Math.max(1, gal.clientWidth));
  const go = (i) => gal.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * gal.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  const mark = () => { const i = idx(); $$('[data-dot]', dots).forEach(d => d.setAttribute('aria-current', +d.dataset.dot === i)); root.dataset.first = i === 0; root.dataset.last = i === n - 1; };
  gal.addEventListener('scroll', mark, { passive: true });
  dots.addEventListener('click', (e) => { const d = e.target.closest('[data-dot]'); if (d) go(+d.dataset.dot); });
  $('[data-gal-prev]', root).addEventListener('click', () => go(idx() - 1));
  $('[data-gal-next]', root).addEventListener('click', () => go(idx() + 1));
  gal.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') go(idx() + 1); if (e.key === 'ArrowLeft') go(idx() - 1); });
  gal.addEventListener('click', (e) => {
    const img = e.target.closest('img'); if (!img) return;
    const z = $('[data-zoom-img]'); z.src = img.dataset.full || img.currentSrc; z.alt = img.alt; openSheet('zoom');
  });
  return {
    set(items, keep) {
      const at = keep ? idx() : 0;
      n = items.length;
      gal.innerHTML = items.map((it, i) => `<figure class="${it.stone ? 'is-stone' : ''}"><img ${srcAttrs(it.ref, '(min-width: 900px) 55vw, 100vw')} data-full="${esc(isFile(it.ref) ? it.ref : it.ref + '-1600.webp')}" alt="${esc(it.alt)}" ${i ? 'loading="lazy"' : ''} draggable="false"></figure>`).join('');
      dots.innerHTML = n > 1 ? items.map((_, i) => `<button type="button" aria-label="Image ${i + 1}" data-dot="${i}"></button>`).join('') : '';
      gal.scrollLeft = Math.min(at, n - 1) * gal.clientWidth; mark();
    },
  };
}

// ======================================================================
//  Auswahl (Tracksuit auf der Startseite, Einzelteile auf der Produktseite)
// ======================================================================
const VIEW_ALT = { studio: 'on model, front', ruecken: 'back view with the five-leaf clover', szene: 'street photo', set: 'product photo', hoodie: 'product photo', pants: 'product photo' };
function Configurator(root) {
  const st = { p: root.dataset.cfg, c: 'black', s: null };
  const g = Gallery(root);
  const colorsEl = $('[data-colors]', root), sizesEl = $('[data-sizes]', root), hint = $('[data-hint]', root);
  function render(keepIdx) {
    const P = PRODUCTS[st.p], C = COLORS[st.c];
    $('[data-color-name]', root).textContent = C.name;
    $('[data-price]', root).textContent = price(P.price);
    $('[data-price-note]', root).textContent = st.p === 'set' ? `Drop 01 price · regular ${price('setRegulaer')} after Drop 01` : '';
    const nm = $('[data-name]', root); if (nm) nm.textContent = P.name;
    const sub = $('[data-sub]', root); if (sub) sub.textContent = P.sub;
    const facts = $('[data-facts]', root); if (facts) facts.innerHTML = (P.facts || []).map(f => `<li>${f}</li>`).join('');
    colorsEl.innerHTML = Object.entries(COLORS).map(([k, c]) =>
      `<button class="sw" type="button" role="radio" aria-checked="${k === st.c}" aria-label="${c.name}" data-c="${k}"><i style="--c:${c.swatch}"></i></button>`).join('');
    sizesEl.innerHTML = SIZES.map(s => `<button class="sz" type="button" role="radio" aria-checked="${s === st.s}" data-s="${s}">${s}</button>`).join('');
    const items = P.gallery.map(slot => ({ ref: colorImg(st.c, slot), alt: `${P.name} in ${C.name}, ${VIEW_ALT[slot]}`, stone: ['set', 'hoodie', 'pants'].includes(slot) })).filter(x => x.ref);
    g.set(items, keepIdx);
    const bi = $('[data-beanie-img]', root);
    if (bi) { setImg(bi, colorImg(st.c, 'beanie')); bi.sizes = '64px'; $('[data-beanie-txt]', root).textContent = `Free · ${C.name}`; }
    if (root.closest('[data-view-el="product"]')) document.title = `${P.name} — ${C.name} · FIVR.`;
  }
  colorsEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-c]'); if (!b || b.dataset.c === st.c) return;
    st.c = b.dataset.c; root.classList.remove('is-swap'); void root.offsetWidth; root.classList.add('is-swap');
    if (st.p !== 'set') history.replaceState(null, '', `#/p/${st.p}-${st.c}`);
    render(true);
  });
  sizesEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-s]'); if (!b) return;
    st.s = b.dataset.s; $$('[data-s]', sizesEl).forEach(x => x.setAttribute('aria-checked', x === b)); hint.textContent = '';
  });
  $('[data-reserve]', root).addEventListener('click', () => {
    if (!st.s) {
      hint.textContent = 'Pick your size.';
      sizesEl.classList.remove('shake'); void sizesEl.offsetWidth; sizesEl.classList.add('shake'); return;
    }
    addToBag({ p: st.p, c: st.c, s: st.s });
  });
  render();
  return { show(p, c) { if (st.p !== p) st.s = null; st.p = p; st.c = c; render(); }, color(c) { st.c = c; render(); } };
}
const setCfg = Configurator($('[data-cfg="set"]'));
const pieceCfg = Configurator($('[data-cfg="hoodie"]'));

// ---- Vier Colorways (Antippen wählt die Farbe im Tracksuit-Bereich) ----
$('[data-cw]').innerHTML = Object.entries(COLORS).map(([k, c], i) =>
  `<li><button class="cw__item" type="button" data-cw-c="${k}"><span class="cw__img"><img ${srcAttrs((B.colorways || [])[i] || colorImg(k, 'studio'), '(min-width: 900px) 25vw, 60vw')} alt="Model in the ${c.name} FIVR. tracksuit" loading="lazy"></span><span class="cw__name"><i style="--c:${c.swatch}"></i>${c.name}</span></button></li>`).join('');
$('[data-cw]').addEventListener('click', (e) => { const b = e.target.closest('[data-cw-c]'); if (!b) return; setCfg.color(b.dataset.cwC); scrollToId('tracksuit'); });

// ---- Einzelteile ----
$('[data-cards]').innerHTML = ['hoodie', 'pants'].map(p => {
  const P = PRODUCTS[p];
  return `<li><a class="card" href="#/p/${p}-black">
    <span class="card__img"><img ${srcAttrs(colorImg('black', P.thumb), '(min-width: 900px) 30vw, 50vw')} alt="${P.name} in Black" loading="lazy" data-card-img="${p}"></span>
    <span class="card__name">${P.name}</span>
    <span class="card__price">${price(P.price)}</span>
    <span class="card__dots">${Object.entries(COLORS).map(([k, c]) => `<i style="--c:${c.swatch}" data-card-c="${k}" title="${c.name}"></i>`).join('')}</span>
    <span class="card__btn">Reserve</span></a></li>`;
}).join('');
// Farbe auf der Karte antippen/drüberfahren = Vorschau wechseln (Link öffnet dann diese Farbe)
const cardColor = (e) => {
  const d = e.target.closest('[data-card-c]'); if (!d) return;
  const a = d.closest('a'), img = $('img', a), p = img.dataset.cardImg;
  setImg(img, colorImg(d.dataset.cardC, PRODUCTS[p].thumb)); a.href = `#/p/${p}-${d.dataset.cardC}`;
};
$('[data-cards]').addEventListener('pointerover', cardColor);
$('[data-cards]').addEventListener('click', cardColor);

// ---- Bildstreifen ----
$('[data-strip]').innerHTML = (B.stadt || []).map(r => `<figure><img ${srcAttrs(r, '(min-width: 900px) 30vw, 72vw')} alt="FIVR. tracksuit worn in the city" loading="lazy"></figure>`).join('');

// ---- Sanftes Einblenden beim Scrollen ----
if (!reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.sec__head, .row, .cw li, .cards li, .specs li, .strip figure, .display, .story__in, .reserve__in > *').forEach(el => { el.classList.add('rv'); io.observe(el); });
}

// ======================================================================
//  Größenrechner (Schätzung aus Körpergröße + Gewicht, Kleidungsmaße)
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
  const cols = tab === 'hoodie' ? [['chest', 'Chest'], ['shoulder', 'Shoulder'], ['sleeve', 'Sleeve'], ['length', 'Length']] : [['plength', 'Length'], ['waist', 'Waist'], ['hip', 'Hip'], ['opening', 'Hem']];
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
//  Story: fünf Blätter, das fünfte gold
// ======================================================================
(function story() {
  const svg = $('[data-story-clover]'), word = $('[data-story-word]');
  svg.innerHTML = LEAVES.map((n, i) => `<g transform="rotate(${i * 72})"><path d="${LEAF}" class="${i === 4 ? 'g5' : ''}" data-leaf="${i}"><title>${n}</title></path></g>`).join('');
  let timers = [];
  const set = (i) => { $$('path', svg).forEach(p => p.classList.toggle('is-on', +p.dataset.leaf <= i)); word.textContent = `0${i + 1} · ${LEAVES[i]}`; };
  svg.addEventListener('click', (e) => { const t = e.target.closest('[data-leaf]'); if (t) { timers.forEach(clearTimeout); set(+t.dataset.leaf); } });
  const play = () => { timers.forEach(clearTimeout); if (reduce) return set(4); timers = LEAVES.map((_, i) => setTimeout(() => set(i), 300 + 650 * i)); };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { play(); io.disconnect(); } }, { threshold: .4 });
    io.observe(svg);
  } else set(4);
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
    btn.disabled = true; btn.classList.add('is-busy');
    try {
      if (VORSCHAU) { console.info('[FIVR.] Interne Vorschau: nichts gesendet.', data); await new Promise(r => setTimeout(r, 600)); }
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
    finally { btn.disabled = false; btn.classList.remove('is-busy'); }
  });
  function fertig() {
    f.hidden = true; $('[data-lines]').hidden = true; bag.length = 0; renderBag(); $('[data-lines-empty]').hidden = true;
    const d = $('[data-done]');
    $('[data-done-mark]').innerHTML = LEAVES.map((_, i) => `<g transform="rotate(${i * 72})"><path class="dl${i === 4 ? ' g5' : ''}" style="--i:${i}" d="${LEAF}"/></g>`).join('');
    d.hidden = false; d.focus({ preventScroll: true }); scrollToId('reserve');
  }
})();

// ======================================================================
//  Seiten: Startseite oder Einzelteil (#/p/hoodie-black)
// ======================================================================
function route() {
  const h = location.hash.replace(/^#\/?/, '');
  let view = 'home';
  if (h.startsWith('p/')) {
    const [p, c] = h.slice(2).split('-');
    if (p === 'set') { history.replaceState(null, '', '#/'); if (COLORS[c]) setCfg.color(c); requestAnimationFrame(() => scrollToId('tracksuit')); }
    else if (PRODUCTS[p]) { pieceCfg.show(p, COLORS[c] ? c : 'black'); view = 'product'; }
  }
  const changed = document.body.dataset.view !== view;
  document.body.dataset.view = view;
  $$('[data-view-el]').forEach(el => { el.hidden = el.dataset.viewEl !== view; });
  if (view === 'home') document.title = 'FIVR. Clothing — Drop 01';
  $$('dialog[open]').forEach(d => d.close());
  if (changed || view === 'product') scrollTo(0, 0);
  onScroll();
}
addEventListener('hashchange', route);
renderBag();
route();
// alte Links (#tracksuit, #reserve …) direkt anspringen
if (/^#[a-z]+$/.test(location.hash) && document.getElementById(location.hash.slice(1))) requestAnimationFrame(() => scrollToId(location.hash.slice(1)));
