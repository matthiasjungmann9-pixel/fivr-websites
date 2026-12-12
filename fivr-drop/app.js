/* =========================================================================
   FIVR. Drop 01 — neue Vorbestell-Seite (Masterplan V3)
   ========================================================================= */

// ---- Einstellungen ----
const OPEN_DATE = '2026-12-12T18:00:00+01:00';   // Vorbestellung offen ab (Berlin)
const SHOP_DATE = '2027-01-05T18:00:00+01:00';   // Shop-Start, Countdown oben
const TEASER_URL = '../';                         // vor OPEN_DATE ohne Zugang dorthin
const MAX_ITEMS = 3;                              // höchstens 3 verschiedene Teile (Produkt + Farbe + Größe)

// Brevo-Formular „Vorbestellung“ (Liste #4). Mehrere Teile werden mit " | " zusammengefasst.
const FORM_ENDPOINT = 'https://ed8cd1ec.sibforms.com/serve/MUIFAC_nMt3DPrkuySYKO8yNerrSBkRn0d1TG7Ab6rR3kA6hlOfQIpCSHUxA9RWzAE9MyXbP2vhAjVfv0cOHzZmBJHdCwgLQiviJEHHvW1M6hZqTMRYCcPCSsU3OhbNAEqceHRixc0UXK6DZI_jvDxEGsUxHxkgPQtAhWUUfT4ZYmV1EnrK1ssW5BQ3MVYvF5CBtZtekkgxQOSAUvA==';
const BREVO_FELDER = { email: 'EMAIL', name: 'VORNAME', teil: 'TEIL', farbe: 'FARBE', size: 'GROESSE', marketing: 'MARKETING', account: 'KONTO' };

// Interne Vorschau (/intern/…): nichts wird an Brevo geschickt.
const VORSCHAU = /\/intern\//.test(location.pathname);

const COLORS = {
  black:    { name: 'Black',         swatch: '#111111' },
  navy:     { name: 'Midnight Navy', swatch: '#151c2b' },
  burgundy: { name: 'Burgundy',      swatch: '#5c1622' },
  grey:     { name: 'Heather Grey',  swatch: '#a7a7a5' },
};
const SIZES = ['S', 'M', 'L', 'XL'];
const PRODUCTS = {
  set:    { name: 'Heavyweight Tracksuit', short: 'Set',    price: 'set',    img: (c) => `img/set-${c}-800.webp` },
  hoodie: { name: 'Full-Zip Hoodie',       short: 'Hoodie', price: 'hoodie', img: (c) => `img/hoodie-${c}-800.webp`, back: (c) => `img/hoodie-back-${c}-800.webp` },
  pants:  { name: 'Wide-Leg Pants',        short: 'Pants',  price: 'pants',  img: (c) => `img/pants-${c}-800.webp` },
};
// Kleidungsmaße (flach, cm) laut Hersteller, Drop 01: S–XL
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
const txt = (path) => path.split('.').reduce((o, k) => (o && o[k] != null ? o[k] : null), T);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const euro = (v) => { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? String(v) : n.toLocaleString('de-DE', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €'; };
const price = (key) => euro(txt('preise.' + key) || '');
const LEAF = $('#leaf').getAttribute('d');

// ---- Zugang vor dem Start (wie bisher: Passwort auf Coming soon setzt fivr_zugang) ----
(function gate() {
  if (VORSCHAU || Date.now() >= new Date(OPEN_DATE).getTime()) return;
  let ok = false;
  try { ok = localStorage.getItem('fivr_zugang') === '1'; } catch (e) { /* privat */ }
  if (!ok) location.replace(TEASER_URL);
})();

// ---- Texte & Preise aus texte.js ----
$$('[data-t]').forEach(el => { const v = txt(el.dataset.t); if (v) el.textContent = v; });
$$('[data-preis]').forEach(el => { const v = txt('preise.' + el.dataset.preis); if (v) el.textContent = euro(v); });
$$('[data-versand]').forEach(el => { const k = el.dataset.versand, v = txt('versand.' + k); if (v) el.textContent = k === 'lieferzeit' ? v : euro(v); });
const shopDate = new Date(SHOP_DATE);
$$('[data-shop-date]').forEach(el => { el.textContent = shopDate.toLocaleString('de-DE', { timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); });

// ---- Intro: nur wenn man von außen kommt (kein Speichern im Browser nötig) ----
(function intro() {
  const el = $('[data-intro]');
  let intern = false;
  try { intern = document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) { /* egal */ }
  if (intern || reduce) return;
  el.hidden = false;
  const weg = () => el.remove();
  el.addEventListener('click', weg);
  el.addEventListener('animationend', (e) => { if (e.animationName === 'introOut') weg(); });
  setTimeout(weg, 2400);
})();

// ---- Countdown-Leiste ----
(function countdown() {
  const out = $('[data-countdown]'), lbl = $('[data-countdown-label]');
  const tick = () => {
    const open = new Date(OPEN_DATE).getTime(), now = Date.now();
    const ziel = now < open ? open : shopDate.getTime();
    lbl.textContent = now < open ? 'Pre-order opens in' : 'Shop opens in';
    let s = Math.max(0, Math.floor((ziel - now) / 1000));
    const d = Math.floor(s / 86400); s %= 86400;
    const h = Math.floor(s / 3600); s %= 3600;
    const m = Math.floor(s / 60);
    out.textContent = ziel - now <= 0 ? 'now' : `${d}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m`;
  };
  tick(); setInterval(tick, 20000);
})();

// ---- Kopfzeile wird beim Scrollen dunkel ----
(function head() {
  const h = $('[data-head]'), hero = $('.hero');
  const on = () => h.classList.toggle('is-solid', window.scrollY > hero.offsetHeight - 140);
  addEventListener('scroll', on, { passive: true }); on();
})();

// ---- Dialoge ----
function openSheet(id) {
  const d = document.getElementById(id);
  if (!d) return;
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

// ---- Auswahl-Bausteine ----
function swatches(box, current, onPick) {
  box.innerHTML = Object.entries(COLORS).map(([k, c]) =>
    `<button class="sw" type="button" role="radio" aria-checked="${k === current}" aria-label="${c.name}" data-c="${k}" style="--c:${c.swatch}"></button>`).join('');
  box.onclick = (e) => { const b = e.target.closest('[data-c]'); if (!b) return; $$('.sw', box).forEach(x => x.setAttribute('aria-checked', x === b)); onPick(b.dataset.c); };
}
function sizes(box, current, onPick) {
  box.innerHTML = SIZES.map(s => `<button class="sz" type="button" role="radio" aria-checked="${s === current}" data-s="${s}">${s}</button>`).join('');
  box.onclick = (e) => { const b = e.target.closest('[data-s]'); if (!b) return; $$('.sz', box).forEach(x => x.setAttribute('aria-checked', x === b)); onPick(b.dataset.s); };
}

// ---- Reservierung (nur im Speicher dieser Seite, nichts wird im Browser gespeichert) ----
const bag = [];
const keyOf = (it) => `${it.p}|${it.c}|${it.s}`;
function addToBag(it) {
  const msg = $('[data-bag-msg]');
  if (bag.some(x => keyOf(x) === keyOf(it))) msg.textContent = 'Already in your reservation.';
  else if (bag.length >= MAX_ITEMS) msg.textContent = `Up to ${MAX_ITEMS} pieces per reservation. Remove one to add another.`;
  else { bag.push(it); msg.textContent = ''; const n = $('[data-count]'); n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump'); }
  renderBag(); openSheet('bag');
}
function lineHtml(it, i) {
  const p = PRODUCTS[it.p];
  return `<li class="line"><img src="${p.img(it.c)}" alt="">
    <div><p class="line__name">${p.name}</p><p class="line__meta">${COLORS[it.c].name} · ${it.s}</p>
    <p class="line__price">${price(p.price)}${it.p === 'set' ? ' · + matching beanie' : ''}</p></div>
    <button class="icon line__x" type="button" data-remove="${i}" aria-label="Remove"><svg><use href="#i-close"/></svg></button></li>`;
}
function renderBag() {
  const html = bag.map(lineHtml).join('');
  $('[data-bag-lines]').innerHTML = html; $('[data-lines]').innerHTML = html;
  $('[data-bag-empty]').hidden = $('[data-lines-empty]').hidden = bag.length > 0;
  $('[data-bag-go]').hidden = !bag.length;
  const n = $('[data-count]'); n.hidden = !bag.length; n.textContent = bag.length;
}
document.addEventListener('click', (e) => {
  const r = e.target.closest('[data-remove]');
  if (r) { bag.splice(+r.dataset.remove, 1); $('[data-bag-msg]').textContent = ''; renderBag(); }
});

// ---- Tracksuit (Set) ----
const setSel = { c: 'black', s: null };
(function setPicker() {
  const img = $('[data-set-img]');
  swatches($('[data-swatches="set"]'), setSel.c, (c) => {
    setSel.c = c; $('[data-set-color-name]').textContent = COLORS[c].name;
    img.classList.add('is-fading');
    const neu = new Image(); neu.src = `img/set-${c}-800.webp`;
    const swap = () => { img.src = neu.src; img.srcset = `img/set-${c}-800.webp 700w, img/set-${c}-1600.webp 1200w`; img.alt = `Heavyweight Tracksuit in ${COLORS[c].name}, front and back`; img.classList.remove('is-fading'); };
    neu.decode ? neu.decode().then(swap, swap) : (neu.onload = swap);
  });
  sizes($('[data-sizes="set"]'), null, (s) => { setSel.s = s; });
  $('[data-reserve="set"]').addEventListener('click', () => {
    if (!setSel.s) { const b = $('[data-sizes="set"]'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return; }
    addToBag({ p: 'set', c: setSel.c, s: setSel.s });
  });
})();

// ---- Einzelteile ----
const pieceSel = { p: 'hoodie', c: 'black', s: null };
function renderPiece() {
  const p = PRODUCTS[pieceSel.p];
  $('[data-piece-title]').textContent = p.name;
  $('[data-piece-price]').textContent = price(p.price);
  $('[data-piece-color-name]').textContent = COLORS[pieceSel.c].name;
  const bilder = [p.img(pieceSel.c)].concat(p.back ? [p.back(pieceSel.c)] : []);
  $('[data-piece-gallery]').innerHTML = bilder.map((src, i) => `<img src="${src}" alt="${p.name} in ${COLORS[pieceSel.c].name}${i ? ', back' : ''}">`).join('');
}
$$('[data-piece]').forEach(btn => btn.addEventListener('click', () => {
  pieceSel.p = btn.dataset.piece; pieceSel.s = null;
  swatches($('[data-swatches="piece"]'), pieceSel.c, (c) => { pieceSel.c = c; renderPiece(); });
  sizes($('[data-sizes="piece"]'), null, (s) => { pieceSel.s = s; });
  renderPiece(); openSheet('piece');
}));
$('[data-reserve="piece"]').addEventListener('click', () => {
  if (!pieceSel.s) { const b = $('[data-sizes="piece"]'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); return; }
  addToBag({ p: pieceSel.p, c: pieceSel.c, s: pieceSel.s });
});

// ---- Größenrechner (Schätzung aus Kleidungsmaßen; Herstellerangaben zu Größe/Gewicht ignoriert) ----
const FIT = { chestEase: 22, hipEase: 4, waistStretch: 1.3 };
function estimateBody(h, w) {
  const bmi = w / ((h / 100) ** 2), d = h - 175;
  return { chest: 52 + 1.9 * bmi + 0.15 * d, waist: 18 + 2.9 * bmi + 0.25 * d, hip: 60 + 1.6 * bmi + 0.1 * d };
}
function recommend(h, w, fit) {
  const b = estimateBody(h, w), last = SIZE_CHART.length - 1;
  const first = (ok) => { const i = SIZE_CHART.findIndex(ok); return i === -1 ? last : i; };
  const top = first(r => r.chest * 2 >= b.chest + FIT.chestEase);
  const bottom = first(r => r.hip * 2 >= b.hip + FIT.hipEase && r.waist * 2 * FIT.waistStretch >= b.waist);
  let i = Math.max(top, bottom), capped = false;
  if (fit === 'oversized') { if (i < last) i += 1; else capped = true; }
  const over = SIZE_CHART[last].chest * 2 < b.chest + FIT.chestEase || SIZE_CHART[last].hip * 2 < b.hip + FIT.hipEase;
  return { i, top, bottom, capped, over, b };
}
let tab = 'hoodie', recIndex = -1;
function renderTable() {
  const cols = tab === 'hoodie'
    ? [['chest', 'Chest'], ['shoulder', 'Shoulder'], ['sleeve', 'Sleeve'], ['length', 'Length']]
    : [['plength', 'Length'], ['waist', 'Waist'], ['hip', 'Hip'], ['opening', 'Opening']];
  $('[data-size-table]').innerHTML = `<table class="st"><thead><tr><th>Size</th>${cols.map(c => `<th>${c[1]}</th>`).join('')}</tr></thead>
    <tbody>${SIZE_CHART.map((r, i) => `<tr class="${i === recIndex ? 'is-rec' : ''}"><th>${r.size}</th>${cols.map(c => `<td>${r[c[0]]}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}
function renderFit() {
  const f = $('[data-fit]'), h = +f.h.value, w = +f.w.value, out = $('[data-fit-out]');
  if (!(h >= 140 && h <= 215 && w >= 40 && w <= 160)) { out.textContent = 'Enter height (140–215 cm) and weight (40–160 kg).'; recIndex = -1; renderTable(); return; }
  const r = recommend(h, w, f.fit.value);
  recIndex = r.i;
  const s = SIZE_CHART[r.i].size;
  out.innerHTML = r.over
    ? `For ${h} cm / ${w} kg even <b>XL</b>, our largest size in Drop 01, may sit close. Check the measurements below.`
    : `We recommend <b>${s}</b>.${r.top !== r.bottom ? ` Hoodie alone: ${SIZE_CHART[r.top].size}, pants alone: ${SIZE_CHART[r.bottom].size}.` : ''}${f.fit.value === 'oversized' ? (r.capped ? ' XL is our largest size.' : ' One size up for the oversized look.') : ''}`;
  renderTable();
}
$('[data-fit]').addEventListener('input', renderFit);
$('[data-fit]').addEventListener('submit', (e) => e.preventDefault());
$$('[data-tab]').forEach(b => b.addEventListener('click', () => { tab = b.dataset.tab; $$('[data-tab]').forEach(x => x.setAttribute('aria-selected', x === b)); renderTable(); }));
renderFit();

// ---- Story: die fünf Blätter ----
(function story() {
  const svg = $('[data-story-clover]'), list = $('[data-story-list]');
  svg.innerHTML = LEAVES.map((n, i) => `<g transform="rotate(${i * 72})"><path class="sl ${i === 4 ? 'sl5' : ''}" d="${LEAF}" data-leaf="${i}"><title>${n}</title></path></g>`).join('');
  list.innerHTML = LEAVES.map((n, i) => `<button type="button" aria-pressed="false" data-leaf="${i}" class="${i === 4 ? 'is-gold' : ''}"><span>0${i + 1}</span><b>${n}</b></button>`).join('');
  const set = (i) => {
    $$('.sl', svg).forEach(p => p.classList.toggle('is-on', +p.dataset.leaf <= i));
    $$('button', list).forEach(b => b.setAttribute('aria-pressed', +b.dataset.leaf === i));
  };
  const pick = (e) => { const t = e.target.closest('[data-leaf]'); if (t) set(+t.dataset.leaf); };
  svg.addEventListener('click', pick); list.addEventListener('click', pick);
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach(en => {
      if (!en.isIntersecting) return; io.disconnect();
      LEAVES.forEach((_, i) => setTimeout(() => set(i), 260 * i));
    }), { threshold: .45 });
    io.observe(svg);
  } else set(4);
})();

// ---- Absenden an Brevo ----
(function form() {
  const f = $('[data-form]'), err = $('[data-err]'), btn = $('[data-submit]');
  f.addEventListener('submit', async (e) => {
    e.preventDefault(); err.textContent = '';
    const name = f.vorname.value.trim(), email = f.email.value.trim();
    if (!bag.length) { err.textContent = 'Pick at least one piece first.'; $('#tracksuit').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); return; }
    if (!name) { err.textContent = 'Enter your first name.'; f.vorname.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { err.textContent = 'Enter a valid email address.'; f.email.focus(); return; }
    if (!f.consent.checked) { err.textContent = 'Bitte bestätige die Einwilligung (Häkchen setzen).'; return; }
    if (f._gotcha.value) { fertig(); return; }
    const data = {
      email, name,
      teil: bag.map(x => PRODUCTS[x.p].short).join(' | '),
      farbe: bag.map(x => COLORS[x.c].name).join(' | '),
      size: bag.map(x => x.s).join(' | '),
      marketing: f.marketing.checked, account: f.account.checked,
    };
    btn.disabled = true;
    try {
      if (VORSCHAU) {
        console.info('[FIVR.] Interne Vorschau: nichts gesendet.', data);
        await new Promise(r => setTimeout(r, 500));
      } else {
        const body = new FormData();
        Object.entries(BREVO_FELDER).forEach(([k, feld]) => {
          const v = data[k];
          if (v === true) body.append(feld, '1');
          else if (v !== false && v != null && v !== '') body.append(feld, String(v));
        });
        body.append('email_address_check', ''); body.append('locale', 'de');
        const res = await fetch(FORM_ENDPOINT + (FORM_ENDPOINT.includes('?') ? '&' : '?') + 'isAjax=1', { method: 'POST', body });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || out.success === false) throw new Error('Brevo ' + res.status);
      }
      fertig();
    } catch (er) {
      console.warn('[FIVR.]', er);
      err.textContent = 'Something went wrong. Check your connection and try again.';
    } finally { btn.disabled = false; }
  });
  function fertig() {
    f.hidden = true;
    const d = $('[data-done]');
    $('[data-done-mark]').innerHTML = LEAVES.map((_, i) => `<g transform="rotate(${i * 72})"><path class="dl ${i === 4 ? 'dl5' : ''}" style="--i:${i}" d="${LEAF}"/></g>`).join('');
    d.hidden = false; d.focus({ preventScroll: true });
    d.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }
})();

// ---- Dezentes Einblenden beim Scrollen ----
(function reveal() {
  const els = $$('.pieces .wrap, .made__text, .reserve .wrap, .story .wrap');
  if (!('IntersectionObserver' in window) || reduce) return;
  els.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((es) => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -10% 0px' });
  els.forEach(el => io.observe(el));
})();

renderBag();
